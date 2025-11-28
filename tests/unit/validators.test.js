const {
  validateInput,
  isValidLog,
  isValidTimestamp,
} = require("../../src/utils/validators");

describe("Validators", () => {
  describe("isValidTimestamp", () => {
    test("should validate correct ISO timestamp", () => {
      expect(isValidTimestamp("2025-01-15T10:00:00Z")).toBe(true);
    });

    test("should reject invalid timestamp", () => {
      expect(isValidTimestamp("invalid-date")).toBe(false);
      expect(isValidTimestamp("")).toBe(false);
      expect(isValidTimestamp(null)).toBe(false);
    });
  });

  describe("isValidLog", () => {
    test("should validate complete log entry", () => {
      const validLog = {
        timestamp: "2025-01-15T10:00:00Z",
        endpoint: "/api/users",
        method: "GET",
        response_time_ms: 120,
        status_code: 200,
        user_id: "user_001",
        request_size_bytes: 256,
        response_size_bytes: 1024,
      };
      expect(isValidLog(validLog)).toBe(true);
    });

    test("should reject log with missing fields", () => {
      const invalidLog = {
        timestamp: "2025-01-15T10:00:00Z",
        endpoint: "/api/users",
      };
      expect(isValidLog(invalidLog)).toBe(false);
    });

    test("should reject null or undefined", () => {
      expect(isValidLog(null)).toBe(false);
      expect(isValidLog(undefined)).toBe(false);
      expect(isValidLog({})).toBe(false);
    });
  });

  describe("validateInput", () => {
    test("should return empty array for empty input", () => {
      expect(validateInput([])).toEqual([]);
    });

    test("should throw error for non-array input", () => {
      expect(() => validateInput("not an array")).toThrow(
        "Input must be an array"
      );
      expect(() => validateInput(123)).toThrow("Input must be an array");
      expect(() => validateInput(null)).toThrow("Input must be an array");
    });

    test("should filter out invalid logs", () => {
      const logs = [
        {
          timestamp: "2025-01-15T10:00:00Z",
          endpoint: "/api/users",
          method: "GET",
          response_time_ms: 120,
          status_code: 200,
          user_id: "user_001",
          request_size_bytes: 256,
          response_size_bytes: 1024,
        },
        { invalid: "log" },
        {
          timestamp: "2025-01-15T10:01:00Z",
          endpoint: "/api/payments",
          method: "POST",
          response_time_ms: 850,
          status_code: 200,
          user_id: "user_002",
          request_size_bytes: 2048,
          response_size_bytes: 512,
        },
      ];

      const result = validateInput(logs);
      expect(result).toHaveLength(2);
    });
  });
});
