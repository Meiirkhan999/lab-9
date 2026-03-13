## Lab 09.2 – Virtualization Demo (virt-app)

- **Student**: _[толтырыңыз]_
- **ID**: _[толтырыңыз]_
- **Date**: _2026‑03‑13_

This app demonstrates **virtualization for large lists** using `react-window`:

- **Data generation** – `utils/generateItems.ts` creates 10,000 mock `Item` objects with categories for filtering.
- **Virtualized list** – `components/VirtualList.tsx` uses `List` from `react-window` to render only visible rows plus a small window, with a text input to filter by title or category.
- **Regular list** – `components/RegularList.tsx` renders a non-virtualized list for comparison (many DOM nodes, slower rendering and scrolling).

Use Chrome DevTools Performance and React DevTools Profiler to compare render time, DOM node count, and scroll smoothness between the two list implementations.
