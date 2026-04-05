# 📄  Timestamp Microservice README

A simple API that returns Unix and UTC time for a given date or the current time.

## 🚀 Features
- Get current timestamp
- Convert date string to Unix & UTC
- Accept Unix timestamps as input
- Error handling for invalid dates

## 🛠 Tech Stack
- Node.js
- Express.js

## 📌 API Endpoints

### 1. Current Time
GET /api
Example:
http://localhost:3000/api
---

### 2. Date Input

GET /api/:date


#### Examples:

/api/2024-01-01
/api/1451001600000


---

### ✅ Response:
```json
{
  "unix": 1704067200000,
  "utc": "Mon, 01 Jan 2024 00:00:00 GMT"
}
