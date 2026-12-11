# Requirements Traceability Matrix (RTM) — Trace.ai

| Req ID | Requirement Description | Linked Test Cases | Tool(s) | Execution Status | Notes / Linked Defects |
|---|---|---|---|---|---|
| R1 | User login with valid credentials succeeds and invalid credentials show proper error message | TC_01, TC_08 | Selenium, JMeter | **Partial Fail** | Valid login passes (`TC_01` dataset 1); invalid password fails due to **DEF-001** (401 interceptor reloads `/login`). Load test `TC_08` had 0% errors but avg 1090.10 ms (**DEF-002**). |
| R2 | User signup validates email format, rejects duplicate accounts, and logs in new users | TC_02 | Selenium | **Pass** | Verified HTML5 email validation, duplicate email error banner, and successful unique signup. |
| R3 | Authenticated user can submit code and receive structured AI review | TC_03, TC_07, TC_10 | Selenium, Cypress, JMeter | **Pass** | Summary, issues, complexity, and Learning Mode verified in Selenium (`TC_03`), Cypress (`TC_07`), and JMeter (`TC_10`, 8.87 ms avg). |
| R4 | User can view paginated submission history and open submission detail | TC_04, TC_09 | Selenium, JMeter | **Pass** | History cards and detail view verified (`TC_04`); 100 concurrent history requests averaged 3.82 ms (`TC_09`). |
| R5 | UI prevents duplicate submissions on rapid double-click | TC_05 | Selenium | **Pass** | `btn-trace` disabled during request and `countAfter == countBefore + 1`. |
| R6 | Dashboard history reflects new submission via in-app navigation without manual reload | TC_07 | Cypress | **Pass** | Verified with `cy.intercept` + in-app navbar navigation (`TC07_dashboard_history.cy.js`). |
| R7 | Logout clears JWT token and protected routes redirect unauthenticated users to login | TC_06 | Selenium | **Pass** | `token` cleared from `localStorage`; `/dashboard` and `/submit` redirect to `/login`. |
| R8 | Backend APIs handle concurrent load within latency and error thresholds | TC_08, TC_09, TC_10 | JMeter | **Partial Fail** | `TC_09` (42.00 ms avg, 0% err) and `TC_10` (55.13 ms avg, 0% err) passed; `TC_08` averaged 1090.10 ms > 1000 ms SLA (**DEF-002**). |
