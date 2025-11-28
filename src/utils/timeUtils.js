const dayjs = require("dayjs");
const utc = require("dayjs/plugin/utc");

dayjs.extend(utc);

/**
 * Parse timestamp to dayjs object
 * @param {string} timestamp - ISO timestamp
 * @returns {Object} - dayjs object
 */
function parseTimestamp(timestamp) {
  return dayjs(timestamp);
}

/**
 * Get hour key from timestamp (e.g., "10:00")
 * @param {string} timestamp - ISO timestamp
 * @returns {string} - Hour in HH:00 format
 */
function getHourKey(timestamp) {
  const date = dayjs(timestamp);
  return `${date.format("HH")}:00`;
}

/**
 * Get time range from logs
 * @param {Array} logs - Array of log entries
 * @returns {Object} - { start, end }
 */
function getTimeRange(logs) {
  if (logs.length === 0) {
    return { start: null, end: null };
  }

  // Find min and max timestamps manually
  let minTimestamp = logs[0].timestamp;
  let maxTimestamp = logs[0].timestamp;

  logs.forEach((log) => {
    const current = dayjs(log.timestamp);
    const min = dayjs(minTimestamp);
    const max = dayjs(maxTimestamp);

    if (current.isBefore(min)) {
      minTimestamp = log.timestamp;
    }
    if (current.isAfter(max)) {
      maxTimestamp = log.timestamp;
    }
  });

  return {
    start: minTimestamp,
    end: maxTimestamp,
  };
}

/**
 * Group logs by hour
 * @param {Array} logs - Array of log entries
 * @returns {Object} - { "10:00": 234, "11:00": 456 }
 */
function groupByHour(logs) {
  const hourly = {};

  logs.forEach((log) => {
    const hour = getHourKey(log.timestamp);
    hourly[hour] = (hourly[hour] || 0) + 1;
  });

  return hourly;
}

/**
 * Get logs within a time window (in minutes)
 * @param {Array} logs - Array of log entries
 * @param {string} centerTimestamp - Center timestamp
 * @param {number} windowMinutes - Time window in minutes
 * @returns {Array} - Filtered logs
 */
function getLogsInWindow(logs, centerTimestamp, windowMinutes) {
  const center = dayjs(centerTimestamp);
  const start = center.subtract(windowMinutes / 2, "minute");
  const end = center.add(windowMinutes / 2, "minute");

  return logs.filter((log) => {
    const logTime = dayjs(log.timestamp);
    return logTime.isAfter(start) && logTime.isBefore(end);
  });
}

/**
 * Group logs by minute
 * @param {Array} logs - Array of log entries
 * @returns {Object} - { "2025-01-15T10:30": [...logs] }
 */
function groupByMinute(logs) {
  const byMinute = {};

  logs.forEach((log) => {
    const minuteKey = dayjs(log.timestamp).format("YYYY-MM-DDTHH:mm");
    if (!byMinute[minuteKey]) {
      byMinute[minuteKey] = [];
    }
    byMinute[minuteKey].push(log);
  });

  return byMinute;
}

module.exports = {
  parseTimestamp,
  getHourKey,
  getTimeRange,
  groupByHour,
  getLogsInWindow,
  groupByMinute,
};
