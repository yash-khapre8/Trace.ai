# Trace.ai — MERN + AI Code Review Platform

Full-stack code review and learning platform built with React, Express, MongoDB, and Groq AI, paired with an automated QA testing suite.

## Tech Stack

- **Frontend:** React 19, Vite 7, React Router 7, Axios, Monaco Editor (`http://localhost:5173`)
- **Backend:** Node.js, Express 5, MongoDB (Mongoose 9), JWT, bcryptjs, express-rate-limit (`http://localhost:5001`)
- **AI Integration:** Groq SDK (`groq-sdk`) with `USE_MOCK_AI=true` toggle for deterministic testing
- **QA & Testing (`testing/`):** Selenium 4 + TestNG (Java 17 POM + ExtentReports 5 + Log4j2), Cypress 13, Apache JMeter 5.6.3, Jenkins + Docker Compose

## Project Structure

```
AIcodeMentor/
├── client/                  # React + Vite frontend
├── server/                  # Express + MongoDB backend API
├── testing/                 # Automated QA suite (Selenium, Cypress, JMeter, Jenkins, QA docs)
│   ├── selenium-pom/        # Java Maven POM tests (TC_01–TC_06)
│   ├── cypress/             # Cypress E2E test (TC_07)
│   ├── jmeter/              # JMeter load test plans (TC_08–TC_10)
│   ├── docs/                # Test Plan, Test Cases, RTM, Defect Report (.md & .xlsx), Locator Notes
│   ├── reports/             # ExtentReport, Cypress Mochawesome, JMeter HTML dashboards
│   ├── Jenkinsfile          # Declarative CI pipeline
│   └── README.md            # Detailed QA runbook & commands
└── start.sh                 # Quick-start script for backend + frontend
```

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local on `localhost:27017` or Atlas)
- Groq API key (or set `USE_MOCK_AI=true` in `server/.env`)

### 1. Backend (`server/`)
```bash
cd server
npm install
cp .env.example .env   # Configure PORT=5001, MONGODB_URI, JWT_SECRET, GROQ_API_KEY, USE_MOCK_AI
npm run dev
```
Runs at `http://localhost:5001` (health check: `GET /health`).

### 2. Frontend (`client/`)
```bash
cd client
npm install
npm run dev
```
Runs at `http://localhost:5173`.

## API Endpoints

- **Auth:** `POST /api/auth/signup`, `POST /api/auth/login`, `GET /api/auth/me`
- **Review (JWT required):** `POST /api/review/submit`, `GET /api/review/history?page=1&limit=10`, `GET /api/review/:id`, `POST /api/review/:id/chat`
- **Health:** `GET /health`

## Running the QA Suite

See [testing/README.md](testing/README.md) for full setup and report paths:
- **Selenium:** `cd testing/selenium-pom && mvn test -Dheadless=true`
- **Cypress:** `cd testing/cypress && unset ELECTRON_RUN_AS_NODE && npx cypress run`
- **JMeter:** `cd testing/jmeter && jmeter -n -t TC08_login_load.jmx -l results/TC08_results.jtl -e -o ../reports/jmeter-html/tc08`
