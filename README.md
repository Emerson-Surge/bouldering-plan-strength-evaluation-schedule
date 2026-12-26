# bouldering-plan-strength-evaluation-schedule

A 52-week bouldering training planner: a single self-contained HTML page.

- **Plan:** blocks of capacity, strength, power and performance, with day-by-day sessions, rest times and supersets.
- **Strength evaluation:** benchmark tests every 8 weeks (max hang, weighted pull-up, board flash grade).
- **Adaptive schedule:** missed days slide forward, days marked done keep their date, and the start date locks once training is logged.
- **Logging:** per-set boxes, run distance, minutes, RPE and notes, saved in the browser's `localStorage` (key `byp`).
- **Safety rules:** hangs only on fresh days, never to failure, no hangboard on deload weeks, and every climbing session ends with a clear stop line.

No personal training data is stored in this repository. Your log stays in your own browser.

## Use

Open `index.html` in a browser.

## Test

Needs Node and Playwright:

```bash
node tests/stop-line.js
```

It prints the week 2, 4 and 8 day cards and shows which climbing days end with the stop line.
