const {
  calculateCostAnalysis,
  getMemoryCost,
} = require("../../src/advanced/costEstimation");

describe("Cost Estimation", () => {
  describe("getMemoryCost", () => {
    test("should return small cost for 0-1KB", () => {
      expect(getMemoryCost(512)).toBe(0.00001);
      expect(getMemoryCost(1024)).toBe(0.00001);
    });

    test("should return medium cost for 1-10KB", () => {
      expect(getMemoryCost(2048)).toBe(0.00005);
      expect(getMemoryCost(5120)).toBe(0.00005);
    });

    test("should return large cost for 10KB+", () => {
      expect(getMemoryCost(15360)).toBe(0.0001);
      expect(getMemoryCost(20480)).toBe(0.0001);
    });
  });

  describe("calculateCostAnalysis", () => {
    test("should calculate total costs correctly", () => {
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
      ];

      const endpointStats = [
        {
          endpoint: "/api/users",
          request_count: 2,
          avg_response_time_ms: 150,
          error_count: 0,
        },
      ];

      const result = calculateCostAnalysis(logs, endpointStats);

      expect(result.total_cost_usd).toBeGreaterThan(0);
      expect(result.cost_breakdown.request_costs).toBe(0.0002); // 2 * 0.0001
      expect(result.cost_breakdown.execution_costs).toBeGreaterThan(0);
      expect(result.cost_by_endpoint).toHaveLength(1);
    });

    test("should handle empty logs", () => {
      const result = calculateCostAnalysis([], []);
      expect(result.total_cost_usd).toBe(0);
      expect(result.cost_by_endpoint).toEqual([]);
    });
  });
});
