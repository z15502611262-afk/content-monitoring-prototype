"use client";

import { useEffect, useMemo, useState } from "react";
import { categories, platformLabels } from "@/data/workbench";
import { filterContentByPlatform, getLatestReport } from "@/components/workbench/mock-data-utils";
import type { Platform, ReportMode, WorkbenchTab } from "@/types/workbench";
import styles from "./workbench.module.css";

const tabs: { key: WorkbenchTab; label: string }[] = [
  { key: "content", label: "内容" },
  { key: "report", label: "选题分析与报告" },
  { key: "settings", label: "监控设置" }
];

const reportModes: { key: ReportMode; label: string }[] = [
  { key: "daily", label: "日报视角" },
  { key: "topics", label: "近期选题汇总" }
];

export function Workbench() {
  const [activeCategoryId, setActiveCategoryId] = useState(categories[0].id);
  const [activeTab, setActiveTab] = useState<WorkbenchTab>("content");
  const [activePlatform, setActivePlatform] = useState<Platform>("all");
  const [activeDate, setActiveDate] = useState(categories[0].dateSummaries[0].date);
  const [reportMode, setReportMode] = useState<ReportMode>("daily");
  const [activeReportDate, setActiveReportDate] = useState(getLatestReport(categories[0].reports)?.date ?? "");

  const activeCategory = useMemo(
    () => categories.find((category) => category.id === activeCategoryId) ?? categories[0],
    [activeCategoryId]
  );

  useEffect(() => {
    setActivePlatform("all");
    setActiveDate(activeCategory.dateSummaries[0]?.date ?? "");
    setReportMode("daily");
    setActiveReportDate(getLatestReport(activeCategory.reports)?.date ?? "");
  }, [activeCategory]);

  const dayItems = activeCategory.contents.filter((item) => item.date === activeDate);
  const filteredItems = filterContentByPlatform(dayItems, activePlatform);
  const activeReport =
    activeCategory.reports.find((report) => report.date === activeReportDate) ?? getLatestReport(activeCategory.reports);

  return (
    <div className={styles.shell}>
      <section className={styles.hero}>
        <div className={styles.heroHeader}>
          <div>
            <p className={styles.eyebrow}>单团队日常运营工作台</p>
            <h1>内容监控与 AI 选题工作区</h1>
            <p className={styles.heroCopy}>
              按分类管理平台、关键词和博主监控任务，每天自动汇总热门内容，并生成可直接进入排期讨论的选题报告。
            </p>
          </div>
          <div className={styles.statusCard}>
            <span>自动运行状态</span>
            <strong>今日任务已完成</strong>
            <p>下次运行：明天 09:00</p>
          </div>
        </div>

        <div className={styles.metricGrid}>
          {activeCategory.overview.map((metric) => (
            <article className={styles.metricCard} key={metric.label}>
              <span>{metric.label}</span>
              <strong>{metric.value}</strong>
              <p>{metric.hint}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.board}>
        <aside className={styles.sidebar}>
          <div className={styles.sidebarHeader}>
            <span className={styles.eyebrow}>监控分类</span>
            <h2>分类工作台</h2>
          </div>
          <div className={styles.categoryList}>
            {categories.map((category) => {
              const isActive = category.id === activeCategoryId;
              return (
                <button
                  key={category.id}
                  type="button"
                  className={`${styles.categoryCard} ${isActive ? styles.categoryCardActive : ""}`}
                  onClick={() => setActiveCategoryId(category.id)}
                >
                  <div className={styles.categoryTop}>
                    <h3>{category.name}</h3>
                    <span>{category.todayCount} 条</span>
                  </div>
                  <p>{category.description}</p>
                  <div className={styles.categoryMeta}>
                    <span>{category.reportState}</span>
                    <span>{category.recentFocus}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        <div className={styles.workspace}>
          <header className={styles.workspaceHeader}>
            <div>
              <p className={styles.eyebrow}>当前分类</p>
              <h2>{activeCategory.name}</h2>
              <p className={styles.workspaceCopy}>{activeCategory.description}</p>
            </div>
            <div className={styles.workspaceSummary}>
              <span>今日新增 {activeCategory.todayCount} 条</span>
              <span>{activeCategory.reportState}</span>
              <span>热点方向：{activeCategory.recentFocus}</span>
            </div>
          </header>

          <nav className={styles.tabs}>
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                className={`${styles.tab} ${activeTab === tab.key ? styles.tabActive : ""}`}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <section className={styles.panel}>
            {activeTab === "content" && (
              <div className={styles.contentTab}>
                <div className={styles.toolbar}>
                  <div className={styles.pillRow}>
                    {Object.entries(platformLabels).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        className={`${styles.pill} ${activePlatform === key ? styles.pillActive : ""}`}
                        onClick={() => setActivePlatform(key as Platform)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <div className={styles.toolbarHint}>按平台快速切换，默认展示最新一天的全部内容。</div>
                </div>

                <div className={styles.dateScroller}>
                  {activeCategory.dateSummaries.map((summary) => (
                    <button
                      key={summary.date}
                      type="button"
                      className={`${styles.dateCard} ${activeDate === summary.date ? styles.dateCardActive : ""}`}
                      onClick={() => setActiveDate(summary.date)}
                    >
                      <div className={styles.dateTop}>
                        <strong>{summary.label}</strong>
                        <span>{summary.date.slice(5)}</span>
                      </div>
                      <div className={styles.dateMetrics}>
                        <span>{summary.contentCount} 条内容</span>
                        <span>{summary.breakoutCount} 条爆款</span>
                      </div>
                      <p>最热平台：{platformLabels[summary.hottestPlatform]}</p>
                    </button>
                  ))}
                </div>

                <div className={styles.cardGrid}>
                  {filteredItems.length > 0 ? (
                    filteredItems.map((item) => (
                      <article className={styles.contentCard} key={item.id}>
                        <div className={styles.contentHead}>
                          <span className={styles.platformBadge}>{platformLabels[item.platform]}</span>
                          <span className={styles.heatBadge}>热度 {item.heat}</span>
                        </div>
                        <h3>{item.title}</h3>
                        <p className={styles.contentMeta}>
                          {item.author} · {item.publishTime}
                        </p>
                        <p className={styles.summary}>{item.summary}</p>
                        <div className={styles.chipRow}>
                          {item.keywordHits.map((keyword) => (
                            <span className={styles.chip} key={keyword}>
                              {keyword}
                            </span>
                          ))}
                        </div>
                        <div className={styles.tagRow}>
                          {item.tags.map((tag) => (
                            <span className={styles.tag} key={tag}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      </article>
                    ))
                  ) : (
                    <div className={styles.emptyState}>当前筛选下暂无内容，试试切换平台或日期。</div>
                  )}
                </div>
              </div>
            )}

            {activeTab === "report" && (
              <div className={styles.reportTab}>
                <div className={styles.reportToolbar}>
                  <div className={styles.pillRow}>
                    {reportModes.map((mode) => (
                      <button
                        key={mode.key}
                        type="button"
                        className={`${styles.pill} ${reportMode === mode.key ? styles.pillActive : ""}`}
                        onClick={() => setReportMode(mode.key)}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>
                  <div className={styles.toolbarHint}>默认展示最新报告，日期卡片会主动预览当天热点摘要。</div>
                </div>

                {reportMode === "daily" ? (
                  <div className={styles.reportLayout}>
                    <div className={styles.reportRail}>
                      {activeCategory.reports.map((report) => (
                        <button
                          key={report.date}
                          type="button"
                          className={`${styles.reportCard} ${activeReportDate === report.date ? styles.reportCardActive : ""}`}
                          onClick={() => setActiveReportDate(report.date)}
                        >
                          <div className={styles.reportCardHead}>
                            <strong>{report.label}</strong>
                            <span>{report.status}</span>
                          </div>
                          <p>{report.sourceScope}</p>
                          <div className={styles.chipRow}>
                            {report.hotSignals.map((signal) => (
                              <span className={styles.chip} key={signal}>
                                {signal}
                              </span>
                            ))}
                          </div>
                        </button>
                      ))}
                    </div>

                    {activeReport ? (
                      <article className={styles.reportDetail}>
                        <div className={styles.reportIntro}>
                          <div>
                            <span className={styles.eyebrow}>AI 日报</span>
                            <h3>{activeReport.label} 选题分析报告</h3>
                            <p>{activeReport.sourceScope}</p>
                          </div>
                          <span className={styles.statusPill}>{activeReport.status}</span>
                        </div>

                        <section className={styles.sectionBlock}>
                          <h4>昨日用户关注热点</h4>
                          <ul className={styles.pointList}>
                            {activeReport.highlights.map((highlight) => (
                              <li key={highlight}>{highlight}</li>
                            ))}
                          </ul>
                        </section>

                        <section className={styles.sectionBlock}>
                          <h4>AI 洞察总结</h4>
                          <p className={styles.reportInsight}>{activeReport.insight}</p>
                        </section>

                        <section className={styles.sectionBlock}>
                          <h4>选题建议</h4>
                          <div className={styles.suggestionList}>
                            {activeReport.suggestions.map((suggestion) => (
                              <article className={styles.suggestionCard} key={suggestion.title}>
                                <div className={styles.suggestionHead}>
                                  <h5>{suggestion.title}</h5>
                                  <div className={styles.tagRow}>
                                    {suggestion.platforms.map((platform) => (
                                      <span className={styles.tag} key={platform}>
                                        {platform}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                                <p>{suggestion.summary}</p>
                              </article>
                            ))}
                          </div>
                        </section>
                      </article>
                    ) : (
                      <div className={styles.emptyState}>当前暂无可展示的选题报告。</div>
                    )}
                  </div>
                ) : (
                  <div className={styles.rollupGrid}>
                    {activeCategory.topicRollups.map((topic) => (
                      <article className={styles.rollupCard} key={topic.id}>
                        <div className={styles.rollupHead}>
                          <h3>{topic.title}</h3>
                          <span>{topic.momentum}</span>
                        </div>
                        <p className={styles.contentMeta}>{topic.dateRange}</p>
                        <p className={styles.summary}>{topic.summary}</p>
                        <div className={styles.tagRow}>
                          <span className={styles.tag}>{topic.platformNotes}</span>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "settings" && (
              <div className={styles.settingsGrid}>
                <article className={styles.settingBlock}>
                  <div className={styles.settingHead}>
                    <h3>运行策略</h3>
                    <span>Daily</span>
                  </div>
                  <div className={styles.infoList}>
                    <div>
                      <span>执行频率</span>
                      <strong>{activeCategory.settings.runTime}</strong>
                    </div>
                    <div>
                      <span>分析范围</span>
                      <strong>{activeCategory.settings.scope}</strong>
                    </div>
                    <div>
                      <span>AI 引擎</span>
                      <strong>{activeCategory.settings.aiProvider}</strong>
                    </div>
                  </div>
                </article>

                <article className={styles.settingBlock}>
                  <div className={styles.settingHead}>
                    <h3>监控平台</h3>
                    <span>4 个平台</span>
                  </div>
                  <div className={styles.platformGrid}>
                    {activeCategory.settings.platforms.map((platform) => (
                      <div className={`${styles.platformCard} ${platform.enabled ? styles.platformCardActive : ""}`} key={platform.key}>
                        <strong>{platform.label}</strong>
                        <span>{platform.enabled ? "已开启" : "未开启"}</span>
                      </div>
                    ))}
                  </div>
                </article>

                <article className={styles.settingBlock}>
                  <div className={styles.settingHead}>
                    <h3>对标关键词</h3>
                    <button type="button" className={styles.ghostButton}>
                      + 新增关键词
                    </button>
                  </div>
                  <div className={styles.chipWall}>
                    {activeCategory.settings.keywords.map((keyword) => (
                      <span className={styles.keywordChip} key={keyword}>
                        {keyword}
                      </span>
                    ))}
                  </div>
                </article>

                <article className={styles.settingBlock}>
                  <div className={styles.settingHead}>
                    <h3>对标博主 / 账号</h3>
                    <button type="button" className={styles.ghostButton}>
                      + 新增账号
                    </button>
                  </div>
                  <div className={styles.creatorList}>
                    {activeCategory.settings.creators.map((creator) => (
                      <div className={styles.creatorCard} key={creator.id}>
                        <div>
                          <strong>{creator.name}</strong>
                          <p>{creator.note}</p>
                        </div>
                        <span>{creator.platform}</span>
                      </div>
                    ))}
                  </div>
                </article>
              </div>
            )}
          </section>
        </div>
      </section>
    </div>
  );
}
