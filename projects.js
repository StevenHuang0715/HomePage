const projects = [
  {
    name: "WealthPath",
    description: "個人財務、持股、退休模擬與 CLEC 資產配置。",
    url: "https://stevenhuang0715.github.io/WealthPath/",
    tag: "財務模擬",
    accent: "#4f66dd",
    icon: "W",
  },
  {
    name: "TrendDash",
    description: "每日熱門趨勢與動態儀表板。",
    url: "https://stevenhuang0715.github.io/TrendDash/",
    tag: "資訊儀表板",
    accent: "#e457a8",
    icon: "T",
  },
  {
    name: "Finance Dashboard",
    description: "財務資訊與資料視覺化儀表板。",
    url: "https://github.com/StevenHuang0715/finance-dashboard",
    tag: "財務工具",
    accent: "#16867a",
    icon: "F",
  },
  {
    name: "Listen English",
    description: "英文經典書籍朗讀、雙語播放與書架管理。",
    url: "https://stevenhuang0715.github.io/listen-english/",
    tag: "學習工具",
    accent: "#d77828",
    icon: "L",
  },
];

const grid = document.querySelector("#projectGrid");
const count = document.querySelector("#projectCount");

count.textContent = `${projects.length} 個專案`;
grid.innerHTML = projects
  .map(
    (project) => `
      <a class="card" href="${project.url}" target="_blank" rel="noreferrer"
         style="--accent:${project.accent}">
        <div>
          <div class="card-icon">${project.icon}</div>
          <h3>${project.name}</h3>
          <p>${project.description}</p>
        </div>
        <div class="card-meta">
          <span>${project.tag}</span>
          <span class="arrow">↗</span>
        </div>
      </a>
    `
  )
  .join("");
