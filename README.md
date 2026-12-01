# Signal Notes — Chapter 1

[**Open the live study website →**](https://signal-notes-chapter-one.vercel.app)

A personal study companion for **Principles of Electronic Communication Systems**, Louis E. Frenzel Jr., fourth edition (2016).

- All 65 end-of-chapter questions, with original concise answers.
- All 3 end-of-chapter problems, with worked solutions.
- Worked steps for Question 27, which contains a wavelength calculation.
- Diagram for Question 2, revealed with the answer.
- Answers hidden on every visit and revealed individually by button.
- Search prompts, filter by topic, bookmark items, and mark items reviewed.
- Progress stored on the current device; no account or backend required.
- Responsive layout, keyboard controls, reduced-motion support, and accessibility checks.

## Source and scope

Prompts correspond to Questions 1–65, printed pages 28–29, and Problems 1–3, printed page 29 (PDF pages 43–44 of the supplied file). Answers are independently written study explanations, **not an official publisher answer key**. Textbook-specific terminology and frequency conventions are identified in the explanations. Numerical answers use free-space propagation with c ≈ 3.00 × 10⁸ m/s.

The preceding certification activity, lectures, critical-thinking exercises, other chapters, and source PDF are excluded from the published project.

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

React and Vite, plain CSS, Lucide SVG icons. Content lives in `src/data.js`. Hash links such as `#q-27` and `#p-1` open the correct collection without revealing the answer. Bookmarks and reviewed items use the versioned `signal-notes-ch1-v1` localStorage key; reveal states are never persisted. If storage is unavailable, study controls still work for the current visit.

The interface follows Modern Web Guidance disclosure and accessibility guidance and UI/UX Pro Max recommendations for reading hierarchy, responsive layout, focus states, and calm study interfaces.
