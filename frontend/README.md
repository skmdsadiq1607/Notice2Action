# Notice2Action — Frontend

A clean, high-contrast, fintech/legal-tech interface for transforming dense, confusing notices (IRS letters, lease defaults, insurance denials) into plain-language summaries, extracted deadlines, eligibility conditions, and interactive action checklists.

---

## 🚀 How to Run

```bash
cd frontend
npm install
npm run dev
```

The frontend will start at `http://localhost:3000`.

---

## 🎯 Demo Walkthrough (What to Click in Front of Judges)

> **Judge Presentation Flow (Under 60 Seconds):**
> 1. Open `http://localhost:3000` on the projector.
> 2. Point out the clear value proposition: turning bureaucratic notices into immediate structured action.
> 3. Click **"IRS Tax Discrepancy (Notice CP2000)"** under **Instant Demo Samples** — this instantly renders the complete 4-part breakdown with zero network latency.
> 4. Walk through the results in order:
>    - **Plain-Language Summary**: Explains the $14,500 mismatch in 8th-grade English.
>    - **Extracted Deadlines**: Highlights the October 15 cutoff for avoiding tax court deficiency.
>    - **Eligibility & Legal Rights**: Shows penalty abatement and installment plan rights.
>    - **Interactive Action Checklist**: Check off Step 1 & Step 2 to demonstrate live progress tracking (40% done).
> 5. Click **"Analyze another notice"** to return to the input screen, then click the **"3-Day Notice to Cure or Quit"** sample to show how it handles urgent housing/eviction notices.
> 6. Paste custom text or upload a `.txt`/`.pdf` document and click **"Analyze Notice"** to demonstrate live end-to-end processing.

---

## 📐 Architecture & Design System

- **Design Tokens**: Standardized in `src/styles/index.css` (Navy brand accent `#1e3a8a`, slate neutral palette, unified 10px corner radius, card shadow system, clear typography hierarchy).
- **Component Styling**: Clean, modular CSS in `src/styles/components.css` referencing shared custom properties.
- **Zero-Network Resilience**: `src/api/analyzeApi.js` seamlessly serves mock data if the backend is offline, ensuring the demo never fails on unstable Wi-Fi.
- **Contract Parity**: Prop shapes mirror the backend JSON API schema: `{ summary, deadlines: [{date, description}], eligibility: [], checklist: [] }`.
