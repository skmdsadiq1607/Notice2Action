# Notice2Action

**Notice2Action** is an 8-hour MVP that transforms dense, intimidating notices (legal, tax, insurance, government, housing, school) into plain-language summaries, extracted deadlines, eligibility conditions, and an interactive action checklist in seconds.

---

## 🚀 Key Features Built

1. **Flexible Input Processing**:
   - **Paste Text**: Paste raw notice content directly into the web interface.
   - **File Upload**: Upload `.txt` files or text-based `.pdf` files parsed in memory via `multer` and `pdf-parse`.
   - **Input Validation**: Client and server-side checks reject empty, too short (< 20 characters), or gibberish input before hitting the LLM.

2. **Single-Call Structured LLM Analysis**:
   - Uses Anthropic API (`@anthropic-ai/sdk`) with `claude-sonnet-4-6`.
   - Strict JSON-only prompt structure returning:
     - **Plain-Language Summary** (3–5 sentences, 8th-grade readability)
     - **Extracted Deadlines** (dates + specific consequences/triggers)
     - **Eligibility & Rights** (relief options, dispute qualifications, appeal criteria)
     - **Action Checklist** (concrete, ordered steps starting with action verbs)
   - Runtime JSON schema validator guarantees data integrity; parse failures gracefully return a 502 error with a helpful user message instead of crashing.

3. **Interactive Results Screen**:
   - Clean card-based visual hierarchy: Summary → Deadlines → Eligibility → Checklist.
   - Interactive checklist with checkable items, progress bar (% complete), copy-to-clipboard markdown export, and reset functionality.

4. **Bulletproof Demo / Judging Mode**:
   - 3 pre-loaded realistic sample notices (IRS CP2000 Tax Audit, Landlord 3-Day Notice to Cure/Quit, Health Plan Prior Authorization Denial).
   - "Try a sample notice" buttons load results with zero network latency, ensuring judging never fails even under unstable Wi-Fi or API hiccups.
   - Live backend `GET /api/samples` endpoint also available.

5. **Security & Rate Limiting**:
   - Server-side IP rate limiter (`express-rate-limit`) on `POST /api/analyze` (5 requests / 15 min per IP) to protect token budgets.
   - No sensitive PII persisted to disk.
   - Centralized error handler prevents stack traces or raw LLM output from leaking to clients.

6. **Resilient Data Layer**:
   - **Zero-DB Mode**: Fully functional without MongoDB or any external database.
   - **Optional MongoDB Persistence**: When `MONGO_URI` is configured, notices are asynchronously saved in the background without blocking responses or failing if Mongo is unreachable.

---

## 🚫 Explicitly Out of Scope (Scope Discipline)

The following items were **intentionally NOT built** as part of the strict 8-hour hackathon scope discipline:
- ❌ **OCR for scanned/image-based PDFs** (restricted to text-based documents; UI and backend clearly flag image-only PDFs).
- ❌ **User Authentication & Accounts** (app is public; no login/signup friction).
- ❌ **Notifications, Reminders & Calendar Sync** (no SMS/email/iCal integrations).
- ❌ **Multi-language Translation** (focuses on English notices).
- ❌ **Custom Model Training or Fine-Tuning** (utilizes zero-shot structured prompts on Claude Sonnet).

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, Lucide React icons, Plain CSS (custom design system, no bulky CSS framework dependencies)
- **Backend**: Node.js, Express 4, `dotenv`, `cors`, `express-rate-limit`, `multer`, `pdf-parse`, `@anthropic-ai/sdk`, `mongoose`
- **LLM**: Anthropic Claude (`claude-sonnet-4-6`) with single-call structured JSON output
- **Database (Optional)**: MongoDB via Mongoose (graceful fallback if disconnected)

---

## 📦 Project Structure

```
notice2action/
├── README.md                       # Project guide and documentation
├── SUMMARY.md                      # Architecture decisions, cuts, known trade-offs
├── .gitignore
├── backend/
│   ├── package.json
│   ├── .env.example                # ANTHROPIC_API_KEY=, MONGO_URI=, PORT=
│   ├── server.js                   # Express server entrypoint
│   ├── config/
│   │   └── db.js                   # Mongoose connection (graceful no-op if absent)
│   ├── middleware/
│   │   ├── rateLimiter.js          # express-rate-limit (5 req / 15 min / IP)
│   │   ├── upload.js               # Multer in-memory storage (.txt/.pdf filter)
│   │   └── errorHandler.js         # Centralized error handler -> JSON error response
│   ├── routes/
│   │   └── analyze.js              # POST /api/analyze, GET /api/samples, GET /api/health
│   ├── controllers/
│   │   └── analyzeController.js    # Validation -> parser -> LLM service -> response
│   ├── services/
│   │   ├── llmService.js           # Anthropic API prompt & JSON validation
│   │   └── fileParserService.js    # Multer buffer -> text extraction (.txt/.pdf)
│   ├── models/
│   │   └── Notice.js               # Mongoose schema (rawText, summary, deadlines, etc.)
│   ├── data/
│   │   └── sampleNotices.js        # Realistic sample notices for demo fallback
│   └── utils/
│       └── jsonSchema.js           # Schema shape definition & validation fn
├── frontend/
│   ├── package.json
│   ├── vite.config.js              # Vite config with backend /api proxy
│   ├── index.html
│   └── src/
│       ├── main.jsx
│       ├── App.jsx                 # State machine: 'input' | 'loading' | 'results' | 'error'
│       ├── api/
│       │   └── analyzeApi.js       # Fetch client with fallback samples
│       ├── components/
│       │   ├── InputScreen.jsx     # Textarea, dropzone, sample chips, submit
│       │   ├── LoadingState.jsx    # Animated spinner & status progression
│       │   ├── ErrorState.jsx      # Friendly error display with sample fallback
│       │   ├── ResultsScreen.jsx   # Orchestrates 4 breakdown sections
│       │   ├── SummaryCard.jsx     # Plain-language summary & copy button
│       │   ├── DeadlinesList.jsx   # Extracted dates & consequences
│       │   ├── EligibilityList.jsx # Extracted rights & conditions
│       │   └── ChecklistPanel.jsx  # Interactive, checkable items & progress bar
│       └── styles/
│           └── index.css           # Modern design system
└── docs/
    └── PRD.md                      # Original Product Requirements Document
```

---

## 🏃 Running the Application Locally

### 1. Backend Setup

```bash
cd backend
npm install

# Copy example environment variables
cp .env.example .env

# Edit .env and set your Anthropic API Key:
# ANTHROPIC_API_KEY=sk-ant-...
# PORT=5000 (optional)
# MONGO_URI=mongodb://... (optional)

# Start backend in development mode
npm run dev
```
Backend runs on `http://localhost:5000`.

### 2. Frontend Setup

In a separate terminal:
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:3000`.

---

## 🧪 Testing the API & Demo

1. Open `http://localhost:3000` in your browser.
2. Click any of the **"Try a realistic sample notice"** cards (IRS Tax Notice, Landlord 3-Day Notice, Health Insurance Denial) for an instant breakdown.
3. Paste any custom notice into the textarea or upload a `.txt` / text-based `.pdf` document and click **"Analyze Notice"**.
4. Check off items in the interactive checklist, monitor progress, and export the checklist.
