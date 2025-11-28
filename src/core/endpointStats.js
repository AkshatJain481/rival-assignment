const {
  calculateAverage,
  isErrorStatus,
  findMostCommon,
} = require("../utils/calculations");

/**
 * Group logs by endpoint
 * @param {Array} logs
 * @returns {Object} - { "/api/users": [...logs] }
 */
function groupByEndpoint(logs) {
  const grouped = {};

  logs.forEach((log) => {
    const { endpoint } = log;
    if (!grouped[endpoint]) {
      grouped[endpoint] = [];
    }
    grouped[endpoint].push(log);
  });

  return grouped;
}

/**
 * Calculate statistics for a single endpoint
 * @param {Array} endpointLogs - Logs for one endpoint
 * @returns {Object}
 */
function calculateEndpointStats(endpointLogs) {
  const requestCount = endpointLogs.length;

  const responseTimes = endpointLogs.map((log) => log.response_time_ms);
  const avgResponseTime = calculateAverage(responseTimes);
  const slowestRequest = Math.max(...responseTimes);
  const fastestRequest = Math.min(...responseTimes);

  const errorCount = endpointLogs.filter((log) =>
    isErrorStatus(log.status_code)
  ).length;

  const statusCodes = endpointLogs.map((log) => log.status_code);
  const mostCommonStatus = findMostCommon(statusCodes);

  return {
    request_count: requestCount,
    avg_response_time_ms: avgResponseTime,
    slowest_request_ms: slowestRequest,
    fastest_request_ms: fastestRequest,
    error_count: errorCount,
    most_common_status: mostCommonStatus,
  };
}

/**
 * Calculate stats for all endpoints
 * @param {Array} logs
 * @returns {Array}
 */
function calculateAllEndpointStats(logs) {
  const grouped = groupByEndpoint(logs);
  const stats = [];

  Object.entries(grouped).forEach(([endpoint, endpointLogs]) => {
    stats.push({
      endpoint,
      ...calculateEndpointStats(endpointLogs),
    });
  });

  return stats;
}

module.exports = {
  groupByEndpoint,
  calculateEndpointStats,
  calculateAllEndpointStats,
};
