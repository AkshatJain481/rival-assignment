const analyzeApiLogs = require("../../src/analyzeApiLogs");
const fs = require("fs");
const path = require("path");

describe("analyzeApiLogs Integration", () => {
  let sampleData;

  beforeAll(() => {
    const dataPath = path.join(
      __dirname,
      "../fixtures/sample_test_data_small.json"
    );
    sampleData = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  });

  test("should analyze sample data successfully", () => {
    const result = analyzeApiLogs(sampleData);

    expect(result).toHaveProperty("summary");
    expect(result).toHaveProperty("endpoint_stats");
    expect(result).toHaveProperty("performance_issues");
    expect(result).toHaveProperty("recommendations");
    expect(result).toHaveProperty("hourly_distribution");
    expect(result).toHaveProperty("top_users_by_requests");
    expect(result).toHaveProperty("cost_analysis");
    expect(result).toHaveProperty("caching_opportunities");
  });

  test("should handle empty array", () => {
    const result = analyzeApiLogs([]);
    expect(result.summary.total_requests).toBe(0);
    expect(result.endpoint_stats).toEqual([]);
  });

  test("should throw error for invalid input", () => {
    expect(() => analyzeApiLogs("not an array")).toThrow();
    expect(() => analyzeApiLogs(null)).toThrow();
    expect(() => analyzeApiLogs(undefined)).toThrow();
  });

  test("should handle single log entry", () => {
    const singleLog = [sampleData[0]];
    const result = analyzeApiLogs(singleLog);
    expect(result.summary.total_requests).toBe(1);
  });

  test("should filter invalid log entries", () => {
    const mixedData = [
      ...sampleData.slice(0, 2),
      { invalid: "entry" },
      ...sampleData.slice(2, 4),
    ];
    const result = analyzeApiLogs(mixedData);
    expect(result.summary.total_requests).toBe(4);
  });
});
