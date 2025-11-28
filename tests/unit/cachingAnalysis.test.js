const {
  analyzeCachingOpportunities,
} = require("../../src/advanced/cachingAnalysis");

describe("Caching Analysis", () => {
  test("should identify caching opportunities", () => {
    const logs = [];
    // Generate 120 GET requests
    for (let i = 0; i < 120; i++) {
      logs.push({
        timestamp: `2025-01-15T10:${String(i % 60).padStart(2, "0")}:00Z`,
        endpoint: "/api/users",
        method: "GET",
        response_time_ms: 150,
        status_code: 200,
        user_id: `user_${i % 10}`,
        request_size_bytes: 256,
        response_size_bytes: 1024,
      });
    }

    const endpointStats = [
      {
        endpoint: "/api/users",
        request_count: 120,
        avg_response_time_ms: 150,
        error_count: 0,
      },
    ];

    const result = analyzeCachingOpportunities(logs, endpointStats);

    expect(result.caching_opportunities).toHaveLength(1);
    expect(result.caching_opportunities[0].endpoint).toBe("/api/users");
    expect(
      result.caching_opportunities[0].potential_cache_hit_rate
    ).toBeGreaterThan(80);
    expect(result.total_potential_savings.requests_eliminated).toBeGreaterThan(
      0
    );
  });

  test("should not recommend caching for high error endpoints", () => {
    const logs = [];
    for (let i = 0; i < 120; i++) {
      logs.push({
        timestamp: `2025-01-15T10:${String(i % 60).padStart(2, "0")}:00Z`,
        endpoint: "/api/payments",
        method: "GET",
        response_time_ms: 150,
        status_code: i % 2 === 0 ? 200 : 500, // 50% error rate
        user_id: `user_${i % 10}`,
        request_size_bytes: 256,
        response_size_bytes: 1024,
      });
    }

    const endpointStats = [
      {
        endpoint: "/api/payments",
        request_count: 120,
        avg_response_time_ms: 150,
        error_count: 60,
      },
    ];

    const result = analyzeCachingOpportunities(logs, endpointStats);
    expect(result.caching_opportunities).toHaveLength(0);
  });

  test("should handle empty logs", () => {
    const result = analyzeCachingOpportunities([], []);
    expect(result.caching_opportunities).toEqual([]);
    expect(result.total_potential_savings.requests_eliminated).toBe(0);
  });
});
