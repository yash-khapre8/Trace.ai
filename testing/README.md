# Trace.ai — Software Testing & QA Automation Suite

Complete automated testing and QA documentation suite for **Trace.ai** (MERN + AI Code Review Platform).

---

## 1. Prerequisites & Environment Setup
1. **MongoDB** running on `localhost:27017`
2. **Backend** (`server/`): `USE_MOCK_AI=true` in `server/.env`, running on `http://localhost:5001`
   ```bash
   MONGODB_URI=mongodb://localhost:27017/trace-ai npm --prefix server run dev
   ```
3. **Frontend** (`client/`): running on `http://localhost:5173`
   ```bash
   npm --prefix client run dev
   ```
4. **Tools Required:**
   - Java 17+ & Maven (`brew install maven openjdk`)
   - Node.js 18+ & npm
   - Apache JMeter 5.6.3 (`brew install jmeter`)
   - Google Chrome (for Selenium)
   - Docker (optional, for local Jenkins demo)

---

## 2. How to Run Every Test Suite

### A. Selenium + TestNG (Java POM) — `TC_01` to `TC_06`
```bash
cd testing/selenium-pom
mvn test -Dheadless=true          # Headless Chrome (CI mode)
mvn test -Dheadless=false         # Visible Chrome browser (Demo mode)
```
- **ExtentReport HTML:** `testing/reports/extent/ExtentReport.html`
- **Screenshots:** `testing/screenshots/`
- **Execution Logs:** `testing/logs/selenium-execution.log`

### B. Cypress E2E — `TC_07`
```bash
cd testing/cypress
npm install
unset ELECTRON_RUN_AS_NODE && npx cypress run
```
- **Mochawesome HTML Report:** `testing/reports/cypress/index.html`
- **Screenshots:** `testing/reports/cypress/screenshots/`
- **Video Recording:** `testing/reports/cypress/videos/TC07_dashboard_history.cy.js.mp4`

### C. Apache JMeter Load Tests (Non-GUI) — `TC_08` to `TC_10`
```bash
cd testing/jmeter
rm -rf results ../reports/jmeter-html/tc08 ../reports/jmeter-html/tc09 ../reports/jmeter-html/tc10
mkdir -p results ../reports/jmeter-html

jmeter -n -t TC08_login_load.jmx   -l results/TC08_results.jtl -e -o ../reports/jmeter-html/tc08
jmeter -n -t TC09_history_load.jmx -l results/TC09_results.jtl -e -o ../reports/jmeter-html/tc09
jmeter -n -t TC10_submit_load.jmx  -l results/TC10_results.jtl -e -o ../reports/jmeter-html/tc10
```
- **HTML Dashboards:**
  - `testing/reports/jmeter-html/tc08/index.html`
  - `testing/reports/jmeter-html/tc09/index.html`
  - `testing/reports/jmeter-html/tc10/index.html`

### D. Jenkins CI/CD Pipeline (Local Demo)
```bash
cd testing
docker compose -f docker-compose.jenkins.yml up -d
# Open http://localhost:8080, unlock Jenkins, install HTML Publisher plugin,
# and create a Pipeline job pointing to testing/Jenkinsfile.
```

---

## 3. Opening Reports on macOS
```bash
open testing/reports/extent/ExtentReport.html
open testing/reports/cypress/index.html
open testing/reports/jmeter-html/tc08/index.html
open testing/reports/jmeter-html/tc09/index.html
open testing/reports/jmeter-html/tc10/index.html
```

---

## 4. 1-Page Viva Cheat Sheet

### Page Object Model (POM)
- **What it is:** A design pattern where each web page has a dedicated Java class (`LoginPage`, `DashboardPage`, `SubmitCodePage`, etc.) encapsulating its locators and user actions, separate from test assertions (`TC01_LoginTest`–`TC06_LogoutProtectedRouteTest`).
- **Why we use it:** Eliminates locator duplication; if a UI selector changes, we update only one Page class instead of every test.
- **Our Implementation:** `BasePage` provides shared waits & JS-safe clicks; `BaseTest` manages `ChromeDriver` lifecycle and `ApiHelper` test-user seeding; `WaitUtil` uses `WebDriverWait` (`ExpectedConditions`) instead of brittle `Thread.sleep`.

### ExtentReports 5 & Log4j2
- **ExtentReports:** Generates an interactive dark-themed HTML report (`ExtentReport.html`) via a TestNG `ITestListener` (`ExtentTestListener`). Every test logs step-by-step info, attaches key-step screenshots, and automatically captures a screenshot on failure.
- **Log4j2:** Writes structured timestamped logs to both console and `testing/logs/selenium-execution.log` for auditability and debugging.

### Cypress vs. Selenium
- **Selenium** drives external Chrome via WebDriver (great for multi-language/enterprise POM & TestNG DataProviders).
- **Cypress** runs inside the browser event loop, giving native `cy.intercept()` network stubbing/waiting, automatic retryability, and built-in MP4 video recording (`TC_07`).

### JMeter Load Testing Metrics
- **Threads / Ramp-up / Loop:** Number of virtual concurrent users, time to start all threads, and iterations per thread.
- **JSON Extractor (`$.data.token`):** Extracts the JWT from `POST /api/auth/login` and injects it into `Authorization: Bearer ${authToken}` for `TC_09` and `TC_10`.
- **Key Metrics:**
  - **Avg (Mean) Response Time:** Average latency across all samples.
  - **p90 / p95 / p99:** 90th/95th/99th percentile latency (tail latency).
  - **Throughput:** Requests per second handled by Express + MongoDB.
  - **Error %:** Percentage of failed assertions (e.g., non-200 HTTP codes such as `429 Too Many Requests` from `aiReviewLimiter`).

### Jenkins Declarative Pipeline
- **Stages:** `Checkout` → `Install Dependencies` → `Verify App & Database` → `Selenium POM Tests` → `Cypress E2E Tests` → `JMeter Load Tests` → `Publish Reports`.
- **`post { always }`:** Archives screenshots, Log4j2 logs, `.jtl` files, and HTML reports even if a test stage marks the build `UNSTABLE` due to a known defect (`DEF-001`).
