## Lab 09.1 – Memoization Demo (perf-app)

- **Student**: _[толтырыңыз]_
- **ID**: _[толтырыңыз]_
- **Date**: _2026‑03‑13_

This app demonstrates three React performance techniques from **Chapter 10 – High‑Performance State Updates**:

- **`React.memo` (components)** – `UserCard` and `UserCardWithCompare` in `components/UserCard.tsx` only re-render when their `user` props change.
- **`useMemo` (values)** – `AnalyticsChart` in `components/AnalyticsChart.tsx` memoizes an expensive `calculateAnalytics` function so it only runs when `items` changes.
- **`useCallback` (functions)** – `ParentComponent` and `Button` in `components/ButtonDemo.tsx` use `useCallback` to keep callback references stable, so memoized buttons don’t re-render unnecessarily.

Open the browser console, click the dashboard and buttons, and watch which components log re-renders to understand when memoization helps.
