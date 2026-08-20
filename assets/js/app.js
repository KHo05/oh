/* ============================================================
   LSH SiteWorks — app shell, roles, routing
   ============================================================ */
"use strict";

const ROLES = {
  boss: {
    titleKey: "roleBossTitle",
    persona: { name: "Mr. Loh", empId: null, site: null },
    nav: ["dashboard", "attendance", "employees", "approvals", "payroll", "purchasing", "logistics", "fleet", "docs", "jobs", "settings"],
  },
  hr: {
    titleKey: "roleHrTitle",
    persona: { name: "Irish Tan", empId: "E002", site: null },
    nav: ["dashboard", "attendance", "employees", "approvals", "payroll", "docs", "jobs", "settings"],
  },
  sup: {
    titleKey: "roleSupTitle",
    persona: { name: "Ahmad bin Ismail", empId: "E010", site: "S1" },
    nav: ["dashboard", "attendance", "approvals", "settings"],
  },
  pur: {
    titleKey: "rolePurTitle",
    persona: { name: "Cheah Kok Leong", empId: "E003", site: null },
    nav: ["dashboard", "purchasing", "logistics", "docs", "settings"],
  },
  store: {
    titleKey: "roleStoreTitle",
    persona: { name: "Tan Ah Keat", empId: null, site: null },
    nav: ["dashboard", "fleet", "docs", "settings"],
  },
};

/* nav grouping for the sidebar */
const NAV_GROUPS = [
  { labelKey: "navOverview", items: ["dashboard"] },
  { labelKey: "navDaily", items: ["attendance", "approvals", "purchasing", "logistics"] },
  { labelKey: "navResources", items: ["employees", "payroll", "fleet", "docs"] },
  { labelKey: "navCompany", items: ["jobs", "settings"] },
];

const APP = {
  role: null,
  route: "dashboard",
  state: {},
  fontSize: "normal",
  clockTimer: null,

  get persona() { return ROLES[this.role]?.persona || { name: "—" }; },

  userName() { return this.persona.name; },

  can(route) { return !!(this.role && ROLES[this.role].nav.includes(route)); },

  todayLabel() {
    return NOW.toLocaleDateString(LANG === "zh" ? "zh-CN" : "en-MY",
      { year: "numeric", month: "long", day: "numeric", weekday: "long" });
  },

  navBadge(route) {
    if (route === "approvals") return pendingApprovals().length || "";
    if (route === "purchasing") return (pendingPurchases().length + lowStockMaterials().length) || "";
    if (route === "docs") return expiringSoon().length || "";
    if (route === "fleet") return idleVehicles().length || "";
    return "";
  },

  login(role) {
    this.role = role;
    this.route = "dashboard";
    this.state = {};
    try { localStorage.setItem("lsh_role", role); } catch (e) { /* ignore */ }
    this.render();
  },

  logout() {
    this.role = null;
    this.state = {};
    try { localStorage.removeItem("lsh_role"); } catch (e) { /* ignore */ }
    this.render();
  },

  go(route) {
    if (!this.can(route)) return;
    this.route = route;
    document.body.classList.remove("nav-open");
    this.render();
    window.scrollTo({ top: 0 });
  },

  setFontSize(size) {
    this.fontSize = size;
    document.documentElement.dataset.fontsize = size;
    try { localStorage.setItem("lsh_font", size); } catch (e) { /* ignore */ }
    this.render();
  },

  render() {
    if (this.clockTimer) { clearInterval(this.clockTimer); this.clockTimer = null; }
    const root = document.getElementById("app");
    if (!this.role) { renderLogin(root); return; }
    if (!this.can(this.route)) this.route = "dashboard";

    const view = VIEWS[this.route];
    const roleConf = ROLES[this.role];
    const alertCount = buildAlerts().length;

    root.innerHTML = `
    <div class="frame">
      <div class="nav-scrim" id="nav-scrim"></div>
      <aside class="sidebar">
        <div class="brand">
          <span class="brand-mark">${icon("helmet", 22)}</span>
          <div>
            <div class="brand-name">${esc(t("appShort"))}</div>
            <div class="brand-sub">LSH GLOBAL ENTERPRISE</div>
          </div>
        </div>
        ${NAV_GROUPS.map((g) => {
          const items = g.items.filter((r) => roleConf.nav.includes(r));
          if (!items.length) return "";
          return `
          <div class="nav-label">${esc(t(g.labelKey))}</div>
          ${items.map((r) => {
            const badgeN = this.navBadge(r);
            return `
            <button class="nav-item ${this.route === r ? "active" : ""}" data-go="${r}">
              ${icon(VIEWS[r].icon, 20)}
              <span>${esc(t(VIEWS[r].titleKey))}</span>
              ${badgeN ? `<span class="nav-badge">${badgeN}</span>` : ""}
            </button>`;
          }).join("")}`;
        }).join("")}
        <div class="sidebar-foot">
          <div class="flex" style="gap:8px; margin-bottom:10px">
            <span class="avatar" style="width:34px;height:34px;background:linear-gradient(160deg,#40658E,#2A4664);font-size:.72rem">${esc(this.persona.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase())}</span>
            <div style="min-width:0">
              <div style="font-weight:650;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(this.persona.name)}</div>
              <div>${esc(t(roleConf.titleKey))}</div>
            </div>
          </div>
          <button class="btn btn-sm" id="btn-logout" style="width:100%">${icon("logout", 15)} ${esc(t("switchRole"))}</button>
        </div>
      </aside>

      <div class="main">
        <header class="topbar">
          <button class="icon-btn menu-toggle" id="btn-menu" aria-label="menu">${icon("menu", 20)}</button>
          <div>
            <div class="topbar-title">${esc(t(view.titleKey))}</div>
            <div class="topbar-date">${esc(this.todayLabel())}</div>
          </div>
          <div class="topbar-right">
            <div class="seg" role="group" aria-label="Language">
              <button data-topbar-lang="zh" class="${LANG === "zh" ? "on" : ""}">中文</button>
              <button data-topbar-lang="en" class="${LANG === "en" ? "on" : ""}">EN</button>
            </div>
            <button class="icon-btn" id="btn-font" title="${esc(t("fontSize"))}" aria-label="${esc(t("fontSize"))}">
              <span style="font-weight:750;font-size:.95rem">${this.fontSize === "large" ? "A−" : "A+"}</span>
            </button>
            <button class="icon-btn" id="btn-bell" title="${esc(t("notifications"))}" aria-label="${esc(t("notifications"))}">
              ${icon("bell", 20)}
              ${alertCount ? '<span class="dot"></span>' : ""}
            </button>
          </div>
        </header>
        <main class="content" id="view-root">${view.render()}</main>
      </div>
    </div>`;

    // wire shell
    root.querySelectorAll("[data-go]").forEach((b) =>
      b.addEventListener("click", () => this.go(b.dataset.go)));
    root.querySelectorAll("[data-topbar-lang]").forEach((b) =>
      b.addEventListener("click", () => { setLang(b.dataset.topbarLang); this.render(); }));
    root.querySelector("#btn-logout").addEventListener("click", () => this.logout());
    root.querySelector("#btn-font").addEventListener("click", () =>
      this.setFontSize(this.fontSize === "large" ? "normal" : "large"));
    root.querySelector("#btn-bell").addEventListener("click", () => this.openNotifications());
    const menu = root.querySelector("#btn-menu");
    if (menu) menu.addEventListener("click", () => document.body.classList.toggle("nav-open"));
    const scrim = root.querySelector("#nav-scrim");
    if (scrim) scrim.addEventListener("click", () => document.body.classList.remove("nav-open"));

    // wire view
    const viewRoot = root.querySelector("#view-root");
    if (view.wire) view.wire(viewRoot);
    // views may also embed data-go buttons
    viewRoot.querySelectorAll("[data-go]").forEach((b) => {
      if (!b.dataset.wired) {
        b.dataset.wired = "1";
        b.addEventListener("click", () => this.go(b.dataset.go));
      }
    });
  },

  openNotifications() {
    const alerts = buildAlerts();
    openModal({
      title: esc(t("notifications")),
      body: alerts.length ? `<div class="feed">
        ${alerts.map((a) => `
          <div class="feed-item row-click" data-notif-go="${a.route}">
            <span class="feed-ico ${a.tint}">${icon(a.icon, 17)}</span>
            <div class="feed-body">
              <div class="feed-title">${esc(a.title)}</div>
              <div class="feed-sub">${esc(a.sub)}</div>
            </div>
            <span class="feed-time">${icon("chevR", 15)}</span>
          </div>`).join("")}
      </div>` : `<div class="empty">${icon("check", 34)}<span>${esc(t("noAlerts"))}</span></div>`,
      onOpen: (overlay) => {
        overlay.querySelectorAll("[data-notif-go]").forEach((el) =>
          el.addEventListener("click", () => {
            const route = el.dataset.notifGo;
            closeModal();
            if (this.can(route)) this.go(route);
          }));
      },
    });
  },
};

/* ---------- boot ---------- */
(function boot() {
  try {
    const font = localStorage.getItem("lsh_font");
    if (font === "large") { APP.fontSize = "large"; document.documentElement.dataset.fontsize = "large"; }
    const role = localStorage.getItem("lsh_role");
    if (role && ROLES[role]) APP.role = role;
  } catch (e) { /* storage unavailable */ }
  document.documentElement.lang = LANG === "zh" ? "zh-CN" : "en";
  APP.render();
})();
