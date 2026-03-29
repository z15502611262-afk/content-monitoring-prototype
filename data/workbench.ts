import type { MonitoringCategory, OverviewMetric } from "@/types/workbench";

export const platformLabels = {
  all: "全部",
  douyin: "抖音",
  xiaohongshu: "小红书",
  weibo: "微博",
  bilibili: "B站"
} as const;

const globalOverview: OverviewMetric[] = [
  { label: "今日新增内容", value: "126", hint: "较昨天 +18%，教程和工作流方向拉升明显" },
  { label: "已生成报告", value: "2 / 2", hint: "09:00 自动任务已完成" },
  { label: "最热平台", value: "小红书", hint: "经验贴、对比测评内容讨论最高" },
  { label: "最近运行时间", value: "今天 09:00", hint: "系统设置完成后每日定时运行一次" }
];

export const categories: MonitoringCategory[] = [
  {
    id: "claude-code",
    name: "Claude Code 选题监控",
    description: "追踪 Claude Code 工作流、Agent 协作和 MCP 实战内容走势。",
    todayCount: 68,
    reportState: "今日日报已生成",
    recentFocus: "Agent 编排 / MCP 教程 / 命令流拆解",
    overview: globalOverview,
    dateSummaries: [
      { date: "2026-03-28", label: "今天", contentCount: 18, breakoutCount: 5, hottestPlatform: "xiaohongshu" },
      { date: "2026-03-27", label: "周五", contentCount: 16, breakoutCount: 4, hottestPlatform: "douyin" },
      { date: "2026-03-26", label: "周四", contentCount: 13, breakoutCount: 3, hottestPlatform: "bilibili" },
      { date: "2026-03-25", label: "周三", contentCount: 11, breakoutCount: 2, hottestPlatform: "xiaohongshu" },
      { date: "2026-03-24", label: "周二", contentCount: 9, breakoutCount: 2, hottestPlatform: "weibo" },
      { date: "2026-03-23", label: "周一", contentCount: 10, breakoutCount: 3, hottestPlatform: "bilibili" },
      { date: "2026-03-22", label: "周日", contentCount: 8, breakoutCount: 1, hottestPlatform: "douyin" }
    ],
    contents: [
      {
        id: "cc-1",
        date: "2026-03-28",
        platform: "xiaohongshu",
        title: "Claude Code + MCP，把重复调试流程压缩成 10 分钟",
        author: "AI 产品阿峰",
        publishTime: "08:12",
        keywordHits: ["Claude Code 工作流", "MCP", "AI 编程提效"],
        heat: 96,
        tags: ["效率技巧", "工作流拆解"],
        summary: "从初始化、调试到验收的完整串联被拆成可复用模板，评论区追问很多。"
      },
      {
        id: "cc-2",
        date: "2026-03-28",
        platform: "douyin",
        title: "我用 Claude Code 带 3 个 Agent 同时改需求，结果比 Cursor 更稳",
        author: "程序员实验室",
        publishTime: "09:40",
        keywordHits: ["Agent 协作", "Claude Code 工作流"],
        heat: 92,
        tags: ["对比测评", "争议讨论"],
        summary: "对多 Agent 协同效率与出错率做直观对比，争议点集中在提示词管理。"
      },
      {
        id: "cc-3",
        date: "2026-03-28",
        platform: "bilibili",
        title: "MCP 服务怎么接？从本地工具到 Claude Code 的实战接入",
        author: "代码漫游指南",
        publishTime: "11:20",
        keywordHits: ["MCP", "Claude Code 工作流"],
        heat: 88,
        tags: ["教程向", "工程实战"],
        summary: "视频用完整演示解释 MCP 接入路径，弹幕里大量出现“终于讲清楚了”。"
      },
      {
        id: "cc-4",
        date: "2026-03-28",
        platform: "weibo",
        title: "Claude Code 不是写代码快，而是复盘链路更清晰",
        author: "增长研究所",
        publishTime: "13:05",
        keywordHits: ["AI 编程提效"],
        heat: 80,
        tags: ["观点讨论", "方法论"],
        summary: "观点型内容带出复盘、验收、协作链路，适合扩展成方法论选题。"
      },
      {
        id: "cc-5",
        date: "2026-03-28",
        platform: "xiaohongshu",
        title: "给 Claude Code 建一套任务模板后，我终于不再反复返工",
        author: "产品运营Mia",
        publishTime: "15:18",
        keywordHits: ["Claude Code 工作流", "AI 编程提效"],
        heat: 84,
        tags: ["模板方法", "经验复盘"],
        summary: "内容重点不在写代码，而在如何定义任务边界，收藏率高。"
      },
      {
        id: "cc-6",
        date: "2026-03-27",
        platform: "douyin",
        title: "为什么很多人用不好 Claude Code？问题根本不在模型",
        author: "AI 工具观察室",
        publishTime: "10:10",
        keywordHits: ["Claude Code 工作流"],
        heat: 91,
        tags: ["争议讨论", "方法论"],
        summary: "高播放观点视频，强调任务拆分和验收标准的重要性。"
      },
      {
        id: "cc-7",
        date: "2026-03-27",
        platform: "xiaohongshu",
        title: "一张图讲明白 Claude Code / Cursor / Copilot 的分工方式",
        author: "AI 工具侦察兵",
        publishTime: "14:36",
        keywordHits: ["AI 编程提效"],
        heat: 86,
        tags: ["对比测评", "图解"],
        summary: "结构清楚、适合做图文拆解，用户会主动转发给团队成员。"
      },
      {
        id: "cc-8",
        date: "2026-03-26",
        platform: "bilibili",
        title: "从 0 到 1 搭一个 Agent 协作流：需求、执行、验收怎么串？",
        author: "编码者 Yuki",
        publishTime: "20:05",
        keywordHits: ["Agent 协作", "Claude Code 工作流"],
        heat: 87,
        tags: ["教程向", "流程设计"],
        summary: "以真实需求为例搭完整链路，适合衍生成系列内容。"
      },
      {
        id: "cc-9",
        date: "2026-03-25",
        platform: "weibo",
        title: "MCP 这波热，不会接工具的人正在掉队",
        author: "AI 趋势速递",
        publishTime: "09:12",
        keywordHits: ["MCP"],
        heat: 75,
        tags: ["趋势观察", "热点评论"],
        summary: "短内容传播快，适合做热点追踪型选题。"
      },
      {
        id: "cc-10",
        date: "2026-03-24",
        platform: "xiaohongshu",
        title: "非技术运营也能看懂的 Claude Code 使用清单",
        author: "增长实验角",
        publishTime: "16:48",
        keywordHits: ["Claude Code 工作流"],
        heat: 79,
        tags: ["入门向", "清单型"],
        summary: "用户对低门槛上手内容反应很好，说明受众在外扩。"
      }
    ],
    reports: [
      {
        date: "2026-03-28",
        label: "今天",
        sourceScope: "基于 4 平台 Top 10 热门内容",
        hotSignals: ["MCP 接入", "多 Agent 协作", "效率模板"],
        status: "已生成",
        highlights: [
          "用户最关心的不是模型参数，而是如何把任务拆清楚。",
          "带完整工作流截图或模板的内容收藏率明显更高。",
          "“Claude Code vs Cursor” 的对比仍有传播空间，但要有具体场景。"
        ],
        insight: "今天的高热内容共同指向“可复制的协作流程”。运营视角下，最值得放大的不是工具本身，而是如何把它嵌入团队工作链路。",
        suggestions: [
          {
            title: "用 Claude Code 建一套团队协作模板",
            summary: "为什么做：用户已经从“能不能用”转向“团队怎么用”。爆点在于模板可复制、可直接拿走；增长空间在于能覆盖产品、运营、开发多角色。",
            platforms: ["小红书", "B站"]
          },
          {
            title: "MCP 接入到底改变了什么",
            summary: "为什么做：适合把抽象概念落到具体工具接入和工作提效上。爆点在实战演示；增长空间来自用户对 MCP 概念仍然半懂不懂。",
            platforms: ["B站", "微博"]
          }
        ]
      },
      {
        date: "2026-03-27",
        label: "周五",
        sourceScope: "基于 4 平台 Top 10 热门内容",
        hotSignals: ["工具对比", "任务拆分", "提示词结构"],
        status: "已生成",
        highlights: ["“为什么很多人用不好”类内容更能驱动完播。", "用户愿意看失败案例与纠偏建议。"],
        insight: "大家已经不满足于泛泛推荐，更想知道为什么自己没跑通，以及应该怎么纠偏。",
        suggestions: [
          {
            title: "Claude Code 常见误用清单",
            summary: "为什么做：问题导向更容易建立共鸣。爆点是用户会主动对照自己踩坑；增长空间在于能持续扩写成系列。",
            platforms: ["抖音", "微博"]
          }
        ]
      },
      {
        date: "2026-03-26",
        label: "周四",
        sourceScope: "基于 4 平台 Top 10 热门内容",
        hotSignals: ["Agent 协作", "工作流串联", "验收机制"],
        status: "已生成",
        highlights: ["完整链路内容比单点技巧更能建立信任。", "“谁来验收结果”正在成为新的讨论点。"],
        insight: "工作流类内容在进入更深一层：不只是执行效率，而是可否把验收和复盘一起放进流程。",
        suggestions: [
          {
            title: "从执行到验收，Agent 协作流怎么闭环",
            summary: "为什么做：这是用户下一阶段最关心的问题。爆点在于可视化展示流程；增长空间在于适合视频和图文双端展开。",
            platforms: ["B站", "小红书"]
          }
        ]
      }
    ],
    topicRollups: [
      {
        id: "cc-r1",
        title: "团队协作模板化",
        dateRange: "近 7 天反复出现 4 次",
        platformNotes: "小红书、B站热度最集中",
        summary: "用户不再停留在单人使用，而是关心如何复制到团队协作流程中。",
        momentum: "持续上升"
      },
      {
        id: "cc-r2",
        title: "Claude Code vs Cursor 场景分工",
        dateRange: "近 7 天出现 3 次",
        platformNotes: "抖音和小红书互动率更高",
        summary: "对比题仍具备天然讨论度，但需要给出明确使用边界。",
        momentum: "高互动"
      },
      {
        id: "cc-r3",
        title: "MCP 接入实战",
        dateRange: "近 14 天出现 5 次",
        platformNotes: "B站长内容优势明显",
        summary: "用户希望把抽象概念快速落到接入流程和实际效果。",
        momentum: "认知红利期"
      }
    ],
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
      keywords: ["Claude Code 工作流", "Agent 协作", "MCP", "AI 编程提效", "多 Agent 开发"],
      creators: [
        { id: "cc-c1", name: "代码漫游指南", platform: "B站", note: "偏工程实战拆解" },
        { id: "cc-c2", name: "AI 产品阿峰", platform: "小红书", note: "偏运营视角复盘" },
        { id: "cc-c3", name: "程序员实验室", platform: "抖音", note: "偏高传播对比内容" }
      ]
    }
  },
  {
    id: "vibe-coding",
    name: "Vibe Coding 选题监控",
    description: "关注 Vibe Coding 趋势、提示词工作法与 AI 编程内容传播模型。",
    todayCount: 58,
    reportState: "今日日报已生成",
    recentFocus: "提示词模板 / 非技术上手 / 爆款拆解",
    overview: globalOverview,
    dateSummaries: [
      { date: "2026-03-28", label: "今天", contentCount: 17, breakoutCount: 4, hottestPlatform: "douyin" },
      { date: "2026-03-27", label: "周五", contentCount: 15, breakoutCount: 4, hottestPlatform: "xiaohongshu" },
      { date: "2026-03-26", label: "周四", contentCount: 12, breakoutCount: 3, hottestPlatform: "douyin" },
      { date: "2026-03-25", label: "周三", contentCount: 10, breakoutCount: 2, hottestPlatform: "weibo" },
      { date: "2026-03-24", label: "周二", contentCount: 9, breakoutCount: 2, hottestPlatform: "xiaohongshu" },
      { date: "2026-03-23", label: "周一", contentCount: 8, breakoutCount: 2, hottestPlatform: "bilibili" },
      { date: "2026-03-22", label: "周日", contentCount: 7, breakoutCount: 1, hottestPlatform: "douyin" }
    ],
    contents: [
      {
        id: "vc-1",
        date: "2026-03-28",
        platform: "douyin",
        title: "Vibe Coding 真正的爽点，不是生成代码，是不用先会写代码",
        author: "增长型开发者",
        publishTime: "08:38",
        keywordHits: ["Vibe Coding", "非技术上手"],
        heat: 95,
        tags: ["观点讨论", "破圈传播"],
        summary: "把受众从开发者扩展到普通创作者，评论里有大量“我也想试”反馈。"
      },
      {
        id: "vc-2",
        date: "2026-03-28",
        platform: "xiaohongshu",
        title: "我把 Vibe Coding 提示词模板做成了运营也能用的版本",
        author: "Mia 的 AI 实验室",
        publishTime: "10:02",
        keywordHits: ["Vibe Coding", "提示词模板"],
        heat: 91,
        tags: ["模板方法", "运营视角"],
        summary: "模板型内容收藏高，说明用户需要直接抄作业。"
      },
      {
        id: "vc-3",
        date: "2026-03-28",
        platform: "weibo",
        title: "Vibe Coding 爆火以后，真正稀缺的是需求表达能力",
        author: "互联网增长笔记",
        publishTime: "12:26",
        keywordHits: ["Vibe Coding", "需求表达"],
        heat: 82,
        tags: ["热点评论", "方法论"],
        summary: "从情绪热点切进能力建设，适合做价值型长文。"
      },
      {
        id: "vc-4",
        date: "2026-03-28",
        platform: "bilibili",
        title: "从 idea 到 demo：Vibe Coding 一小时做出原型到底怎么做",
        author: "轻产品实验场",
        publishTime: "18:15",
        keywordHits: ["Vibe Coding", "原型搭建"],
        heat: 85,
        tags: ["教程向", "实战演示"],
        summary: "完整演示链路让用户感到可信，适合衍生更多场景案例。"
      }
    ],
    reports: [
      {
        date: "2026-03-28",
        label: "今天",
        sourceScope: "基于 4 平台 Top 10 热门内容",
        hotSignals: ["非技术上手", "提示词模板", "idea 到 demo"],
        status: "已生成",
        highlights: [
          "Vibe Coding 的传播正在从开发圈向泛创作圈扩散。",
          "最能打动人的不是‘炫技’，而是‘我也能做出来’。",
          "模板、步骤、真实案例三类内容最容易沉淀为选题资产。"
        ],
        insight: "当前的传播核心是降低用户心理门槛。做得好的内容几乎都在回答一个问题：我不是程序员，也能立刻做点什么吗？",
        suggestions: [
          {
            title: "非技术用户如何开始第一次 Vibe Coding",
            summary: "为什么做：破圈受众在快速增长。爆点在于降低门槛、增强自我代入；增长空间在于能吸引大量运营、创作者、产品人。",
            platforms: ["抖音", "小红书"]
          },
          {
            title: "从灵感到原型，一小时 Vibe Coding 演示",
            summary: "为什么做：完整链路更具说服力。爆点是过程可视化；增长空间在于可复用到不同项目主题。",
            platforms: ["B站", "抖音"]
          }
        ]
      },
      {
        date: "2026-03-27",
        label: "周五",
        sourceScope: "基于 4 平台 Top 10 热门内容",
        hotSignals: ["避坑指南", "节奏感", "新手友好"],
        status: "已生成",
        highlights: ["新手用户明显多于进阶用户。", "“别这样做”类内容比“推荐工具”更容易被传播。"],
        insight: "说明产品教育还在早期阶段，避坑型内容非常适合承接新流量。",
        suggestions: [
          {
            title: "Vibe Coding 新手最容易踩的坑",
            summary: "为什么做：痛点直给。爆点在用户自我对号入座；增长空间在于能拆成一系列微选题。",
            platforms: ["小红书", "抖音"]
          }
        ]
      }
    ],
    topicRollups: [
      {
        id: "vc-r1",
        title: "非技术用户破圈入场",
        dateRange: "近 7 天出现 5 次",
        platformNotes: "抖音高传播，小红书高收藏",
        summary: "Vibe Coding 的主要增量受众来自非技术背景人群。",
        momentum: "持续外扩"
      },
      {
        id: "vc-r2",
        title: "提示词模板资产化",
        dateRange: "近 7 天出现 4 次",
        platformNotes: "小红书表现最稳",
        summary: "模板型内容最适合沉淀为长期选题库。",
        momentum: "稳定高收藏"
      },
      {
        id: "vc-r3",
        title: "新手避坑与误区纠偏",
        dateRange: "近 7 天出现 4 次",
        platformNotes: "抖音高完播",
        summary: "避坑型内容在教育早期用户时效果非常稳定。",
        momentum: "高需求"
      }
    ],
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
      keywords: ["Vibe Coding", "提示词模板", "非技术上手", "原型搭建", "爆款拆解"],
      creators: [
        { id: "vc-c1", name: "增长型开发者", platform: "抖音", note: "偏破圈传播" },
        { id: "vc-c2", name: "Mia 的 AI 实验室", platform: "小红书", note: "偏运营模板沉淀" },
        { id: "vc-c3", name: "轻产品实验场", platform: "B站", note: "偏 demo 实战演示" }
      ]
    }
  }
];
