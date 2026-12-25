const quickActions = [
  {
    id: "structure",
    title: "古筝结构认知",
    label: "进入主讲模块",
  },
  {
    id: "posture",
    title: "坐姿与手型",
    label: "切换到动作教学",
  },
  {
    id: "games",
    title: "课堂互动游戏",
    label: "打开互动环节",
  },
];

export const dashboardModule = {
  id: "dashboard",
  title: "教学主控台",
  summary: "",
  priority: "入口",
  header: {
    eyebrow: "课堂工作台",
    title: "教学主控台",
    summary: "",
  },
  render() {
    return `
      <section class="dashboard-hero dashboard-hero--overview">
        <div class="dashboard-hero__content">
          <h3>教学主控台</h3>
          <div class="dashboard-hero__actions action-row">
            <button class="button button--primary dashboard-enter" data-module-id="structure">进入古筝结构认知</button>
          </div>
        </div>
      </section>

      <div class="view-grid view-grid--dashboard">
        <section class="dashboard-main">
          <div class="dashboard-section__head">
            <div>
              <h3>今日课堂安排</h3>
            </div>
            <span class="sub-badge">课堂流程</span>
          </div>

          <div class="dashboard-overview-list">
            <article class="dashboard-overview-card dashboard-overview-card--primary">
              <div class="dashboard-overview-card__head">
                <div>
                  <span class="status-badge">当前模块</span>
                  <h4>古筝结构认知</h4>
                </div>
              </div>
              <div class="action-row">
                <button class="button button--primary dashboard-enter" data-module-id="structure">开始讲解</button>
              </div>
            </article>

            <article class="dashboard-overview-card">
              <div class="dashboard-overview-card__head">
                <div>
                  <span class="status-badge">预留入口</span>
                  <h4>快捷功能区</h4>
                </div>
              </div>
            </article>
          </div>
        </section>

        <aside class="dashboard-side">
          <div class="dashboard-section__head">
            <div>
              <h3>快捷操作</h3>
            </div>
            <span class="sub-badge">快速进入</span>
          </div>

          <div class="dashboard-action-list">
            ${quickActions
              .map(
                (action) => `
                  <article class="dashboard-action-card">
                    <div>
                      <h4>${action.title}</h4>
                    </div>
                    <button class="button button--ghost dashboard-enter" data-module-id="${action.id}">
                      打开
                    </button>
                  </article>
                `
              )
              .join("")}
          </div>
        </aside>
      </div>
    `;
  },
  bind({ root, switchModule }) {
    root.querySelectorAll(".dashboard-enter").forEach((button) => {
      button.addEventListener("click", () => {
        switchModule(button.dataset.moduleId);
      });
    });
  },
};
