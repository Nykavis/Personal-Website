const translations = {
  zh: {
    navContact: "联系我",
    eyebrow: "有点意思的个人网站",
    heroTitle: "认真敲每个代码，<br>认真讲每个故事。",
    heroText: "如果感兴趣，就继续向下阅读吧。",
    viewResume: "在线查看简历",
    downloadResume: "下载 PDF 简历",
    openPretextDemo: "打开 Pretext Demo",
    profileName: "任宸扬",
    profileRole: "数据科学 / 数据分析 / 风险建模",
    metaLocation: "地点：New York / 可开放机会",
    metaEmail: "邮箱：cr3417@columbia.edu",
    metaStatus: "状态：开放面试与交流",
    aboutKicker: "关于我",
    aboutTitle: "我在数据、建模和业务问题之间搭桥",
    aboutBody1:
      "我正在把数据科学、分析建模和风险管理结合起来，关注的不只是模型表现本身，也包括它如何真正服务业务决策。",
    aboutBody2:
      "从信用风险、因子预测到数据管道与实时接口，我更喜欢把问题拆开、把方法跑通，再把结果讲清楚。",
    skillsKicker: "能力侧重",
    skillsTitle: "我在简历里最稳定呈现出来的几种能力",
    filterAll: "全部",
    filterFrontend: "建模",
    filterProduct: "数据工程",
    filterDelivery: "业务落地",
    card1Title: "风险建模与机器学习",
    card1Body: "做过信用风险、违约预测与因子预测相关项目，使用过 XGBoost、LSTM、ARIMA、VAR、Elastic Net 等方法。",
    card2Title: "数据处理与工程实现",
    card2Body: "熟悉 Python、pandas、PySpark、SQL、GCP，也做过 ETL、RESTful API、WebSocket 和 Redis 相关实践。",
    card3Title: "指标意识与业务解释",
    card3Body: "我会把 AUC、KS、Brier Score、IC、Precision-Recall AUC 这类结果放回业务语境里，而不是只停留在模型分数上。",
    timelineKicker: "Highlights",
    timelineTitle: "从教育背景到项目经历的简要切面",
    tabEducation: "教育",
    tabProject: "项目",
    tabValues: "优势",
    educationTitle: "教育背景",
    educationBody: "研究生阶段就读于 Columbia University（09/2024-12/2025，GPA 3.96/4.0），本科阶段 GPA 为 3.71/4.0。我的学习路径整体围绕数据分析、建模与商业问题展开。",
    projectTitle: "代表项目",
    projectBody: "代表性项目覆盖信用风险与违约预测、因子预测、时间序列分析以及数据管道搭建。我在简历中的项目里多次围绕 AUC、KS、Brier Score、IC 等指标完成模型改进和效果验证。",
    valuesTitle: "我的优势",
    valuesBody: "我更擅长把问题拆成可落地的分析步骤：先理解业务，再整理数据，再选择模型，最后把结果讲成可以支持决策的语言。",
    pretextKicker: "Performance",
    pretextTitle: "Pretext 更适合放在哪里",
    pretextBody1:
      "它适合解决大量动态文本卡片、消息流、瀑布流或可视化标签布局中的“文本高度预估”问题，避免频繁触发 DOM reflow。",
    pretextBody2:
      "对这个招聘网站来说，更合理的用法是把它用于某些文本密集模块，而不是替代整个页面渲染架构。我已经给你接入了一个独立 demo 页面。",
    contactKicker: "Contact",
    contactTitle: "如果你觉得合适，欢迎随时联系我",
    contactEmailLabel: "邮箱",
    contactLinkedinLabel: "电话",
    contactLinkedinValue: "+86 156 1112 6901",
    contactWechatLabel: "邮箱快捷复制",
    contactWechatValue: "点击复制邮箱地址",
    copied: "邮箱已复制",
  },
  en: {
    navContact: "Contact",
    eyebrow: "A Personal Website With Character",
    heroTitle: "Write every line with care,<br>tell every story with care.",
    heroText: "If this catches your interest, keep scrolling.",
    viewResume: "View Resume",
    downloadResume: "Download PDF Resume",
    openPretextDemo: "Open Pretext Demo",
    profileName: "Charlie Ren",
    profileRole: "Data Science / Analytics / Risk Modeling",
    metaLocation: "Location: New York / Open to opportunities",
    metaEmail: "Email: cr3417@columbia.edu",
    metaStatus: "Status: Open to interviews and conversations",
    aboutKicker: "About Me",
    aboutTitle: "I work between data, modeling, and business questions",
    aboutBody1:
      "I am building at the intersection of data science, analytical modeling, and risk management, with attention not only to model performance but also to business usefulness.",
    aboutBody2:
      "From credit risk and factor forecasting to data pipelines and realtime interfaces, I like breaking problems down, making methods work, and explaining outcomes clearly.",
    skillsKicker: "Capabilities",
    skillsTitle: "A few strengths that consistently show up in my resume",
    filterAll: "All",
    filterFrontend: "Modeling",
    filterProduct: "Data Engineering",
    filterDelivery: "Business Impact",
    card1Title: "Risk modeling and machine learning",
    card1Body: "My project work includes credit risk, default prediction, and factor forecasting using methods such as XGBoost, LSTM, ARIMA, VAR, and Elastic Net.",
    card2Title: "Data processing and engineering",
    card2Body: "I work with Python, pandas, PySpark, SQL, and GCP, and I have experience with ETL, RESTful APIs, WebSocket services, and Redis.",
    card3Title: "Metrics and business interpretation",
    card3Body: "I care about putting AUC, KS, Brier Score, IC, and Precision-Recall AUC back into business context instead of treating them as isolated model numbers.",
    timelineKicker: "Highlights",
    timelineTitle: "A quick view across education and project work",
    tabEducation: "Education",
    tabProject: "Projects",
    tabValues: "Strengths",
    educationTitle: "Education",
    educationBody: "Graduate study at Columbia University (09/2024-12/2025, GPA 3.96/4.0), following undergraduate study completed with a 3.71/4.0 GPA. My academic path centers on analytics, modeling, and business-facing problem solving.",
    projectTitle: "Featured projects",
    projectBody: "Representative projects span credit risk and default prediction, factor forecasting, time-series analysis, and data pipeline implementation. Across them, I repeatedly worked on improving and validating outcomes through metrics such as AUC, KS, Brier Score, and IC.",
    valuesTitle: "Strengths",
    valuesBody: "My strength is turning ambiguity into a practical analysis flow: understand the business question, prepare the data, choose the modeling approach, and explain the results in decision-ready language.",
    pretextKicker: "Performance",
    pretextTitle: "Where Pretext actually fits",
    pretextBody1:
      "It is best suited for text-heavy interfaces such as dense cards, feeds, masonry layouts, or visualization labels where text height needs to be predicted without repeated DOM reflow.",
    pretextBody2:
      "For this recruiting site, the sensible approach is to use it inside text-intensive modules, not as a replacement for the page rendering architecture. I added a separate demo page for that.",
    contactKicker: "Contact",
    contactTitle: "Feel free to reach out if there is a fit",
    contactEmailLabel: "Email",
    contactLinkedinLabel: "Phone",
    contactLinkedinValue: "+86 156 1112 6901",
    contactWechatLabel: "Quick email copy",
    contactWechatValue: "Click to copy email address",
    copied: "Email copied",
  },
};

const state = {
  lang: "zh",
};

const langToggle = document.querySelector("#langToggle");
const translatableNodes = document.querySelectorAll("[data-i18n]");
const filterButtons = document.querySelectorAll("#skillFilters .chip");
const skillCards = document.querySelectorAll("#skillCards .skill-card");
const timelineTabs = document.querySelectorAll(".timeline-tab");
const timelinePanes = document.querySelectorAll(".timeline-pane");
const copyButton = document.querySelector("#copyWechat");
const copyLabel = document.querySelector("#copyLabel");
const downloadResumeBtn = document.querySelector("#downloadResumeBtn");

const resumeFiles = {
  zh: {
    href: "./assets/Resume_CHN.pdf",
    filename: "Resume_CHN.pdf",
  },
  en: {
    href: "./assets/Resume_ENG.pdf",
    filename: "Resume_ENG.pdf",
  },
};

function syncResumeDownload(lang) {
  const config = resumeFiles[lang];
  downloadResumeBtn.href = config.href;
  downloadResumeBtn.download = config.filename;
  downloadResumeBtn.dataset.resumeHref = config.href;
  downloadResumeBtn.dataset.resumeFilename = config.filename;
}

function applyLanguage(lang) {
  const dictionary = translations[lang];
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  translatableNodes.forEach((node) => {
    const key = node.dataset.i18n;
    if (dictionary[key]) {
      if (key === "heroTitle") {
        node.innerHTML = dictionary[key];
      } else {
        node.textContent = dictionary[key];
      }
    }
  });
  langToggle.textContent = lang === "zh" ? "EN" : "中";
  document.title = lang === "zh" ? "求职个人网站原型" : "Recruiting Portfolio Prototype";
  syncResumeDownload(lang);
}

langToggle.addEventListener("click", () => {
  state.lang = state.lang === "zh" ? "en" : "zh";
  applyLanguage(state.lang);
});

downloadResumeBtn.addEventListener("click", async (event) => {
  event.preventDefault();

  const href = downloadResumeBtn.dataset.resumeHref;
  const filename = downloadResumeBtn.dataset.resumeFilename;

  try {
    const response = await fetch(href);
    if (!response.ok) {
      throw new Error(`Failed to fetch resume: ${response.status}`);
    }

    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    const tempLink = document.createElement("a");
    tempLink.href = objectUrl;
    tempLink.download = filename;
    document.body.appendChild(tempLink);
    tempLink.click();
    tempLink.remove();
    URL.revokeObjectURL(objectUrl);
  } catch {
    window.location.href = href;
  }
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const nextFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    skillCards.forEach((card) => {
      const visible = nextFilter === "all" || card.dataset.category === nextFilter;
      card.classList.toggle("is-hidden", !visible);
    });
  });
});

timelineTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.target;
    timelineTabs.forEach((item) => item.classList.toggle("active", item === tab));
    timelinePanes.forEach((pane) => {
      pane.classList.toggle("active", pane.dataset.pane === target);
    });
  });
});

copyButton.addEventListener("click", async () => {
  const placeholderId = "cr3417@columbia.edu";
  try {
    await navigator.clipboard.writeText(placeholderId);
    copyButton.classList.add("copied");
    copyLabel.textContent = translations[state.lang].copied;
    window.setTimeout(() => {
      copyButton.classList.remove("copied");
      copyLabel.textContent = translations[state.lang].contactWechatValue;
    }, 1800);
  } catch {
    copyLabel.textContent = placeholderId;
  }
});

applyLanguage(state.lang);
