const { calculateSummary } = require("../../src/core/summary");

describe("Summary Statistics", () => {
  test("should calculate summary for valid logs", () => {
    const logs = [
      {
        timestamp: "2025-01-15T10:00:00Z",
        endpoint: "/api/users",
        method: "GET",
        response_time_ms: 100,
        status_code: 200,
        user_id: "user_001",
        request_size_bytes: 256,
        response_size_bytes: 1024,
      },
      {
        timestamp: "2025-01-15T10:01:00Z",
        endpoint: "/api/users",
        method: "GET",
        response_time_ms: 200,
        status_code: 500,
        user_id: "user_002",
        request_size_bytes: 256,
        response_size_bytes: 1024,
      },
    ];

    const summary = calculateSummary(logs);

    expect(summary.total_requests).toBe(2);
    expect(summary.avg_response_time_ms).toBe(150);
    expect(summary.error_rate_percentage).toBe(50);
    expect(summary.time_range.start).toBe("2025-01-15T10:00:00Z");
    expect(summary.time_range.end).toBe("2025-01-15T10:01:00Z");
  });

  test("should handle empty logs array", () => {
    const summary = calculateSummary([]);
    expect(summary.total_requests).toBe(0);
    expect(summary.avg_response_time_ms).toBe(0);
    expect(summary.error_rate_percentage).toBe(0);
    expect(summary.time_range.start).toBe(null);
    expect(summary.time_range.end).toBe(null);
  });

  test("should handle single log entry", () => {
    const logs = [
      {
        timestamp: "2025-01-15T10:00:00Z",
        endpoint: "/api/users",
        method: "GET",
        response_time_ms: 150,
        status_code: 200,
        user_id: "user_001",
        request_size_bytes: 256,
        response_size_bytes: 1024,
      },
    ];

    const summary = calculateSummary(logs);
    expect(summary.total_requests).toBe(1);
    expect(summary.avg_response_time_ms).toBe(150);
    expect(summary.error_rate_percentage).toBe(0);
  });
});
