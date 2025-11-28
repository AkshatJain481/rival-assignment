const { COST_RATES } = require("../config/constants");

/**
 * Get memory cost tier based on response size
 * @param {number} sizeBytes
 * @returns {number}
 */
function getMemoryCost(sizeBytes) {
  const sizeKB = sizeBytes / 1024;

  if (sizeKB <= 1) return COST_RATES.MEMORY.SMALL;
  if (sizeKB <= 10) return COST_RATES.MEMORY.MEDIUM;
  return COST_RATES.MEMORY.LARGE;
}

/**
 * Calculate cost for a single log entry
 * @param {Object} log
 * @returns {Object}
 */
function calculateLogCost(log) {
  const requestCost = COST_RATES.PER_REQUEST;
  const executionCost = log.response_time_ms * COST_RATES.PER_MS_EXECUTION;
  const memoryCost = getMemoryCost(log.response_size_bytes);

  return {
    request: requestCost,
    execution: executionCost,
    memory: memoryCost,
    total: requestCost + executionCost + memoryCost,
  };
}

/**
 * Calculate cost analysis for all logs
 * @param {Array} logs
 * @param {Array} endpointStats
 * @returns {Object}
 */
function calculateCostAnalysis(logs, endpointStats) {
  if (logs.length === 0) {
    return {
      total_cost_usd: 0,
      cost_breakdown: {
        request_costs: 0,
        execution_costs: 0,
        memory_costs: 0,
      },
      cost_by_endpoint: [],
      optimization_potential_usd: 0,
    };
  }

  let totalRequestCost = 0;
  let totalExecutionCost = 0;
  let totalMemoryCost = 0;

  // Calculate total costs
  logs.forEach((log) => {
    const costs = calculateLogCost(log);
    totalRequestCost += costs.request;
    totalExecutionCost += costs.execution;
    totalMemoryCost += costs.memory;
  });

  // Calculate cost per endpoint
  const costByEndpoint = [];
  const endpointGroups = {};

  logs.forEach((log) => {
    if (!endpointGroups[log.endpoint]) {
      endpointGroups[log.endpoint] = [];
    }
    endpointGroups[log.endpoint].push(log);
  });

  Object.entries(endpointGroups).forEach(([endpoint, endpointLogs]) => {
    let endpointCost = 0;

    endpointLogs.forEach((log) => {
      endpointCost += calculateLogCost(log).total;
    });

    costByEndpoint.push({
      endpoint,
      total_cost: parseFloat(endpointCost.toFixed(6)),
      cost_per_request: parseFloat(
        (endpointCost / endpointLogs.length).toFixed(6)
      ),
    });
  });

  // Sort by total cost descending
  costByEndpoint.sort((a, b) => b.total_cost - a.total_cost);

  // Calculate optimization potential (slow endpoints cost more)
  let optimizationPotential = 0;
  endpointStats.forEach((stat) => {
    if (stat.avg_response_time_ms > 1000) {
      const endpointLogs = logs.filter((log) => log.endpoint === stat.endpoint);
      const potentialSavings = endpointLogs.length * 0.001; // Rough estimate
      optimizationPotential += potentialSavings;
    }
  });

  const totalCost = totalRequestCost + totalExecutionCost + totalMemoryCost;

  return {
    total_cost_usd: parseFloat(totalCost.toFixed(6)),
    cost_breakdown: {
      request_costs: parseFloat(totalRequestCost.toFixed(6)),
      execution_costs: parseFloat(totalExecutionCost.toFixed(6)),
      memory_costs: parseFloat(totalMemoryCost.toFixed(6)),
    },
    cost_by_endpoint: costByEndpoint,
    optimization_potential_usd: parseFloat(optimizationPotential.toFixed(6)),
  };
}

module.exports = {
  calculateCostAnalysis,
  calculateLogCost,
  getMemoryCost,
};
