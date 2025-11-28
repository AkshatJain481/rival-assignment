const { CACHING_CRITERIA } = require("../config/constants");
const { calculateErrorRate } = require("../utils/calculations");
const { isErrorStatus } = require("../utils/calculations");

/**
 * Analyze caching opportunities for all endpoints
 * @param {Array} logs
 * @param {Array} endpointStats
 * @returns {Object}
 */
function analyzeCachingOpportunities(logs, endpointStats) {
  if (logs.length === 0) {
    return {
      caching_opportunities: [],
      total_potential_savings: {
        requests_eliminated: 0,
        cost_savings_usd: 0,
        performance_improvement_ms: 0,
      },
    };
  }

  const opportunities = [];
  let totalRequestsSaved = 0;
  let totalCostSavings = 0;
  let totalPerfImprovement = 0;

  endpointStats.forEach((stat) => {
    const endpointLogs = logs.filter((log) => log.endpoint === stat.endpoint);
    const getRequests = endpointLogs.filter(
      (log) => log.method === "GET"
    ).length;
    const getPercentage = (getRequests / stat.request_count) * 100;
    const errorRate = calculateErrorRate(stat.error_count, stat.request_count);

    // Check if meets caching criteria
    if (
      stat.request_count >= CACHING_CRITERIA.MIN_REQUESTS &&
      getPercentage >= CACHING_CRITERIA.MIN_GET_PERCENTAGE &&
      errorRate <= CACHING_CRITERIA.MAX_ERROR_RATE
    ) {
      const potentialCacheHitRate = Math.round(getPercentage);
      const potentialRequestsSaved = Math.floor(
        (potentialCacheHitRate / 100) * stat.request_count
      );

      // Estimate cost savings (assuming cached requests cost 10% of original)
      const costPerRequest = 0.0001 + stat.avg_response_time_ms * 0.000002;
      const costSavings = potentialRequestsSaved * costPerRequest * 0.9;

      // Performance improvement (cached responses are much faster)
      const perfImprovement =
        potentialRequestsSaved * stat.avg_response_time_ms * 0.8;

      // Recommend TTL based on request frequency
      let recommendedTTL = 15; // default 15 minutes
      if (stat.request_count > 500) recommendedTTL = 5;
      else if (stat.request_count < 200) recommendedTTL = 30;

      // Confidence level
      let confidence = "medium";
      if (getPercentage > 90 && errorRate < 1) confidence = "high";
      else if (getPercentage < 85 || errorRate > 1) confidence = "low";

      opportunities.push({
        endpoint: stat.endpoint,
        potential_cache_hit_rate: potentialCacheHitRate,
        current_requests: stat.request_count,
        potential_requests_saved: potentialRequestsSaved,
        estimated_cost_savings_usd: parseFloat(costSavings.toFixed(6)),
        recommended_ttl_minutes: recommendedTTL,
        recommendation_confidence: confidence,
      });

      totalRequestsSaved += potentialRequestsSaved;
      totalCostSavings += costSavings;
      totalPerfImprovement += perfImprovement;
    }
  });

  // Sort by potential savings (highest first)
  opportunities.sort(
    (a, b) => b.potential_requests_saved - a.potential_requests_saved
  );

  return {
    caching_opportunities: opportunities,
    total_potential_savings: {
      requests_eliminated: totalRequestsSaved,
      cost_savings_usd: parseFloat(totalCostSavings.toFixed(6)),
      performance_improvement_ms: Math.round(totalPerfImprovement),
    },
  };
}

module.exports = {
  analyzeCachingOpportunities,
};
