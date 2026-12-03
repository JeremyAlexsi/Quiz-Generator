# 99 Group Employee Quiz Builder

A minimal-dependency, production-ready web application for **99 Group (Rumah123 & 99.co)** Learning & Development teams and partner property agents to generate, take, score, and export scenario-based real estate and PropTech training quizzes.

---

## 1. Project Overview & Architecture

The application keeps dependencies intentionally lean (`react`, `react-dom`, `vite`, and `@vitejs/plugin-react`) and avoids heavyweight UI frameworks or client-side AI SDKs by routing generation through a single Vercel Serverless Function.

```text
+-----------------------------------+       POST /api/generate-quiz       +-----------------------------------+
|   React + Vite Frontend (SPA)     | ----------------------------------> | Vercel Serverless Function        |
|   - Topic presets & form controls |                                     | api/generate-quiz.js              |
|   - Interactive quiz & scoring    | <---------------------------------- | - Validates input & env key       |
|   - Plain-text clipboard export   |       Structured Quiz JSON          | - Normalizes & validates schema   |
|   - Offline Sample Quiz mode      |                                     +-----------------------------------+
+-----------------------------------+                                                       |
                                                                                            | HTTPS fetch (native)
                                                                                            v
                                                                          +-----------------------------------+
                                                                          | Google Gemini REST API            |
                                                                          | gemini-2.5-flash:generateContent  |
                                                                          | - responseMimeType:               |
                                                                          |   "application/json"              |
                                                                          | - responseSchema enforced         |
                                                                          | - temperature: 0.4                |
                                                                          +-----------------------------------+
```

### Repository Layout

```text
.
├── api/
│   └── generate-quiz.js   # Vercel Serverless Function calling Gemini 2.5 Flash REST API
├── src/
│   ├── App.jsx            # Quiz builder controls, interactive quiz UI, scoring & export
│   ├── index.css          # 99 Group / Rumah123 inspired responsive corporate styling
│   └── main.jsx           # React entry point
├── index.html             # Vite HTML entry
├── package.json           # Minimal dependencies (react, react-dom, vite, @vitejs/plugin-react)
├── vercel.json            # Routing configuration for /api/* and SPA fallback
├── vite.config.js         # Vite configuration
├── .env.example           # Environment variable template (GEMINI_API_KEY)
└── .gitignore
```

---

## 2. Setup & Local Development

### Prerequisites

- **Node.js** 18+ (for native `fetch` in the serverless function and Vite 6)
- A **Google Gemini API key** from Google AI Studio (optional if you only want to test via **Load Sample Quiz**)

### Installation

```bash
npm install
```

### Environment Variables

Copy `.env.example` to `.env` (or `.env.local`) and add your Gemini API key:

```bash
cp .env.example .env
```

```env
GEMINI_API_KEY=your_api_key_here
```

### Running Locally

- **Full-stack local development (Frontend + `/api/generate-quiz` serverless function):**

  ```bash
  npx vercel dev
  ```

  `vercel dev` runs the Vite frontend and mounts `api/generate-quiz.js` at `/api/generate-quiz` using your local `.env`.

- **Frontend-only / offline demo mode:**

  ```bash
  npm run dev
  ```

  When running `vite` alone without `vercel dev`, `/api/generate-quiz` is not mounted. You can still test the full quiz-taking, scoring, explanation, and plain-text export flow instantly using the **Load Sample Quiz** button (available in both English and Bahasa Indonesia).

### Production Build

```bash
npm run build
```

Deploy directly to Vercel and configure `GEMINI_API_KEY` in **Project Settings -> Environment Variables**.

---

## 3. Exact System & User Prompts

The following prompts are implemented verbatim in [`api/generate-quiz.js`](api/generate-quiz.js).

### System Instruction

```text
You are a Senior Learning & Development Specialist at 99 Group (Rumah123 & 99.co), Southeast Asia's leading property technology company. Generate practical, accurate, scenario-based multiple-choice quiz questions to train employees on real estate, property technology, KPR/mortgages, market trends, and sales/agent skills.
```

### User Prompt Template

```text
Create a ${numQuestions}-question multiple-choice training quiz for 99 Group employees.
Topic: "${topic}"
Difficulty: ${difficulty}
Language: ${language}

Requirements:
- Write all titles, questions, options, and explanations in ${language}.
- Provide exactly ${numQuestions} scenario-based questions grounded in Southeast Asian / Indonesian property industry practices (e.g., Rumah123, 99.co, KPR financing, developer partnerships, agent advisory, and PropTech workflows where relevant).
- Each question must have exactly 4 plausible answer options and 1 clearly correct answer (correctAnswerIndex from 0 to 3).
- Each explanation must clearly explain why the correct option is right and reference property industry best practices.
- Number question id values sequentially starting from 1.
```

---

## 4. Model Selection Rationale

- **Model (`gemini-2.5-flash`):** Quiz generation for an interactive L&D tool needs fast response times (low latency so trainers aren't waiting 15+ seconds) and low per-quiz token cost while preserving strong domain reasoning for Southeast Asian real estate, KPR/DSR calculations, and PropTech workflows. `gemini-2.5-flash` hits that balance cleanly without needing a heavier reasoning tier.
- **Structured Output (`responseMimeType: "application/json"` + `responseSchema`):** Enforcing JSON MIME output alongside an explicit `responseSchema` ensures the model returns the exact top-level shape (`quizTitle`, `topic`, `difficulty`, `questions`) with typed fields (`id`, `question`, `options`, `correctAnswerIndex`, `explanation`).
- **Temperature (`0.4`):** Keeps generated scenarios varied across topics while maintaining factual discipline on mortgage rules, legal certificates (SHM/HGB), and industry terminology.
- **Native `fetch` over an SDK:** Calling the REST endpoint directly inside `api/generate-quiz.js` eliminates external SDK dependencies, keeping cold starts fast and `package.json` minimal.

---

## 5. Challenges Faced & Future Improvements

### Challenges Addressed

1. **Unreliable JSON Formatting in Free-Form LLM Outputs:** Without structured output enforcement, LLMs occasionally wrap JSON in markdown code fences (` ```json `) or drift on key names (`answer` vs `correctAnswerIndex`). Pairing `responseMimeType: "application/json"` with `responseSchema` and a post-parse `validateAndNormalizeQuiz` step in `api/generate-quiz.js` guarantees a predictable contract for the frontend.
2. **Local Vite vs. Vercel Serverless Routing:** `npm run dev` serves only static/Vite assets and returns a 404 on `/api/generate-quiz`, whereas Vercel's production router serves `/api/*` as serverless functions. To prevent silent failures or confusing JSON parse errors in local Vite runs, `src/App.jsx` checks `Content-Type` before parsing JSON, surfaces actionable guidance (`vercel dev` vs. **Load Sample Quiz**), and `vercel.json` explicitly preserves `/api/(.*)` before the SPA `index.html` fallback.
3. **Graceful Degradation Without Credentials:** Evaluators or trainers testing locally without a `GEMINI_API_KEY` should never hit an unhandled crash. `api/generate-quiz.js` returns an explicit HTTP `503` message when the key is missing, and the frontend ships built-in 5-question English and Bahasa Indonesia sample quizzes.

### Future Improvements

- **RAG Over Internal 99 Group Playbooks:** Index Rumah123 / 99.co sales playbooks, KPR bank partner matrices, and listing compliance guidelines so generated quizzes reflect internal SOPs rather than general industry knowledge alone.
- **LMS Export & Score Leaderboards:** Add CSV/Google Forms export alongside plain-text copy, plus optional Supabase or Vercel KV persistence for team completion tracking and leaderboards.
- **Question-Level Regeneration:** Allow L&D trainers to regenerate or edit individual questions before exporting an assessment.
