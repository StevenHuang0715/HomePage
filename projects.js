const projects = [
  {
    name: "WealthPath",
    description: "個人財務、持股、退休模擬與 CLEC 資產配置。",
    url: "https://stevenhuang0715.github.io/WealthPath/",
    tag: "財務模擬",
    accent: "#4f66dd",
    icon: "W",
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
