# Content Monitoring Workbench Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a lightweight Next.js prototype for a single-team content monitoring workbench with category navigation, content browsing, AI report viewing, and monitoring settings powered by realistic mock data.

**Architecture:** Use a single Next.js App Router page with local mock data and focused presentational components. Keep state client-side for category selection, tabs, date switching, platform filtering, and report view toggles so the prototype feels interactive without any backend dependencies.

**Tech Stack:** Next.js, React, TypeScript, CSS Modules, local mock data

---

## File Structure

- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.ts`
- Create: `next-env.d.ts`
- Create: `.gitignore`
- Create: `app/layout.tsx`
- Create: `app/page.tsx`
- Create: `app/globals.css`
- Create: `app/page.module.css`
- Create: `data/workbench.ts`
- Create: `types/workbench.ts`
- Create: `components/workbench/workbench.tsx`
- Create: `components/workbench/workbench.module.css`
- Create: `components/workbench/mock-data-utils.ts`

## Task 1: Scaffold the Next.js prototype shell

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.ts`
- Create: `next-env.d.ts`
- Create: `.gitignore`
- Create: `app/layout.tsx`
- Create: `app/page.tsx`
- Create: `app/globals.css`

- [ ] **Step 1: Write the initial project manifest and TypeScript config**

```json
{
  "name": "content-monitoring-workbench",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "15.3.0",
    "react": "19.0.0",
    "react-dom": "19.0.0"
  },
  "devDependencies": {
    "@types/node": "22.14.1",
    "@types/react": "19.1.2",
    "@types/react-dom": "19.1.2",
    "typescript": "5.8.3"
  }
}
```

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }]
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 2: Add the remaining framework bootstrap files**

```ts
const nextConfig = {};

export default nextConfig;
```

```ts
/// <reference types="next" />
/// <reference types="next/image-types/global" />
```

```gitignore
.next
node_modules
```

- [ ] **Step 3: Add the app shell files**

```tsx
import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Content Monitoring Workbench",
  description: "Prototype dashboard for category-based content monitoring and AI topic analysis."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
```

```tsx
export default function Page() {
  return <main>Prototype loading...</main>;
}
```

```css
:root {
  color-scheme: light;
  --bg: #f4f1ea;
  --panel: rgba(255, 255, 255, 0.88);
  --panel-strong: #ffffff;
  --text: #13231a;
  --muted: #6f7f72;
  --line: rgba(19, 35, 26, 0.1);
  --brand: #1c7c54;
  --brand-soft: rgba(28, 124, 84, 0.12);
  --accent: #e88b2d;
  --danger: #d05f4e;
  --shadow: 0 24px 80px rgba(43, 56, 47, 0.08);
}

* {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  min-height: 100%;
  font-family: "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  background:
    radial-gradient(circle at top left, rgba(232, 139, 45, 0.12), transparent 28%),
    radial-gradient(circle at top right, rgba(28, 124, 84, 0.14), transparent 30%),
    var(--bg);
  color: var(--text);
}
```

- [ ] **Step 4: Install dependencies**

Run: `npm install`
Expected: install completes and creates `package-lock.json`

- [ ] **Step 5: Run the app shell**

Run: `npm run build`
Expected: Next.js build succeeds with the placeholder page

- [ ] **Step 6: Commit**

```bash
git add package.json package-lock.json tsconfig.json next.config.ts next-env.d.ts .gitignore app/layout.tsx app/page.tsx app/globals.css
git commit -m "chore: scaffold next prototype shell"
```

## Task 2: Define the mock data model and seed realistic content

**Files:**
- Create: `types/workbench.ts`
- Create: `data/workbench.ts`
- Create: `components/workbench/mock-data-utils.ts`

- [ ] **Step 1: Define the TypeScript types for categories, content items, reports, and settings**

```ts
export type Platform = "all" | "douyin" | "xiaohongshu" | "weibo" | "bilibili";
export type WorkbenchTab = "content" | "report" | "settings";
export type ReportMode = "daily" | "topics";

export interface OverviewMetric {
  label: string;
  value: string;
  hint: string;
}

export interface DateSummary {
  date: string;
  label: string;
  contentCount: number;
  breakoutCount: number;
  hottestPlatform: Exclude<Platform, "all">;
}

export interface ContentItem {
  id: string;
  date: string;
  platform: Exclude<Platform, "all">;
  title: string;
  author: string;
  publishTime: string;
  keywordHits: string[];
  heat: number;
  tags: string[];
  summary: string;
}

export interface TopicSuggestion {
  title: string;
  summary: string;
  platforms: string[];
}

export interface DailyReport {
  date: string;
  label: string;
  sourceScope: string;
  hotSignals: string[];
  status: "已生成" | "待生成";
  highlights: string[];
  insight: string;
  suggestions: TopicSuggestion[];
}

export interface TopicRollup {
  id: string;
  title: string;
  dateRange: string;
  platformNotes: string;
  summary: string;
  momentum: string;
}

export interface SettingsState {
  runTime: string;
  scope: string;
  aiProvider: string;
  platforms: { key: Exclude<Platform, "all">; label: string; enabled: boolean }[];
  keywords: string[];
  creators: { id: string; name: string; platform: string; note: string }[];
}

export interface MonitoringCategory {
  id: string;
  name: string;
  description: string;
  todayCount: number;
  reportState: string;
  recentFocus: string;
  overview: OverviewMetric[];
  dateSummaries: DateSummary[];
  contents: ContentItem[];
  reports: DailyReport[];
  topicRollups: TopicRollup[];
  settings: SettingsState;
}
```

- [ ] **Step 2: Seed realistic mock data for two categories**

```ts
import type { MonitoringCategory, OverviewMetric } from "@/types/workbench";

export const platformLabels = {
  all: "全部",
  douyin: "抖音",
  xiaohongshu: "小红书",
  weibo: "微博",
  bilibili: "B站"
} as const;

const globalOverview: OverviewMetric[] = [
  { label: "今日新增内容", value: "126", hint: "较昨天 +18%" },
  { label: "已生成报告", value: "2 / 2", hint: "今日定时任务已完成" },
  { label: "最热平台", value: "小红书", hint: "教程向与经验贴热度最高" },
  { label: "最近一次运行", value: "09:00", hint: "每日自动运行一次" }
];

export const categories: MonitoringCategory[] = [
  {
    id: "claude-code",
    name: "Claude Code 选题监控",
    description: "追踪 AI 编程工作流、Agent 协作与 MCP 实战内容。",
    todayCount: 68,
    reportState: "今日日报已生成",
    recentFocus: "Agent 编排 / MCP 教程",
    overview: globalOverview,
    dateSummaries: [
      { date: "2026-03-28", label: "今天", contentCount: 18, breakoutCount: 5, hottestPlatform: "xiaohongshu" },
      { date: "2026-03-27", label: "周五", contentCount: 14, breakoutCount: 4, hottestPlatform: "douyin" }
    ],
    contents: [],
    reports: [],
    topicRollups: [],
    settings: {
      runTime: "每天 09:00 自动运行",
      scope: "各平台热门内容 Top 10",
      aiProvider: "OpenAI ChatGPT",
      platforms: [
        { key: "douyin", label: "抖音", enabled: true },
        { key: "xiaohongshu", label: "小红书", enabled: true },
        { key: "weibo", label: "微博", enabled: true },
        { key: "bilibili", label: "B站", enabled: true }
      ],
      keywords: ["Claude Code 工作流", "Agent 协作", "MCP", "AI 编程提效"],
      creators: [
        { id: "c1", name: "代码漫游指南", platform: "B站", note: "偏工作流教程" },
        { id: "c2", name: "AI 产品阿峰", platform: "小红书", note: "偏经验复盘" }
      ]
    }
  }
];
```

Add the second category and expand arrays in the same file so each category has:

- 7 date summaries
- 10 to 14 content items
- 5 daily reports
- 4 topic rollups

- [ ] **Step 3: Add small utility helpers for filtering and default selection**

```ts
import type { ContentItem, DailyReport, Platform } from "@/types/workbench";

export function filterContentByPlatform(items: ContentItem[], platform: Platform) {
  if (platform === "all") {
    return items;
  }

  return items.filter((item) => item.platform === platform);
}

export function getLatestReport(reports: DailyReport[]) {
  return reports[0];
}
```

- [ ] **Step 4: Type-check the mock data module**

Run: `npm run build`
Expected: build succeeds and TypeScript accepts the data structures

- [ ] **Step 5: Commit**

```bash
git add types/workbench.ts data/workbench.ts components/workbench/mock-data-utils.ts
git commit -m "feat: add workbench mock data model"
```

## Task 3: Build the main workbench layout and navigation

**Files:**
- Create: `components/workbench/workbench.tsx`
- Create: `components/workbench/workbench.module.css`
- Modify: `app/page.tsx`
- Create: `app/page.module.css`

- [ ] **Step 1: Create the client workbench container with interactive state**

```tsx
"use client";

import { useMemo, useState } from "react";
import { categories } from "@/data/workbench";
import type { Platform, ReportMode, WorkbenchTab } from "@/types/workbench";

export function Workbench() {
  const [activeCategoryId, setActiveCategoryId] = useState(categories[0].id);
  const [activeTab, setActiveTab] = useState<WorkbenchTab>("content");
  const [activePlatform, setActivePlatform] = useState<Platform>("all");
  const [activeDate, setActiveDate] = useState(categories[0].dateSummaries[0].date);
  const [reportMode, setReportMode] = useState<ReportMode>("daily");
  const [activeReportDate, setActiveReportDate] = useState(categories[0].reports[0].date);

  const activeCategory = useMemo(
    () => categories.find((category) => category.id === activeCategoryId) ?? categories[0],
    [activeCategoryId]
  );

  return <div>Replace with dashboard layout</div>;
}
```

- [ ] **Step 2: Replace the placeholder page with the workbench component**

```tsx
import styles from "./page.module.css";
import { Workbench } from "@/components/workbench/workbench";

export default function Page() {
  return (
    <main className={styles.page}>
      <Workbench />
    </main>
  );
}
```

```css
.page {
  min-height: 100vh;
  padding: 24px;
}
```

- [ ] **Step 3: Implement the dashboard frame**

The component should render:

- top overview metric cards
- left category rail
- right workspace panel
- top-level tab bar

Use this skeleton:

```tsx
return (
  <div className={styles.shell}>
    <section className={styles.hero}>{/* overview cards */}</section>
    <section className={styles.board}>
      <aside className={styles.sidebar}>{/* categories */}</aside>
      <div className={styles.workspace}>
        <header className={styles.workspaceHeader}>{/* title and summary */}</header>
        <nav className={styles.tabs}>{/* content/report/settings */}</nav>
        <section className={styles.panel}>{/* active tab content */}</section>
      </div>
    </section>
  </div>
);
```

- [ ] **Step 4: Add responsive CSS for the shared frame**

Include rules for:

- 12-column-feeling desktop layout with fixed sidebar
- tablet stacking
- mobile scrollable tab and date rows

Example anchors:

```css
.shell {
  display: grid;
  gap: 20px;
}

.board {
  display: grid;
  grid-template-columns: 320px minmax(0, 1fr);
  gap: 20px;
}

@media (max-width: 1080px) {
  .board {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 5: Verify the frame renders**

Run: `npm run build`
Expected: build succeeds and the page renders the dashboard shell without runtime errors

- [ ] **Step 6: Commit**

```bash
git add app/page.tsx app/page.module.css components/workbench/workbench.tsx components/workbench/workbench.module.css
git commit -m "feat: add workbench layout and navigation shell"
```

## Task 4: Implement the content, report, and settings tabs

**Files:**
- Modify: `components/workbench/workbench.tsx`
- Modify: `components/workbench/workbench.module.css`

- [ ] **Step 1: Implement the content tab interactions**

Render:

- platform pill row
- horizontal date summary cards
- content cards filtered by selected platform and date

Use logic like:

```tsx
const dayItems = activeCategory.contents.filter((item) => item.date === activeDate);
const filteredItems = filterContentByPlatform(dayItems, activePlatform);
```

Each content card should show title, author, publish time, keywords, tags, heat score, and a one-line summary.

- [ ] **Step 2: Implement the report tab interactions**

Render:

- mode toggle for `日报视角` and `近期选题汇总`
- left report date cards with preview chips
- right report detail panel for the selected report
- topic rollup cards when mode is `topics`

Use logic like:

```tsx
const activeReport =
  activeCategory.reports.find((report) => report.date === activeReportDate) ?? activeCategory.reports[0];
```

- [ ] **Step 3: Implement the settings tab**

Render four modules:

- run policy summary
- platform cards
- keyword chips
- creator benchmark cards

The UI can be read-only with add buttons styled as prototype affordances.

- [ ] **Step 4: Add microcopy and empty-state guards**

Handle:

- no content after filtering
- no report found
- topic rollup fallback

Use concise copy such as `当前筛选下暂无内容，试试切换平台或日期。`

- [ ] **Step 5: Verify all tab states**

Run: `npm run build`
Expected: build succeeds and all branches compile without undefined state access

- [ ] **Step 6: Commit**

```bash
git add components/workbench/workbench.tsx components/workbench/workbench.module.css
git commit -m "feat: add interactive workbench tabs"
```

## Task 5: Polish the visual system and final verification

**Files:**
- Modify: `app/globals.css`
- Modify: `app/page.module.css`
- Modify: `components/workbench/workbench.module.css`

- [ ] **Step 1: Refine the visual system**

Add:

- layered card surfaces
- warm-neutral background gradients
- strong but restrained active states
- metric cards with status hints
- polished shadows and border treatments

- [ ] **Step 2: Add responsive refinements**

Ensure:

- category list becomes horizontal scroll or stacked cards on small screens
- date cards remain tappable on mobile
- report split panel collapses vertically on tablet/mobile

- [ ] **Step 3: Run final verification**

Run: `npm run build`
Expected: production build succeeds

Run: `npm run dev`
Expected: local preview starts and the page can be opened for visual review

- [ ] **Step 4: Commit**

```bash
git add app/globals.css app/page.module.css components/workbench/workbench.module.css
git commit -m "style: polish content monitoring prototype"
```

## Self-Review

### Spec coverage

- Top overview, category rail, and three-tab workspace are covered by Task 3.
- Content tab with platform pills, date cards, and content timeline cards is covered by Task 4 step 1.
- Report tab with latest-first guidance and topic rollups is covered by Task 4 step 2.
- Settings tab with platform, keyword, creator, and daily-run strategy modules is covered by Task 4 step 3.
- High-fidelity visual direction and responsive behavior are covered by Task 5.

### Placeholder scan

- No `TODO`, `TBD`, or deferred implementation markers remain.
- Each task names exact files and verification commands.

### Type consistency

- Shared types are defined in `types/workbench.ts` first.
- State names in the component align with `Platform`, `WorkbenchTab`, and `ReportMode`.
