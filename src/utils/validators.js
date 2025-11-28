const dayjs = require("dayjs");

/**
 * Validates if a log entry has all required fields
 * @param {Object} log - Single log entry
 * @returns {boolean}
 */
function isValidLog(log) {
  if (!log || typeof log !== "object") return false;

  const requiredFields = [
    "timestamp",
    "endpoint",
    "method",
    "response_time_ms",
    "status_code",
    "user_id",
    "request_size_bytes",
    "response_size_bytes",
  ];

  return requiredFields.every(
    (field) => log[field] !== undefined && log[field] !== null
  );
}

/**
 * Validates timestamp format
 * @param {string} timestamp
 * @returns {boolean}
 */
function isValidTimestamp(timestamp) {
  return dayjs(timestamp).isValid();
}

/**
 * Validates and sanitizes input logs array
 * @param {Array} logs - Array of log entries
 * @returns {Array} - Validated logs
 * @throws {Error} - If input is invalid
 */
function validateInput(logs) {
  if (!Array.isArray(logs)) {
    throw new Error("Input must be an array of log entries");
  }

  if (logs.length === 0) {
    return []; // Empty array is valid, will be handled gracefully
  }

  const validLogs = logs.filter((log, index) => {
    const valid = isValidLog(log) && isValidTimestamp(log.timestamp);
    if (!valid) {
      console.warn(`Invalid log entry at index ${index}, skipping...`);
    }
    return valid;
  });

  return validLogs;
}

module.exports = {
  validateInput,
  isValidLog,
  isValidTimestamp,
};
