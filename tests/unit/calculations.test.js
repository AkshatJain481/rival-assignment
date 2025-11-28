const {
  calculateAverage,
  isErrorStatus,
  calculateErrorRate,
  findMostCommon,
  sortByKeyDesc,
} = require("../../src/utils/calculations");

describe("Calculations", () => {
  describe("calculateAverage", () => {
    test("should calculate average correctly", () => {
      expect(calculateAverage([100, 200, 300])).toBe(200);
      expect(calculateAverage([1, 2, 3, 4, 5])).toBe(3);
    });

    test("should return 0 for empty array", () => {
      expect(calculateAverage([])).toBe(0);
    });

    test("should handle single value", () => {
      expect(calculateAverage([42])).toBe(42);
    });

    test("should round to 2 decimal places", () => {
      expect(calculateAverage([1, 2, 3])).toBe(2);
      expect(calculateAverage([10, 15, 20])).toBe(15);
    });
  });

  describe("isErrorStatus", () => {
    test("should identify error status codes", () => {
      expect(isErrorStatus(400)).toBe(true);
      expect(isErrorStatus(404)).toBe(true);
      expect(isErrorStatus(500)).toBe(true);
      expect(isErrorStatus(503)).toBe(true);
    });

    test("should identify success status codes", () => {
      expect(isErrorStatus(200)).toBe(false);
      expect(isErrorStatus(201)).toBe(false);
      expect(isErrorStatus(204)).toBe(false);
      expect(isErrorStatus(304)).toBe(false);
    });
  });

  describe("calculateErrorRate", () => {
    test("should calculate error rate correctly", () => {
      expect(calculateErrorRate(10, 100)).toBe(10);
      expect(calculateErrorRate(5, 50)).toBe(10);
      expect(calculateErrorRate(1, 10)).toBe(10);
    });

    test("should return 0 for no errors", () => {
      expect(calculateErrorRate(0, 100)).toBe(0);
    });

    test("should return 0 for zero total", () => {
      expect(calculateErrorRate(0, 0)).toBe(0);
    });

    test("should handle 100% error rate", () => {
      expect(calculateErrorRate(50, 50)).toBe(100);
    });
  });

  describe("findMostCommon", () => {
    test("should find most common value", () => {
      expect(findMostCommon([200, 200, 404, 500])).toBe(200);
      expect(findMostCommon([1, 2, 2, 3, 3, 3])).toBe(3);
    });

    test("should return null for empty array", () => {
      expect(findMostCommon([])).toBe(null);
    });

    test("should handle single value", () => {
      expect(findMostCommon([42])).toBe(42);
    });
  });

  describe("sortByKeyDesc", () => {
    test("should sort by key in descending order", () => {
      const data = [
        { name: "a", count: 5 },
        { name: "b", count: 10 },
        { name: "c", count: 3 },
      ];
      const sorted = sortByKeyDesc(data, "count");
      expect(sorted[0].count).toBe(10);
      expect(sorted[2].count).toBe(3);
    });

    test("should limit results when limit provided", () => {
      const data = [
        { name: "a", count: 5 },
        { name: "b", count: 10 },
        { name: "c", count: 3 },
      ];
      const sorted = sortByKeyDesc(data, "count", 2);
      expect(sorted).toHaveLength(2);
      expect(sorted[0].count).toBe(10);
    });
  });
});
