const { getTimeRange } = require("../utils/timeUtils");
const {
  calculateAverage,
  isErrorStatus,
  calculateErrorRate,
} = require("../utils/calculations");

/**
 * Calculate summary statistics
 * @param {Array} logs - Array of log entries
 * @returns {Object} - Summary object
 */
function calculateSummary(logs) {
  if (logs.length === 0) {
    return {
      total_requests: 0,
      time_range: { start: null, end: null },
      avg_response_time_ms: 0,
      error_rate_percentage: 0,
    };
  }

  const totalRequests = logs.length;
  const timeRange = getTimeRange(logs);

  const responseTimes = logs.map((log) => log.response_time_ms);
  const avgResponseTime = calculateAverage(responseTimes);

  const errorCount = logs.filter((log) =>
    isErrorStatus(log.status_code)
  ).length;
  const errorRate = calculateErrorRate(errorCount, totalRequests);

  return {
    total_requests: totalRequests,
    time_range: timeRange,
    avg_response_time_ms: avgResponseTime,
    error_rate_percentage: errorRate,
  };
}

module.exports = {
  calculateSummary,
};
