# 🚀 API Log Analytics Engine

A high‑performance, serverless‑ready analytics engine that processes raw API call logs and generates detailed operational insights.  
Built for speed, accuracy, and extensibility — capable of analyzing **10,000 logs in ~200ms** with **92.8% test coverage**.

---

## ✨ Features

### ✅ Core Features
- **Summary Analytics** (total requests, avg latency, error rates)
- **Per‑Endpoint Metrics**
- **Performance Issue Detection** (medium/high/critical)
- **Actionable Recommendations**
- **Top Users by Request Count**
- **Hourly Traffic Distribution**

### 🚀 Advanced Features
- **Cost Estimation Engine**  
  Estimates serverless compute cost per endpoint and overall usage.
- **Caching Opportunity Analysis**  
  Detects endpoints that qualify for caching and estimates potential savings.

---

## 📦 Quick Start

### **Prerequisites**
- Node.js **14+**
- npm **6+**

### **Installation**
```bash
git clone <repository-url>
cd rival-assignment
npm install
```

---

## 🧪 Usage Example

```js
const analyzeApiLogs = require('./src/analyzeApiLogs');

const logs = [
  {
    timestamp: "2025-01-15T10:00:00Z",
    endpoint: "/api/users",
    method: "GET",
    response_time_ms: 120,
    status_code: 200,
    user_id: "user_001",
    request_size_bytes: 256,
    response_size_bytes: 1024
  }
];

const result = analyzeApiLogs(logs);
console.log(JSON.stringify(result, null, 2));
```

---

## 📊 Output Structure (Simplified)

```json
{
  "summary": { ... },
  "endpoint_stats": { ... },
  "performance_issues": [ ... ],
  "recommendations": [ ... ],
  "hourly_distribution": { ... },
  "top_users_by_requests": [ ... ],
  "cost_analysis": { ... },
  "caching_opportunities": [ ... ],
  "total_potential_savings": 0
}
```

---

## 📁 Project Structure

```
rival-assignment/
├── src/
│   ├── analyzeApiLogs.js
│   ├── config/constants.js
│   ├── core/
│   │   ├── summary.js
│   │   ├── endpointStats.js
│   │   ├── performanceIssues.js
│   │   ├── recommendations.js
│   │   └── topUsers.js
│   ├── advanced/
│   │   ├── costEstimation.js
│   │   └── cachingAnalysis.js
│   └── utils/
│       ├── validators.js
│       ├── timeUtils.js
│       └── calculations.js
├── tests/
├── index.js
└── package.json
```

---

## ⚙️ Configuration

Edit `src/config/constants.js`:

```js
module.exports = {
  PERFORMANCE_THRESHOLDS: {
    MEDIUM: 500,
    HIGH: 1000,
    CRITICAL: 2000
  },
  ERROR_RATE_THRESHOLDS: {
    MEDIUM: 0.05,
    HIGH: 0.10,
    CRITICAL: 0.15
  },
  COST: {
    PER_REQUEST: 0.0001,
    PER_MS_EXECUTION: 0.000002
  },
  CACHING_RULES: {
    MIN_REQUESTS: 100,
    MIN_GET_PERCENTAGE: 0.8,
    MAX_ERROR_RATE: 0.02
  }
};
```

---

## 🧠 Algorithm Complexity

- **Time Complexity:** `O(n)`  
- **Space Complexity:** `O(n + m + k)`  
  - `n` = logs  
  - `m` = unique endpoints  
  - `k` = unique users  

---

## ⚡ Performance Characteristics

- **10,000 logs → ~192ms**
- **50,000 logs → ~774ms**
- Linear scalability  
- Efficient memory footprint  

---

## 🛡️ Error Handling

The system gracefully handles:
- Missing fields
- Invalid timestamps
- Unknown HTTP methods
- Negative response times  
Invalid logs are *skipped with warnings*, not errors.

---

## 📜 npm Scripts

```bash
npm test             # Run all tests
npm run test:watch   # Watch mode
npm run test:coverage # Coverage report
npm run lint         # Lint code
```

---

## 👤 Author

**Name:** Akshat Jain 
**Email:** akshatjain481@gmail.com 
**GitHub:** https://github.com/AkshatJain481

---

## ⭐ Contribute

Feel free to open issues or submit PRs to improve the analytics engine!