const analyzeApiLogs = require("../../src/analyzeApiLogs");

describe("Performance Tests", () => {
  test("should process 10,000 logs in under 2 seconds", () => {
    // Generate 10,000 logs
    const largeLogs = [];
    const endpoints = [
      "/api/users",
      "/api/payments",
      "/api/reports",
      "/api/search",
    ];
    const methods = ["GET", "POST", "PUT", "DELETE"];

    for (let i = 0; i < 10000; i++) {
      largeLogs.push({
        timestamp: `2025-01-15T${String(10 + Math.floor(i / 3600)).padStart(
          2,
          "0"
        )}:${String(Math.floor((i % 3600) / 60)).padStart(2, "0")}:${String(
          i % 60
        ).padStart(2, "0")}Z`,
        endpoint: endpoints[i % 4],
        method: methods[i % 4],
        response_time_ms: 100 + Math.floor(Math.random() * 900),
        status_code: Math.random() > 0.9 ? 500 : 200,
        user_id: `user_${String(i % 100).padStart(3, "0")}`,
        request_size_bytes: 256 + Math.floor(Math.random() * 2048),
        response_size_bytes: 512 + Math.floor(Math.random() * 10240),
      });
    }

    const startTime = Date.now();
    const result = analyzeApiLogs(largeLogs);
    const endTime = Date.now();

    const executionTime = endTime - startTime;

    expect(executionTime).toBeLessThan(2000); // Must be under 2 seconds
    expect(result.summary.total_requests).toBe(10000);

    console.log(`Processed 10,000 logs in ${executionTime}ms`);
  });

  test("should handle 50,000 logs efficiently", () => {
    const massiveLogs = [];
    for (let i = 0; i < 50000; i++) {
      massiveLogs.push({
        timestamp: `2025-01-15T${String(10 + Math.floor(i / 3600)).padStart(
          2,
          "0"
        )}:${String(Math.floor((i % 3600) / 60)).padStart(2, "0")}:${String(
          i % 60
        ).padStart(2, "0")}Z`,
        endpoint: "/api/users",
        method: "GET",
        response_time_ms: 100,
        status_code: 200,
        user_id: `user_${i % 1000}`,
        request_size_bytes: 256,
        response_size_bytes: 1024,
      });
    }

    const startTime = Date.now();
    const result = analyzeApiLogs(massiveLogs);
    const endTime = Date.now();

    expect(result.summary.total_requests).toBe(50000);
    console.log(`Processed 50,000 logs in ${endTime - startTime}ms`);
  });
});
