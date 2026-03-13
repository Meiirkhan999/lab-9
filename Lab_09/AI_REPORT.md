## AI_REPORT – Lab 09 (Performance Optimization)

- **Tool used**: Cursor AI (GPT)
- **Date**: 2026‑03‑13
- **Student**: _[толтырыңыз]_
- **ID**: _[толтырыңыз]_

### Prompts / requests I gave to AI
- “Lab 09: Performance Optimization … build React TS project with memo/useMemo/useCallback and virtualization with react-window.”
- “Continue / finish the assignment structure with Lab_09/task1 and Lab_09/task2.”
- “Make it so I can just run `npm run dev` from the root.”

### What AI generated / changed
- **Lab 9.1 (`Lab_09/task1/perf-app`)**:
  - `components/Dashboard.tsx` with frequent state updates and console logs.
  - `React.memo` demo: `components/UserCard.tsx` (+ custom compare).
  - `useMemo` demo: `components/AnalyticsChart.tsx` with expensive calculation.
  - `useCallback` demo: `components/ButtonDemo.tsx` with memoized `Button`.
  - Added optimized vs unoptimized toggle (extra components):
    - `components/UserCardUnoptimized.tsx`
    - `components/AnalyticsChartUnoptimized.tsx`
- **Lab 9.2 (`Lab_09/task2/virt-app`)**:
  - Installed `react-window`.
  - `utils/generateItems.ts` generates 10,000 typed items.
  - `components/VirtualList.tsx` (virtualized list + filter input).
  - `components/RegularList.tsx` (non-virtualized list + filter).
- **Root runner**:
  - Root `package.json` script that runs both apps with one `npm run dev`.

### How I verified correctness
- Ran `npm run build` in both apps to ensure **TypeScript compiles** and Vite builds successfully.
- Ran dev servers and opened the apps in browser (localhost ports shown in terminal output).
- Checked that:
  - In Lab 9.1, toggling **Optimized mode** changes re-render behavior and analytics computation frequency (console logs + `console.time`).
  - In Lab 9.2, virtualized list scrolls smoothly and filter works; regular list renders many DOM nodes and is heavier.

### What I learned
- `React.memo` helps only when props are stable; it prevents wasted re-renders for pure child components.
- `useMemo` is useful for expensive computations and should include correct dependencies.
- `useCallback` matters when passing callbacks to memoized children to keep function references stable.
- Virtualization renders only visible rows, reducing DOM nodes and improving scroll/render performance for 10,000+ items.

