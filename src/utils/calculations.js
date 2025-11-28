const { STATUS_CODES } = require("../config/constants");

/**
 * Calculate average of an array of numbers
 * @param {Array} numbers
 * @returns {number}
 */
function calculateAverage(numbers) {
  if (numbers.length === 0) return 0;
  const sum = numbers.reduce((acc, num) => acc + num, 0);
  return parseFloat((sum / numbers.length).toFixed(2));
}

/**
 * Check if status code is an error
 * @param {number} statusCode
 * @returns {boolean}
 */
function isErrorStatus(statusCode) {
  return statusCode >= STATUS_CODES.ERROR_MIN;
}

/**
 * Calculate error rate percentage
 * @param {number} errorCount
 * @param {number} totalCount
 * @returns {number}
 */
function calculateErrorRate(errorCount, totalCount) {
  if (totalCount === 0) return 0;
  return parseFloat(((errorCount / totalCount) * 100).toFixed(2));
}

/**
 * Find most common value in array
 * @param {Array} values
 * @returns {*}
 */
function findMostCommon(values) {
  if (values.length === 0) return null;

  const frequency = {};
  values.forEach((val) => {
    frequency[val] = (frequency[val] || 0) + 1;
  });

  let maxCount = 0;
  let mostCommon = null;

  Object.entries(frequency).forEach(([value, count]) => {
    if (count > maxCount) {
      maxCount = count;
      mostCommon = Number(value);
    }
  });

  return mostCommon;
}

/**
 * Sort array of objects by a key in descending order
 * @param {Array} array
 * @param {string} key
 * @param {number} limit
 * @returns {Array}
 */
function sortByKeyDesc(array, key, limit = null) {
  const sorted = [...array].sort((a, b) => b[key] - a[key]);
  return limit ? sorted.slice(0, limit) : sorted;
}

module.exports = {
  calculateAverage,
  isErrorStatus,
  calculateErrorRate,
  findMostCommon,
  sortByKeyDesc,
};
