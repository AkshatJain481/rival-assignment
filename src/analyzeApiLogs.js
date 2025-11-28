const { validateInput } = require("./utils/validators");
const { calculateSummary } = require("./core/summary");
const { calculateAllEndpointStats } = require("./core/endpointStats");
const { detectPerformanceIssues } = require("./core/performanceIssues");
const { generateRecommendations } = require("./core/recommendations");
const { getTopUsers } = require("./core/topUsers");
const { groupByHour } = require("./utils/timeUtils");
const { calculateCostAnalysis } = require("./advanced/costEstimation");
const { analyzeCachingOpportunities } = require("./advanced/cachingAnalysis");

/**
 * Analyzes API logs and generates comprehensive analytics
 * @param {Array} logs - Array of API log objects
 * @param {Object} options - Optional configuration
 * @returns {Object} Analysis results
 */
function analyzeApiLogs(logs, options = {}) {
  try {
    // Validate and sanitize input
    const validLogs = validateInput(logs);

    // Handle empty logs
    if (validLogs.length === 0) {
      return {
        summary: {
          total_requests: 0,
          time_range: { start: null, end: null },
          avg_response_time_ms: 0,
          error_rate_percentage: 0,
        },
        endpoint_stats: [],
        performance_issues: [],
        recommendations: [],
        hourly_distribution: {},
        top_users_by_requests: [],
      };
    }

    // Calculate core statistics
    const summary = calculateSummary(validLogs);
    const endpointStats = calculateAllEndpointStats(validLogs);
    const performanceIssues = detectPerformanceIssues(endpointStats, validLogs);
    const recommendations = generateRecommendations(
      endpointStats,
      performanceIssues,
      validLogs
    );
    const topUsers = getTopUsers(validLogs, 5);
    const hourlyDistribution = groupByHour(validLogs);

    // Advanced features
    const costAnalysis = calculateCostAnalysis(validLogs, endpointStats);
    const cachingAnalysis = analyzeCachingOpportunities(
      validLogs,
      endpointStats
    );

    // Build result object
    const result = {
      summary,
      endpoint_stats: endpointStats,
      performance_issues: performanceIssues,
      recommendations,
      hourly_distribution: hourlyDistribution,
      top_users_by_requests: topUsers,
      cost_analysis: costAnalysis,
      caching_opportunities: cachingAnalysis.caching_opportunities,
      total_potential_savings: cachingAnalysis.total_potential_savings,
    };

    return result;
  } catch (error) {
    throw new Error(`Failed to analyze API logs: ${error.message}`);
  }
}

module.exports = analyzeApiLogs;
