const {
  PERFORMANCE_THRESHOLDS,
  ERROR_RATE_THRESHOLDS,
} = require("../config/constants");
const { calculateErrorRate } = require("../utils/calculations");
const { isErrorStatus } = require("../utils/calculations");

/**
 * Determine severity based on response time
 * @param {number} responseTime
 * @returns {string|null}
 */
function getPerformanceSeverity(responseTime) {
  if (responseTime > PERFORMANCE_THRESHOLDS.CRITICAL) return "critical";
  if (responseTime > PERFORMANCE_THRESHOLDS.HIGH) return "high";
  if (responseTime > PERFORMANCE_THRESHOLDS.MEDIUM) return "medium";
  return null;
}

/**
 * Determine severity based on error rate
 * @param {number} errorRate
 * @returns {string|null}
 */
function getErrorRateSeverity(errorRate) {
  if (errorRate > ERROR_RATE_THRESHOLDS.CRITICAL) return "critical";
  if (errorRate > ERROR_RATE_THRESHOLDS.HIGH) return "high";
  if (errorRate > ERROR_RATE_THRESHOLDS.MEDIUM) return "medium";
  return null;
}

/**
 * Detect performance issues from endpoint stats
 * @param {Array} endpointStats - Array of endpoint statistics
 * @param {Array} logs - Original logs for detailed analysis
 * @returns {Array}
 */
function detectPerformanceIssues(endpointStats, logs) {
  const issues = [];

  endpointStats.forEach((stat) => {
    const { endpoint, avg_response_time_ms, error_count, request_count } = stat;

    // Check for slow endpoints
    const performanceSeverity = getPerformanceSeverity(avg_response_time_ms);
    if (performanceSeverity) {
      issues.push({
        type: "slow_endpoint",
        endpoint,
        avg_response_time_ms,
        threshold_ms: PERFORMANCE_THRESHOLDS.MEDIUM,
        severity: performanceSeverity,
      });
    }

    // Check for high error rates
    const errorRate = calculateErrorRate(error_count, request_count);
    const errorSeverity = getErrorRateSeverity(errorRate);
    if (errorSeverity) {
      issues.push({
        type: "high_error_rate",
        endpoint,
        error_rate_percentage: errorRate,
        severity: errorSeverity,
      });
    }
  });

  return issues;
}

module.exports = {
  detectPerformanceIssues,
  getPerformanceSeverity,
  getErrorRateSeverity,
};
