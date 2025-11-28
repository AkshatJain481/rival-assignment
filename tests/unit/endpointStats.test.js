const { calculateAllEndpointStats } = require("../../src/core/endpointStats");

describe("Endpoint Statistics", () => {
  test("should calculate stats for multiple endpoints", () => {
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
        status_code: 200,
        user_id: "user_002",
        request_size_bytes: 256,
        response_size_bytes: 1024,
      },
      {
        timestamp: "2025-01-15T10:02:00Z",
        endpoint: "/api/payments",
        method: "POST",
        response_time_ms: 850,
        status_code: 500,
        user_id: "user_001",
        request_size_bytes: 2048,
        response_size_bytes: 512,
      },
    ];

    const stats = calculateAllEndpointStats(logs);

    expect(stats).toHaveLength(2);

    const usersStats = stats.find((s) => s.endpoint === "/api/users");
    expect(usersStats.request_count).toBe(2);
    expect(usersStats.avg_response_time_ms).toBe(150);
    expect(usersStats.fastest_request_ms).toBe(100);
    expect(usersStats.slowest_request_ms).toBe(200);
    expect(usersStats.error_count).toBe(0);

    const paymentsStats = stats.find((s) => s.endpoint === "/api/payments");
    expect(paymentsStats.request_count).toBe(1);
    expect(paymentsStats.error_count).toBe(1);
  });

  test("should return empty array for no logs", () => {
    const stats = calculateAllEndpointStats([]);
    expect(stats).toEqual([]);
  });
});
