import type { ContentItem, DailyReport, Platform } from "@/types/workbench";

export function filterContentByPlatform(items: ContentItem[], platform: Platform) {
  if (platform === "all") {
    return items;
  }

  return items.filter((item) => item.platform === platform);
}

export function getLatestReport(reports: DailyReport[]) {
  return reports[0] ?? null;
}
