# Software Test Plan — Trace.ai

## 1. Objective
Verify the functional correctness, UI/UX behavior, security (authentication & protected routes), duplicate submission prevention, and API load performance of **Trace.ai** (MERN + AI Code Review Platform) using automated UI, API, and performance testing frameworks.

## 2. Scope
### In Scope
- **Authentication & Authorization:** User login (valid & invalid credentials), signup (email format validation, duplicate user rejection, new user creation), JWT storage in `localStorage`, logout token clearing, and protected route redirection (`/dashboard`, `/submit`).
- **Code Submission & AI Review:** Monaco Editor code input, language selection, AI review rendering (Overview, Algorithm Efficiency, Detected Discrepancies, Learning Mode Before/After comparison), and duplicate submission lock on rapid double-click.
- **Dashboard & Submission History:** Real-time dashboard history update after submission without manual reload, opening a submission detail page, and verifying source code + AI review.
- **API Performance & Load Testing:** Concurrent load on `POST /api/auth/login`, `GET /api/review/history`, and `POST /api/review/submit` (with `USE_MOCK_AI=true` and rate-limiter monitoring).

### Out of Scope
- Live third-party Groq LLM quality/hallucination evaluation (bypassed via `USE_MOCK_AI=true` for deterministic testing).
- Production cloud deployment / MongoDB Atlas network testing (tested against local MongoDB).
- Cross-browser matrix beyond Chrome (Selenium) and Electron (Cypress).

## 3. Test Tools & Frameworks
| Layer | Tool / Technology | Purpose |
|---|---|---|
| UI E2E (POM) | Java 17+, Maven, Selenium 4, TestNG, ExtentReports 5, Log4j2 | Functional & regression UI tests (`TC_01` – `TC_06`) |
| Modern E2E | Cypress 13.17.0, cypress-mochawesome-reporter | Network interception & SPA state verification (`TC_07`) |
| Performance / Load | Apache JMeter 5.6.3 (non-GUI + HTML Dashboard) | Concurrent API load & throughput testing (`TC_08` – `TC_10`) |
| CI/CD | Jenkins Declarative Pipeline (`Jenkinsfile`), Docker Compose | Automated pipeline orchestration & artifact archiving |

## 4. Test Environment
- **Frontend:** React 19 + Vite (`http://localhost:5173`)
- **Backend:** Node.js + Express 5 (`http://localhost:5001`), `USE_MOCK_AI=true`
- **Database:** Local MongoDB (`mongodb://localhost:27017/trace-ai`)
- **Test User:** `qa.user@example.com` / `Test@1234` (seeded idempotently via API)
- **OS / Browser:** macOS (`aarch64`), Chrome 158 (headless), Electron 118 (Cypress)

## 5. Test Approach
1. **Page Object Model (POM):** Separation of page locators/actions (`src/main/java/com/traceai/pages/`) from test assertions (`src/test/java/com/traceai/tests/`).
2. **Data-Driven Testing:** TestNG `@DataProvider` for positive and negative login scenarios (`TC_01`).
3. **Network Interception:** Cypress `cy.intercept()` + `cy.wait()` to assert exact HTTP status codes (`200`) and SPA state updates without manual reload (`TC_07`).
4. **Non-GUI Load Execution:** JMeter `.jmx` plans executed via CLI (`-n -t ... -l ... -e -o ...`) with JSON Token Extraction (`$.data.token`) and Response Assertions.
5. **Defect Integrity:** Real application bugs discovered during test runs are never masked by weakening assertions; they are logged in `Defect_Report` and linked to failing tests.

## 6. Entry & Exit Criteria
### Entry Criteria
- MongoDB, backend (`:5001/health`), and frontend (`:5173`) are running and reachable.
- `USE_MOCK_AI=true` enabled in `server/.env`.
- QA test user (`qa.user@example.com`) exists or can be created via `/api/auth/signup`.

### Exit Criteria
- All 10 test cases (`TC_01` – `TC_10`) executed.
- ExtentReports HTML, Cypress Mochawesome HTML + video/screenshots, and 3 JMeter HTML dashboards generated.
- All discovered defects documented with severity, steps to reproduce, and evidence paths.

## 7. Risks & Mitigations
| Risk | Mitigation |
|---|---|
| Monaco Editor uses virtualized DOM / EditContext | Use `monaco.editor.getEditors()[0].executeEdits(...)` in Selenium and focused `execCommand('insertText')` in Cypress (`Locator_Notes.md`). |
| Lack of `data-testid` attributes on UI buttons | Use scoped CSS/XPath selectors (e.g., `//nav//button[normalize-space()='Sign Out']`). |
| AI rate limiter (`100 req / 15 min`) during load tests | Monitor and explicitly report any HTTP `429` responses in JMeter assertions. |

## 8. Deliverables
- `testing/selenium-pom/` — Java Maven Selenium POM project
- `testing/cypress/` — Cypress E2E project
- `testing/jmeter/` — 3 JMeter `.jmx` plans + `.jtl` results
- `testing/reports/` — ExtentReport HTML, Cypress HTML/video, JMeter HTML dashboards
- `testing/screenshots/` & `testing/logs/` — Step/failure screenshots & Log4j2 execution logs
- `testing/docs/` — `Test_Plan.md`, `Test_Cases.(md|xlsx)`, `RTM.(md|xlsx)`, `Defect_Report.(md|xlsx)`, `Locator_Notes.md`
- `testing/Jenkinsfile`, `testing/docker-compose.jenkins.yml`, `testing/README.md`
