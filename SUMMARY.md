# Notice2Action — Build Summary & Architecture Notes

**Hackathon Scope:** 8-Hour Minimum Viable Product (MVP)  
**Author:** Full-Stack Senior Engineer  
**Status:** Completed & Demo Ready  

---

## 1. Executive Summary

Notice2Action is built to solve a pervasive problem: everyday individuals receive dense, threatening, or convoluted official notices (IRS adjustments, landlord lease warnings, healthcare prior-authorization denials, government citations) and cannot easily understand what it means, what deadlines apply, or what concrete steps they need to take.

This MVP delivers the core end-to-end value loop in under 10 seconds:
**Notice Input (Text / File) ➔ Structured LLM Extraction ➔ Plain-Language Summary + Deadlines + Eligibility + Interactive Checklist**.

---

## 2. What Was Built

### Backend (`/backend`)
- **Express Server (`server.js`)**: Robust REST API supporting JSON and multipart/form-data payloads.
- **Single-Call LLM Service (`services/llmService.js`)**: Integrated with Anthropic Claude (`claude-sonnet-4-6`) using explicit JSON-only schema formatting instructions.
- **JSON Validator (`utils/jsonSchema.js`)**: Enforces required fields (`summary`, `deadlines`, `eligibility`, `checklist`) and data types before sending responses to the client.
- **In-Memory File Parser (`services/fileParserService.js`)**: Extracts clean text from uploaded `.txt` and text-based `.pdf` files without saving temporary files to disk.
- **Rate Limiting (`middleware/rateLimiter.js`)**: Server-side IP rate limiting (5 requests per 15 minutes) using `express-rate-limit` to protect token consumption.
- **Optional Database (`config/db.js` & `models/Notice.js`)**: Non-blocking background persistence to MongoDB when `MONGO_URI` is provided; zero-dependency fallback when absent.
- **Sample Data (`data/sampleNotices.js`)**: 3 realistic domain-specific notices (Tax, Housing, Healthcare) with pre-computed analysis for instant fallback.
- **Centralized Error Handling (`middleware/errorHandler.js`)**: Prevents raw stack traces or API keys from ever leaking to clients.

### Frontend (`/frontend`)
- **React 18 + Vite (`App.jsx`)**: Clean state machine managing `input` | `loading` | `results` | `error` states.
- **Input Screen (`components/InputScreen.jsx`)**: Tabbed interface for pasting text or dragging & dropping files, validation feedback, and 1-click sample notice chips.
- **Loading State (`components/LoadingState.jsx`)**: Animated spinner and progressive status cues for responsive UX.
- **Results Screen (`components/ResultsScreen.jsx`)**: Renders breakdown in exact required order:
  1. `SummaryCard.jsx`: Plain-language summary with clipboard copy.
  2. `DeadlinesList.jsx`: Color-coded deadline badges with associated actions.
  3. `EligibilityList.jsx`: Extracted rights, relief conditions, and requirements.
  4. `ChecklistPanel.jsx`: Interactive checkboxes with progress percentage, reset, and markdown export.
- **Error State (`components/ErrorState.jsx`)**: Clear error explanation with 1-click fallback to sample notices.
- **Design System (`styles/index.css`)**: Modern, accessible typography, subtle shadows, and clean color tokens without heavy framework dependencies.

---

## 3. Engineering Decisions & Sane Defaults

| Area | Decision | Rationale |
|---|---|---|
| **LLM Model** | `claude-sonnet-4-6` | High reasoning accuracy for complex legal/tax prose with low latency (<5s). |
| **Output Format** | Pure JSON (no markdown wrappers) | Minimizes token overhead and avoids fragile regex parsing; validated via schema parser. |
| **Upload Processing** | Memory storage via `multer` + `pdf-parse` | Avoids local disk I/O, temporary file leaks, and cross-platform file path complications. |
| **Input Validation** | 20-character minimum + gibberish checks | Prevents wasteful LLM API calls on empty spaces, accidental clicks, or non-notice garbage. |
| **Checklist State** | React component local state | Users work through checklists during their session; avoids unnecessary backend state sync. |
| **Demo Reliability** | Pre-loaded sample notices | Judges can test the application with zero network latency and no risk of API downtime. |

---

## 4. Scope Discipline & Cuts Made

To guarantee a reliable, production-quality demo within the 8-hour timeframe, scope was disciplined strictly in the requested priority order:

1. **MongoDB Persistence (Stretch)**: Built as an optional, fire-and-forget background service. The application starts and runs 100% reliably in zero-database mode without MongoDB running.
2. **File Upload**: Implemented for `.txt` and text-based `.pdf` files.
3. **Explicit Cuts (Intentionally NOT Built)**:
   - **No OCR for scanned/image PDFs**: Handled gracefully with explicit user error messaging recommending text documents or paste.
   - **No User Auth**: Public, friction-free demo with server-side IP rate limiting.
   - **No Push Notifications / Calendar Sync**: Keeps privacy high and operational footprint zero.
   - **No Translation / Custom Fine-Tuning**: Out of scope for MVP.

---

## 5. Known Limitations & Trade-Offs

- **IP-Based Rate Limiting**: Behind shared corporate NATs or certain VPNs, multiple users could share a single IP limit. For an 8-hour MVP without user accounts, this is a deliberate and accepted security trade-off.
- **Scanned Document PDFs**: PDFs containing only rasterized scanned images require OCR (Tesseract / Cloud Vision), which is intentionally out of scope. If uploaded, the parser rejects them with a clear message explaining why.
- **Checklist Persistence**: Checklist checkmarks are stored in React component state. Refreshing the browser resets the checklist to its initial unchecked state.

---

## 6. Verification & Demo Walkthrough

### Test Case 1: Instant Demo Sample
1. Click **"IRS Notice CP2000"** on the home screen.
2. Verify instant rendering of Summary, 3 Deadlines (Oct 15, Nov 1, 30 days), 3 Eligibility items, and 5 Action Steps.
3. Check off step 1 & 2 ➔ Observe progress bar updates to 40%. Click **Export** to copy formatted checklist.

### Test Case 2: Validation on Bad Input
1. Return to Input Screen.
2. Type `test` (4 characters) and click **Analyze Notice**.
3. Verify client-side rejection: `"Notice text is too short (minimum 20 characters)"`.

### Test Case 3: Live Document Upload / API Analysis
1. Upload a text file (`.txt`) containing notice details.
2. Click **Analyze Notice**.
3. Observe loading spinner and progressive analysis states.
4. Verify backend returns structured response under 10 seconds.
