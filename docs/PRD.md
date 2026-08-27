# Notice2Action — Product Requirements Document
**Hackathon Build — 8 Hour Scope**

---

## 1. Problem Statement
People receive long, dense official notices (legal, tax, insurance, government, school) and don't know:
- What it actually means
- What deadlines exist
- Whether they're eligible for something
- What action they need to take, and by when

Most people either ignore the notice or pay someone to interpret it. Notice2Action turns any notice into a plain-language summary and an actionable checklist in seconds.

## 2. Target User
Anyone who receives a formal notice and doesn't have time/expertise to parse it: individuals dealing with legal, tax, insurance, immigration, school, or utility notices.

## 3. Goal for This Build
Prove the core value loop end-to-end: **paste/upload → structured breakdown → checklist**. Not a polished product — a working demo that convinces judges the concept works.

## 4. Core Features (In Scope)
1. **Input**: paste raw text, or upload a `.txt`/text-based `.pdf` file
2. **Summary generation**: 3–5 sentence plain-language summary of the notice
3. **Deadline extraction**: list of dates/deadlines found, with what each is for
4. **Eligibility extraction**: list of any eligibility conditions or requirements mentioned
5. **Action checklist**: ordered, checkable list of concrete steps the user must take
6. **Basic history** (stretch, only if time allows): last few analyzed notices saved in Mongo

## 5. Out of Scope (do not build these — say it explicitly to judges)
- OCR for scanned/image-based PDFs
- User authentication / accounts
- Notifications, reminders, calendar sync
- Multi-language translation
- Training/fine-tuning any custom model

## 6. Solution / Approach

Notice2Action is a web app that turns any pasted or uploaded notice into a plain-language summary and an actionable checklist in seconds. The user submits the notice text — either by pasting it or uploading a text-based file (scanned/image PDFs are explicitly out of scope for this build). The backend sends that content to an LLM API with a single structured prompt that enforces a strict JSON-only response, with a graceful fallback error state if parsing ever fails. That JSON is split into four sections: a short summary, extracted deadlines, extracted eligibility conditions, and an ordered, interactive checklist of next steps (checkable items, not a static list). The user never has to manually read and decode dense legal/tax/insurance language — they get a structured, actionable breakdown immediately.

## 7. User Flow (5 Steps)
1. **User Input** — user pastes notice text or uploads a text-based file (scanned/image PDFs out of scope)
2. **Frontend (React)** — clicking "Analyze" triggers a fetch call to the backend
3. **Backend (Node/Express)** — `POST /api/analyze` receives the submitted text
4. **LLM API Call** — backend sends a structured prompt enforcing JSON-only output; on parse failure, returns a graceful error instead of crashing
5. **Results Screen** — parsed JSON renders as Summary → Deadlines → Eligibility → interactive Checklist (checkable items)

## 8. Technical Architecture (MERN)

**Frontend (React + Vite)**
- `InputScreen` — textarea + file input + Analyze button
- `ResultsScreen` — renders summary, deadlines, eligibility, checklist
- Simple fetch call to backend, loading/error states

**Backend (Node + Express)**
- `POST /api/analyze`
  - Input: `{ text: string }` (file is parsed to text before this call, or on the same route via multer + pdf-parse)
  - Calls LLM API with a single structured prompt requesting JSON output:
    ```json
    {
      "summary": "string",
      "deadlines": [{ "date": "string", "description": "string" }],
      "eligibility": ["string"],
      "checklist": ["string"]
    }
    ```
  - Parses and returns JSON to frontend
  - (Optional) Saves record to MongoDB

**Database (MongoDB — optional/stretch)**
- Collection: `notices`
  - `rawText`, `summary`, `deadlines`, `eligibility`, `checklist`, `createdAt`

**LLM Integration**
- OpenAI or Anthropic API, single call per analysis
- Prompt enforces JSON-only output for reliable parsing
- Wrap in try/catch with a fallback error message if parsing fails

## 9. Non-Functional Requirements
- Response time under ~10s per analysis (single LLM call)
- Must handle empty/garbage input gracefully (show error, not a crash)
- Must have at least 2 pre-loaded sample notices for a reliable live demo (don't depend on live typing during judging)
- No user authentication — app is public. Backend applies IP-based rate limiting on `/api/analyze` (e.g. `express-rate-limit`, ~5 requests per 15-minute window per IP) to protect the LLM API key's token budget from abuse. This is server-side only — no client-side counters, since those can be trivially bypassed via incognito mode or clearing storage.

## 10. Success Metric (for the demo)
Judges see: paste a real notice → get a correct-looking summary, correct deadlines, correct checklist, in under 10 seconds, twice, without crashing.

## 11. Risks
- **LLM API rate limits/downtime during demo** → mitigate with cached/sample results as backup
- **PDF parsing fails on scanned documents** → explicitly restrict to text-based PDFs and say so in the UI
- **Running out of time** → cut MongoDB persistence first, cut file upload second (keep paste-only) if behind schedule by hour 5
- **Shared IP abuse limiting** → since the app has no auth, rate limiting is IP-based; acceptable trade-off for an 8-hour build, flagged as a known limitation, not a blocker

## 12. Timeline (8 Hours)
| Time | Milestone |
|---|---|
| Hour 1 | Project skeleton + Mongo connected |
| Hour 2.5 | Working `/api/analyze` route with LLM call |
| Hour 4.5 | Frontend fully wired to backend |
| Hour 5.5 | File upload (txt/pdf) working |
| Hour 6.5 | UI polish + sample data |
| Hour 7.5 | Tested with real notices |
| Hour 8 | Demo-ready, pitch prepared |
