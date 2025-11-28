const { sortByKeyDesc } = require("../utils/calculations");

/**
 * Calculate top users by request count
 * @param {Array} logs
 * @param {number} limit - Number of top users to return (default 5)
 * @returns {Array}
 */
function getTopUsers(logs, limit = 5) {
  if (logs.length === 0) return [];

  const userCounts = {};

  // Count requests per user
  logs.forEach((log) => {
    const { user_id: userId } = log;
    userCounts[userId] = (userCounts[userId] || 0) + 1;
  });

  // Convert to array and sort
  const userArray = Object.entries(userCounts).map(([userId, count]) => ({
    user_id: userId,
    request_count: count,
  }));

  return sortByKeyDesc(userArray, "request_count", limit);
}

module.exports = {
  getTopUsers,
};
