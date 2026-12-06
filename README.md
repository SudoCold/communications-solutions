# Communications Solutions — Signal Notes

[**Open the live study website →**](https://signal-notes-chapter-one.vercel.app)

A personal study companion for **Principles of Electronic Communication Systems**, Louis E. Frenzel Jr., fourth edition (2016).

- [Chapter 1 — Introduction to Electronic Communication](https://signal-notes-chapter-one.vercel.app/?chapter=1): 65 questions and 3 worked problems.
- [Chapter 2 — Electronic Fundamentals for Communications](https://signal-notes-chapter-one.vercel.app/?chapter=2): 16 questions and 25 worked problems.
- Separate chapter pages, bookmarks, review progress, and source references.
- Every question and problem appears immediately, without pagination or a “show more” button.
- Worked steps for Chapter 1 Question 27 and a diagram for Chapter 1 Question 2.
- Answers hidden on every visit and revealed individually by button.
- Search prompts, filter by topic, bookmark items, and mark items reviewed.
- Progress stored on the current device; no account or backend required.
- Responsive layout, keyboard controls, reduced-motion support, and accessibility checks.

## Source and scope

Chapter 1 prompts correspond to Questions 1–65, printed pages 28–29, and Problems 1–3, printed page 29 (PDF pages 43–44 of the supplied file). Chapter 2 prompts correspond to Questions 1–16, printed page 90, and Problems 1–25, printed pages 90–91 (PDF pages 105–106).

Answers are independently written study explanations, **not an official publisher answer key**. Textbook-specific terminology and frequency conventions are identified in the explanations. Chapter 1 wavelength calculations use free-space propagation with c ≈ 3.00 × 10⁸ m/s. Chapter 2 states circuit, loading, high-Q, and waveform assumptions where applicable. The dBm problem distinguishes output power level from amplifier gain, and the Fourier answers clarify the role of the fundamental and dc terms.

Online activities, lectures, critical-thinking exercises, Chapters 3 onward, and the source PDF are excluded from the published project.

## Development

Requires Node.js 22.12+ (tested with Node.js 24).

```sh
npm ci
npm run dev
```

```sh
npm run build
npm run preview
```

For browser and accessibility checks, start the dev server and run `npm test`. Install the Playwright Chromium browser with `npx playwright install chromium`, or set `CHROME_PATH` to an existing Chrome executable. Set `SITE_URL` to test a deployed site instead. The checks exercise all question loading, keyboard reveal, bookmarks, reviewed progress, filtering, deep links, solutions, dialogs, storage fallback, and responsive WCAG audits.

Vercel detects the Vite project, builds with `npm run build`, and publishes `dist`. `vercel.json` includes basic response security headers. No environment variables are needed.

## Implementation

React and Vite, plain CSS, Lucide SVG icons. Chapter 1 content lives in `src/data.js`, Chapter 2 in `src/chapter2.js`, and chapter metadata in `src/chapters.js`. Chapter links use `?chapter=1` and `?chapter=2`; the original root URL still opens Chapter 1. Hash links such as `?chapter=2#p-23` open the correct collection without revealing the answer.

Bookmarks and reviewed items use separate `signal-notes-ch1-v1` and `signal-notes-ch2-v1` localStorage keys. Existing Chapter 1 progress is preserved. Reveal states are never persisted; switching chapters or reloading hides all answers. If storage is unavailable, study controls still work for the current visit.

The interface follows Modern Web Guidance disclosure and accessibility guidance and UI/UX Pro Max recommendations for reading hierarchy, responsive layout, focus states, and calm study interfaces.
