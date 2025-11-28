const { CACHING_CRITERIA } = require("../config/constants");
const { calculateErrorRate } = require("../utils/calculations");

/**
 * Generate actionable recommendations
 * @param {Array} endpointStats
 * @param {Array} performanceIssues
 * @param {Array} logs
 * @returns {Array}
 */
function generateRecommendations(endpointStats, performanceIssues, logs) {
  const recommendations = [];

  // Analyze caching opportunities
  endpointStats.forEach((stat) => {
    const { endpoint, request_count, error_count } = stat;

    // Get logs for this endpoint
    const endpointLogs = logs.filter((log) => log.endpoint === endpoint);
    const getRequests = endpointLogs.filter(
      (log) => log.method === "GET"
    ).length;
    const getPercentage = (getRequests / request_count) * 100;
    const errorRate = calculateErrorRate(error_count, request_count);

    // Check if endpoint is good candidate for caching
    if (
      request_count > CACHING_CRITERIA.MIN_REQUESTS &&
      getPercentage > CACHING_CRITERIA.MIN_GET_PERCENTAGE &&
      errorRate < CACHING_CRITERIA.MAX_ERROR_RATE
    ) {
      const cacheHitPotential = Math.round(getPercentage);
      recommendations.push(
        `Consider caching for ${endpoint} (${request_count} requests, ${cacheHitPotential}% cache-hit potential)`
      );
    }
  });

  // Add recommendations for performance issues
  performanceIssues.forEach((issue) => {
    if (issue.type === "slow_endpoint") {
      recommendations.push(
        `Investigate ${issue.endpoint} performance (avg ${issue.avg_response_time_ms}ms exceeds ${issue.threshold_ms}ms threshold)`
      );
    }

    if (issue.type === "high_error_rate") {
      recommendations.push(
        `Alert: ${issue.endpoint} has ${issue.error_rate_percentage}% error rate`
      );
    }
  });

  return recommendations;
}

module.exports = {
  generateRecommendations,
};
