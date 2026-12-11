# Locator & Selector Notes — Trace.ai

All locators below were verified directly against `client/src/` source files. No `data-testid` attributes exist in the application, so locators rely on `id`, `name`, semantic class names, and button text.

## 1. LocalStorage & Auth State (`client/src/context/AuthContext.jsx`, `client/src/services/api.js`)
- **JWT Token Key:** `token` (`localStorage.getItem('token')`)
- **User Object Key:** `user` (`localStorage.getItem('user')`, JSON with `{ id, username, email, stats }`)
- **Protected Routes (`client/src/App.jsx`, `ProtectedRoute.jsx`):** `/dashboard`, `/submit`, `/submission/:id`, `/profile` redirect unauthenticated users to `/login`.

## 2. LoginPage (`client/src/pages/Login.jsx`)
| Element | Primary Locator | Risk / Notes |
|---|---|---|
| Email input | `By.id("email")` / `#email` | Stable (`id="email"`, `name="email"`, `type="email"`, `required`) |
| Password input | `By.id("password")` / `#password` | Stable (`id="password"`, `name="password"`, `minLength={6}`) |
| Submit button | `By.cssSelector("button.btn-primary[type='submit']")` | Stable |
| Error banner | `By.cssSelector(".error-message")` | Only rendered when `error` state is non-empty |
| Signup link | `By.cssSelector("a[href='/signup']")` | Stable |

## 3. SignupPage (`client/src/pages/Signup.jsx`)
| Element | Primary Locator | Risk / Notes |
|---|---|---|
| Username input | `By.id("username")` / `#username` | Stable (`minLength={3}`) |
| Email input | `By.id("email")` / `#email` | Stable; HTML5 `type="email"` triggers native browser validation before React `onSubmit` |
| Password input | `By.id("password")` / `#password` | Stable (`minLength={6}`) |
| Confirm Password | `By.id("confirmPassword")` / `#confirmPassword` | Stable |
| Submit button | `By.cssSelector("button.btn-primary[type='submit']")` | Stable |
| Error banner | `By.cssSelector(".error-message")` | Rendered for mismatch (`Passwords do not match`) or API errors (`User already exists with this email or username`) |

## 4. DashboardPage (`client/src/pages/Dashboard.jsx`)
| Element | Primary Locator | Risk / Notes |
|---|---|---|
| New Code Review button | `By.cssSelector("header.dashboard-header button.btn-new-submission")` | **Risk:** Empty state also renders `.btn-new-submission`. Scoping to `header.dashboard-header` avoids ambiguity. |
| Sign Out button | `By.xpath("//nav//button[normalize-space()='Sign Out']")` | **Risk:** Both `Profile` and `Sign Out` buttons share `class="btn-logout"`. Text-based XPath is required. |
| Profile button | `By.xpath("//nav//button[normalize-space()='Profile']")` | Shares `.btn-logout` class with Sign Out. |
| Submission cards | `By.cssSelector(".submissions-list .submission-card")` | Ordered newest-first (`createdAt: -1`). |
| Card summary | `.card-body p` | Inside `.submission-card` |
| Empty state | `By.cssSelector(".empty-state")` | Shown when `submissions.length === 0` |

## 5. SubmitCodePage (`client/src/pages/SubmitCode.jsx`, `CodeEditor.jsx`, `ReviewResult.jsx`)
| Element | Primary Locator | Risk / Notes |
|---|---|---|
| Language select | `By.cssSelector("select.language-select")` | Options: `javascript`, `typescript`, `python`, `java`, `go`, `cpp` |
| Review Code button | `By.cssSelector("button.btn-trace")` | Disabled when `loading === true`; text changes from `Review Code` to `Tracing...` |
| Clear button | `By.cssSelector("button.btn-reset")` | Resets editor to placeholder |
| Monaco Editor container | `By.cssSelector(".editor-wrapper .monaco-editor")` | **High Risk:** Monaco renders virtualized lines and a hidden `textarea.inputarea`. Direct `sendKeys` can auto-close brackets/parens; setting value via `monaco.editor.getModels()[0].setValue(...)` or clicking + typing carefully is more reliable. |
| Dashboard nav button | `By.xpath("//nav//button[normalize-space()='Dashboard']")` | Shares `.btn-logout` class. |
| Error banner | `By.cssSelector(".error-message")` | Shown for empty/placeholder code (`Please provide code for analysis`) or API errors |
| Review Result root | `By.cssSelector(".result-section .review-result")` | Rendered once `result` state is set |
| Summary text | `By.cssSelector(".summary-card p")` | Overview section |
| Complexity values | `By.cssSelector(".complexity-card .complexity-item .value")` | Time & Space complexity |
| Issues list | `By.cssSelector(".issues-card .issue-item")` | Detected discrepancies |
| Learning Mode button | `By.cssSelector("button.btn-learning-mode")` | Toggles `LearningMode` component (Before vs After / optimized code) |
| Learning Mode panel | `By.cssSelector(".learning-mode-wrapper")` | Contains optimized code comparison |

## 6. SubmissionDetailPage (`client/src/pages/SubmissionDetail.jsx`)
| Element | Primary Locator | Risk / Notes |
|---|---|---|
| Back button | `By.cssSelector("button.back-button")` | Returns to `/dashboard` |
| Original source code | `By.cssSelector(".original-code-section pre.code-block code")` | Displays `submission.originalCode` |
| Review Result | `By.cssSelector(".submission-main .review-result")` | Rendered when `status === 'completed'` |
| AI Chat input | `By.cssSelector("input.chat-input")` | Follow-up consultant chat |
| AI Chat send | `By.cssSelector("button.btn-send")` | Disabled when empty or typing |
