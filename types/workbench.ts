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

export interface CreatorBenchmark {
  id: string;
  name: string;
  platform: string;
  note: string;
}

export interface SettingsState {
  runTime: string;
  scope: string;
  aiProvider: string;
  platforms: { key: Exclude<Platform, "all">; label: string; enabled: boolean }[];
  keywords: string[];
  creators: CreatorBenchmark[];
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
