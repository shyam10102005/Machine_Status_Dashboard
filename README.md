# Enterprise-Grade Machine Status Dashboard

A modern, highly performant React dashboard designed specifically for industrial manufacturing environments. Built following strict Product Requirements for a digital twin module, it cleanly visualizes 120 specialized machines mapped across multiple factory bays and cells prioritizing cognitive load reduction logic and alert fatigue mitigation.

## Features
- **Strict 3-Tier Hierarchy:** Visualizes exactly 3 Bays, 10 Cells per Bay, and 4 Machines per Cell using a smooth accordion interface.
- **Exclusive Accordion Toggling:** Opening one Bay instantly closes the others to prevent interface sprawling ("alert fatigue").
- **Performant Data Engine:** Employs the `useMemo` React Hook to generate 120-Node mock factory data once prior to initial paint, bypassing the standard `useEffect` double-rendering penalty.
- **Micro-interactions:** Start/Stop machines with individual toggling functionality that retains individual states via a custom overrides state machine.
- **Distance Accessibility:** Massive aesthetic fonts (`text-3xl`, `text-2xl`) and oversized responsive Grid layouts (`max-w-[120rem]`) ensure that factory-floor operators can accurately read statuses on tablets or overhead displays from a distance.
- **Bento Grid Patterns:** Compact nested matrices ensure smooth peripheral scanning.
- **WAI-ARIA Accessibility:** Full screen-reader tags natively mapped (`aria-expanded`, `aria-controls`), alongside rigorous `<button>` keyboard-focus outlines for strict compliance.

## Technologies
- **React (Vite Base)**
- **Tailwind CSS v4 (Light Industrial Theme)**

## Setup & Running Locally
Clone the repository, install dependencies, and run the Vite environment:

```bash
npm install
npm run dev
```

Navigate to `http://localhost:5173/` in your browser.
