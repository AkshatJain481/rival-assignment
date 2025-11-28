const analyzeApiLogs = require("./src/analyzeApiLogs");

// Export the main function
module.exports = analyzeApiLogs;

// Example usage if run directly
if (require.main === module) {
  const fs = require("fs");
  const path = require("path");

  // Load sample data
  const samplePath = path.join(
    __dirname,
    "tests/fixtures/sample_test_data_small.json"
  );

  try {
    const sampleData = JSON.parse(fs.readFileSync(samplePath, "utf8"));
    const results = analyzeApiLogs(sampleData);

    console.log("Analysis Results:");
    console.log(JSON.stringify(results, null, 2));
  } catch (error) {
    console.error("Error:", error.message);
  }
}
