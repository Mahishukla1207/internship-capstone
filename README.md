# ClarifyAI — Production AI Microcopy & Cognitive Accessibility Optimizer

[![Build Status](https://img.shields.io/badge/Build-Passing-10b981?style=for-the-badge&logo=vite)](file:///c:/Users/Mahi%20Shukla/OneDrive/Attachments/Desktop%201/Internship-capstone/package.json)
[![Tests Status](https://img.shields.io/badge/Tests-11%2F11%20Passed-6366f1?style=for-the-badge&logo=vitest)](file:///c:/Users/Mahi%20Shukla/OneDrive/Attachments/Desktop%201/Internship-capstone/src/tests)
[![Accessibility](https://img.shields.io/badge/WCAG-2.1%20AA%20Compliant-059669?style=for-the-badge)](file:///c:/Users/Mahi%20Shukla/OneDrive/Attachments/Desktop%201/Internship-capstone/PERFORMANCE_ACCESSIBILITY_REPORT.md)

---

## 1. Project Brief

**ClarifyAI** is a production-grade, highly accessible web application built for product managers, UX designers, and frontend engineers to optimize UI microcopy, error messages, and onboarding text for cognitive accessibility (WCAG 2.1 AA) and plain-language readability (Flesch-Kincaid Grade 6 target). Complex, cryptic, or jargon-heavy UI copy creates friction and anxiety for users with cognitive disabilities, dyslexia, or non-native English backgrounds. ClarifyAI solves this by analyzing cognitive reading load, enforcing WCAG guidelines, and providing instant structured AI rewrites paired with interactive UI component canvas previews and fallback resilience.

---

## 2. Live Application & Quickstart

- **Production Deployment Target**: Vercel / Netlify / AWS Amplify (Single-command deployment setup via Vite build artifacts).
- **Local Dev Setup (< 5 minutes)**:

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Execute Vitest test suite (Unit & E2E Integration)
npm test

# 4. Build production bundle
npm run build
```

---

## 3. Architecture Overview

ClarifyAI is built using **React 19**, **Vite**, **TypeScript**, and **WCAG-compliant Vanilla CSS variables** for fast load times and maximum accessibility control.

```
src/
├── context/
│   └── AppContext.tsx          # Global application state, theme context, history & toast notifications
├── services/
│   ├── aiService.ts            # Unified AI engine interfacing with Gemini / Claude / OpenAI APIs
│   ├── mockAiEngine.ts         # Resilient offline rule engine for zero-latency fallback
│   └── prompts.ts              # System prompts & strict JSON schema definition
├── utils/
│   ├── readability.ts          # Flesch Reading Ease & Grade Level mathematical algorithms
│   ├── accessibilityAudit.ts   # Heuristic WCAG 2.1 AA cognitive rule auditor
│   └── parser.ts               # Resilient JSON output parser and sanitizer
├── components/
│   ├── Header.tsx              # Brand bar with theme toggle, keyboard skip links, & API modal trigger
│   ├── Editor/                 # Input area with quick-preset loaders and target audience selector
│   ├── Analysis/               # Metrics cards, AI rewrite candidates, & side-by-side diff view
│   ├── Preview/                # Interactive UI component canvas (Toast, Modal, Button, Tooltip, Form)
│   └── Audit/                  # Built-in WCAG 2.1 AA compliance heuristic audit panel
└── tests/                      # Vitest unit & component integration test suite (11/11 passing)
```

---

## 4. AI Integration Deep Dive

### How the LLM Fits
ClarifyAI transforms unstructured text into structured, actionable JSON. The application sends the microcopy along with the target audience persona (e.g., Dyslexia-friendly, Plain English Grade 6, Non-native speakers) to the LLM.

### Structured Output Schema
To prevent loose or unpredictable text generation, the LLM is constrained via strict JSON schema:

```json
{
  "originalAnalysis": {
    "fleschReadingEase": 45.2,
    "gradeLevel": 12.1,
    "wordCount": 24,
    "sentenceCount": 2,
    "syllableCount": 42,
    "readingTimeSeconds": 7,
    "complexWords": ["authentication", "constraint", "mismatch"]
  },
  "suggestions": [
    {
      "id": "suggestion-1",
      "title": "Plain English (Grade 5 Target)",
      "targetAudience": "General Public & Cognitive Accessible",
      "rewrittenText": "Sign in failed. Check your password and try again.",
      "rationale": "Replaced 5-syllable jargon with direct, active instruction.",
      "wcagGuidelines": ["WCAG 3.1.5 Reading Level", "WCAG 3.3.2 Labels or Instructions"],
      "readabilityImpact": {
        "gradeLevelBefore": 12.1,
        "gradeLevelAfter": 4.5,
        "easeScoreAfter": 92.0
      }
    }
  ],
  "wcagScore": 92,
  "cognitiveEffortRating": "Low",
  "keyIssuesFound": ["High reading level", "Passive voice warning"]
}
```

### Resilience & Error Handling (FE-07)
1. **Zero-Config Fallback**: If no API key is provided, ClarifyAI automatically switches to `mockAiEngine.ts`, an offline rule-based heuristic generator.
2. **Graceful Degradation**: If an API key is invalid, rate-limited, or network fails, `aiService.ts` catches the error, triggers an ARIA live notification toast, and seamlessly falls back to the local mock engine without crashing.
3. **Safe Parsing**: `parser.ts` handles markdown code blocks, partial JSON strings, and invalid fields using safe fallbacks.

---

## 5. Testing Evidence (FE-09)

The project includes an automated test suite using **Vitest** and **React Testing Library**:
- `readability.test.ts`: Validates mathematical grade level calculations and syllable counting.
- `aiService.test.ts`: Verifies mock AI generation and automatic recovery from API failures.
- `App.test.tsx`: Tests complete UI dashboard workflows, preset loading, tab switching, and keyboard accessibility.

Command: `npx vitest run`  
**Result**: 3 Test Files Passed | 11 Tests Passed (100% Success).

---

## 6. Known Limitations & Future Improvements

- **Current Limitations**:
  - Offline mock engine uses pattern matching for common microcopy terms; complex multi-paragraph documents require a live LLM API key for full contextual rewrites.
  - Interactive canvas preview currently features 5 core UI components (Toast, Modal, Button, Tooltip, Form).
- **Future Roadmap**:
  - Support for multi-language translation and localization audits (WCAG 3.1.2 Language of Parts).
  - Figma plugin integration for real-time copy auditing in design tools.
