/* ============================================================
   LSH SiteWorks — view renderers
   Every view returns HTML and wires its own events after render.
   ============================================================ */
"use strict";

/* =========================================================
   Login / role selection
   ========================================================= */
function renderLogin(root) {
  const roles = [
    { id: "boss", icon: "helmet", tint: "tint-brand", title: t("roleBossTitle"), desc: t("roleBossDesc") },
    { id: "hr", icon: "users", tint: "tint-green", title: t("roleHrTitle"), desc: t("roleHrDesc") },
    { id: "sup", icon: "clock", tint: "tint-amber", title: t("roleSupTitle"), desc: t("roleSupDesc") },
    { id: "pur", icon: "cart", tint: "tint-blue", title: t("rolePurTitle"), desc: t("rolePurDesc") },
    { id: "store", icon: "crane", tint: "tint-red", title: t("roleStoreTitle"), desc: t("roleStoreDesc") },
  ];
  root.innerHTML = `
  <div class="login-wrap view-enter">
    <div class="seg login-lang" role="group" aria-label="Language">
      <button data-lang="zh" class="${LANG === "zh" ? "on" : ""}">中文</button>
      <button data-lang="en" class="${LANG === "en" ? "on" : ""}">English</button>
    </div>
    <div class="login-hero">
      <div class="brand-mark">${icon("helmet", 34)}</div>
      <h1>${esc(t("appName"))}</h1>
      <p>${esc(t("tagline"))}</p>
      <div class="demo-note">${icon("alert", 15)} ${esc(t("demoBadge"))}</div>
    </div>
    <p class="muted" style="margin-bottom:18px">${esc(t("chooseRole"))}</p>
    <div class="role-grid">
      ${roles.map((r) => `
        <button class="role-card" data-role="${r.id}">
          <span class="role-ico ${r.tint}">${icon(r.icon, 24)}</span>
          <h3>${esc(r.title)}</h3>
          <p>${esc(r.desc)}</p>
          <span class="role-go">${esc(t("enter"))} ${icon("arrowR", 16)}</span>
        </button>`).join("")}
    </div>
    <p class="muted small" style="margin-top:34px">LSH Global Enterprise Sdn Bhd · Penang</p>
  </div>`;

  root.querySelectorAll("[data-lang]").forEach((b) =>
    b.addEventListener("click", () => { setLang(b.dataset.lang); renderLogin(root); }));
  root.querySelectorAll("[data-role]").forEach((b) =>
    b.addEventListener("click", () => APP.login(b.dataset.role)));
}

/* =========================================================
   Dashboard
   ========================================================= */
function vDashboard() {
  const att = attendanceStats();
  const idle = idleVehicles();
  const pend = pendingApprovals().length + pendingPurchases().length;
  const expSoon = expiringSoon();
  const expired = expiredItems();
  const low = lowStockMaterials();
  const alerts = buildAlerts();
  const hour = new Date().getHours();
  const hello = t(hour < 12 ? "dashHello" : "dashHelloPm", { name: APP.userName() });

  const can = (r) => APP.can(r);
  const stats = [];
  if (can("attendance")) stats.push({ route: "attendance", ico: "clock", tint: "tint-green",
    label: t("statAttendance"), num: `${att.present}<small>${t("of")}${att.total} ${t("people")}</small>`,
    foot: att.notIn ? t("statAttendanceFoot", { n: att.notIn }) : "", footCls: att.notIn ? "warn" : "" });
  if (can("fleet")) stats.push({ route: "fleet", ico: "truck", tint: "tint-blue",
    label: t("statVehicles"), num: `${activeVehicles().length}<small>${t("of")}${DB.vehicles.length} ${t("vehicles")}</small>`,
    foot: idle.length ? t("statVehiclesFoot", { n: idle.length }) : "", footCls: idle.length ? "bad" : "" });
  if (can("approvals")) stats.push({ route: "approvals", ico: "check", tint: "tint-brand",
    label: t("statApprovals"), num: `${pend}<small>${t("items")}</small>`, foot: t("statApprovalsFoot"), footCls: "" });
  if (can("docs")) stats.push({ route: "docs", ico: "doc", tint: expired.length ? "tint-red" : "tint-amber",
    label: t("statExpiry"), num: `${expSoon.length}<small>${t("items")}</small>`,
    foot: expired.length ? t("statExpiryFoot", { n: expired.length }) : "", footCls: expired.length ? "bad" : "" });
  if (can("purchasing")) stats.push({ route: "purchasing", ico: "box", tint: "tint-amber",
    label: t("statLowStock"), num: `${low.length}<small>${t("items")}</small>`, foot: "", footCls: "" });
  if (can("payroll")) stats.push({ route: "payroll", ico: "banknote", tint: "tint-green",
    label: t("statPayrollMonth"), num: `<span style="font-size:1.35rem">${fmtMoney(payrollTotal())}</span>`, foot: t("statPayrollFoot"), footCls: "" });

  const qa = [];
  if (can("approvals")) qa.push({ route: "approvals", ico: "check", label: t("qaApprove") });
  if (can("attendance")) qa.push({ route: "attendance", ico: "users", label: t("qaKiosk") });
  if (can("purchasing")) qa.push({ route: "purchasing", ico: "plus", label: t("qaNewPR") });
  if (can("payroll")) qa.push({ route: "payroll", ico: "banknote", label: t("qaPayroll") });

  return `
  <div class="view-enter">
    <h2 style="font-size:1.35rem">${esc(hello)}</h2>
    <p class="muted" style="margin:4px 0 20px">${esc(t("dashSub", { date: APP.todayLabel() }))}</p>

    <div class="grid grid-3">
      ${stats.slice(0, 6).map((s) => `
        <button class="stat" data-go="${s.route}">
          <span class="stat-top"><span class="stat-ico ${s.tint}">${icon(s.ico, 18)}</span>${esc(s.label)}</span>
          <span class="stat-num">${s.num}</span>
          ${s.foot ? `<span class="stat-foot ${s.footCls}">${esc(s.foot)}</span>` : ""}
        </button>`).join("")}
    </div>

    <div class="grid grid-2" style="margin-top:16px; align-items:start">
      <div class="card">
        <div class="card-head">
          <span class="stat-ico tint-amber">${icon("bell", 18)}</span>
          <div><h3>${esc(t("alertsTitle"))}</h3><div class="card-sub">${esc(t("alertsSub"))}</div></div>
        </div>
        <div class="card-pad" style="padding-top:8px">
          ${alerts.length ? `<div class="feed">
            ${alerts.slice(0, 7).map((a) => `
              <div class="feed-item row-click" data-go="${a.route}">
                <span class="feed-ico ${a.tint}">${icon(a.icon, 17)}</span>
                <div class="feed-body">
                  <div class="feed-title">${esc(a.title)}</div>
                  <div class="feed-sub">${esc(a.sub)}</div>
                </div>
                <span class="feed-time">${icon("chevR", 15)}</span>
              </div>`).join("")}
          </div>` : `<div class="empty">${icon("check", 34)}<span>${esc(t("noAlerts"))}</span></div>`}
        </div>
      </div>

      <div style="display:flex; flex-direction:column; gap:16px">
        <div class="card">
          <div class="card-head">
            <span class="stat-ico tint-green">${icon("home", 18)}</span>
            <div><h3>${esc(t("todayBySite"))}</h3><div class="card-sub">${esc(APP.todayLabel())}</div></div>
          </div>
          <div class="card-pad" style="padding-top:14px; display:flex; flex-direction:column; gap:14px">
            ${DB.sites.map((s) => {
              const ws = siteWorkers(s.id);
              const present = ws.filter((w) => { const a = DB.attendanceToday[w.id]; return a && (a.state === "in" || a.state === "out"); }).length;
              const pct = ws.length ? Math.round((present / ws.length) * 100) : 0;
              return `
              <div>
                <div class="flex" style="margin-bottom:6px">
                  <strong>${esc(tx(s.name))}</strong>
                  <span class="spacer muted small">${present} ${t("of")} ${ws.length} · ${pct}%</span>
                </div>
                <div class="progress ${pct < 70 ? "warn" : ""}"><i style="width:${pct}%"></i></div>
              </div>`;
            }).join("")}
          </div>
        </div>

        <div class="card card-pad">
          <h3 style="margin-bottom:12px">${esc(t("quickActions"))}</h3>
          <div class="grid grid-2">
            ${qa.slice(0, 4).map((q) => `
              <button class="btn" data-go="${q.route}" style="justify-content:flex-start">${icon(q.ico, 18)} ${esc(q.label)}</button>`).join("")}
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

/* =========================================================
   Attendance
   ========================================================= */
function vAttendance() {
  const tab = APP.state.attTab || (APP.role === "sup" ? "kiosk" : "today");
  const isSup = APP.role === "sup";
  const siteFilter = APP.state.attSite || (isSup ? APP.persona.site : "all");

  const tabs = `
    <div class="seg" role="tablist">
      <button data-atttab="kiosk" class="${tab === "kiosk" ? "on" : ""}">${esc(t("attKiosk"))}</button>
      <button data-atttab="today" class="${tab === "today" ? "on" : ""}">${esc(t("attToday"))}</button>
      <button data-atttab="month" class="${tab === "month" ? "on" : ""}">${esc(t("attMonth"))}</button>
    </div>`;

  const sitePills = `
    <div class="pill-row" style="margin:14px 0 16px">
      ${!isSup ? `<button class="chip ${siteFilter === "all" ? "on" : ""}" data-attsite="all">${esc(t("allSites"))}</button>` : ""}
      ${DB.sites.filter((s) => !isSup || s.id === APP.persona.site).map((s) =>
        `<button class="chip ${siteFilter === s.id ? "on" : ""}" data-attsite="${s.id}">${esc(tx(s.name))}</button>`).join("")}
    </div>`;

  let body = "";
  if (tab === "kiosk") body = attKioskBody(siteFilter === "all" ? "S1" : siteFilter, isSup);
  else if (tab === "today") body = attTodayBody(siteFilter);
  else body = attMonthBody(siteFilter);

  return `
  <div class="view-enter">
    <div class="flex wrap" style="margin-bottom:4px">${tabs}
      <span class="spacer"></span>
      <button class="btn" id="att-export">${icon("download", 17)} ${esc(t("attExport"))}</button>
    </div>
    ${sitePills}
    ${body}
  </div>`;
}

function attKioskBody(siteId, isSup) {
  const site = siteById(siteId);
  const workers = siteWorkers(siteId).filter((w) => !tx(w.role).toLowerCase().includes("super") && !tx(w.role).includes("主管"));
  const sup = siteWorkers(siteId).find((w) => tx(w.role).includes("主管") || tx(w.role).toLowerCase().includes("super"));
  const confirmed = DB.siteConfirmed[siteId];
  return `
  <div class="card card-pad mb-16" style="display:flex; align-items:center; gap:20px; flex-wrap:wrap">
    <div>
      <div class="kiosk-clock" id="kiosk-clock">${timeNow()}</div>
      <div class="muted">${esc(APP.todayLabel())} · ${esc(tx(site.name))}</div>
    </div>
    <span class="spacer"></span>
    <button class="btn ${confirmed ? "" : "btn-success"} btn-lg" id="att-confirm" ${confirmed ? "disabled" : ""}>
      ${icon("check", 20)} ${esc(confirmed ? t("attConfirmed") : t("attConfirmDay"))}
    </button>
  </div>
  <p class="muted small mb-16">${icon("alert", 14)} ${esc(t("attFaceNote"))}</p>
  <div class="kiosk-grid">
    ${workers.map((w) => {
      const a = DB.attendanceToday[w.id] || { state: "none" };
      let stateHtml, action = "";
      if (a.state === "leave") stateHtml = badge(t("attLeave"), "blue");
      else if (a.state === "out") stateHtml = `${badge(t("attDone"), "gray")}<span class="kiosk-time">${a.in} – ${a.out}</span>`;
      else if (a.state === "in") { stateHtml = `${badge(t("attClockedIn", { time: a.in }), "green")}`; action = `<button class="btn btn-sm w-full" data-kiosk-out="${w.id}">${esc(t("attTapOut"))}</button>`; }
      else { stateHtml = badge(t("attNotIn"), "amber"); action = `<button class="btn btn-primary btn-sm w-full" data-kiosk-in="${w.id}">${esc(t("attTapIn"))}</button>`; }
      return `
      <div class="kiosk-card ${a.state === "in" || a.state === "out" ? "done" : ""}">
        ${avatarHtml(w, 56)}
        <div>
          <div class="person-name">${esc(w.name)}</div>
          <div class="person-sub">${esc(tx(w.role))}</div>
        </div>
        ${stateHtml}
        ${action}
      </div>`;
    }).join("")}
  </div>
  ${sup ? `<p class="muted small" style="margin-top:16px">${esc(t("roleSupTitle"))}: ${esc(sup.name)}</p>` : ""}`;
}

function attTodayBody(siteFilter) {
  const rows = DB.employees.filter((e) => e.site && (siteFilter === "all" || e.site === siteFilter));
  return `
  <div class="card">
    <div class="table-wrap"><table class="tbl">
      <thead><tr>
        <th>${esc(t("attWorker"))}</th><th>${esc(t("attSite"))}</th>
        <th>${esc(t("attIn"))}</th><th>${esc(t("attOut"))}</th>
        <th class="num">${esc(t("attHours"))}</th><th>${esc(t("attStatus"))}</th>
      </tr></thead>
      <tbody>
        ${rows.map((w) => {
          const a = DB.attendanceToday[w.id] || { state: "none" };
          const hours = a.in && a.out ? calcHours(a.in, a.out) : "—";
          let st;
          if (a.state === "leave") st = badge(t("attLeave"), "blue");
          else if (a.state === "absent") st = badge(t("attAbsent"), "red");
          else if (a.state === "in" || a.state === "out") st = badge(t("attPresent"), "green");
          else st = badge(t("attNotIn"), "amber");
          return `<tr>
            <td>${personCell(w)}</td>
            <td class="small">${esc(tx(siteById(w.site).name))}</td>
            <td class="nowrap">${a.in || "—"}</td>
            <td class="nowrap">${a.out || "—"}</td>
            <td class="num">${hours}</td>
            <td>${st}</td>
          </tr>`;
        }).join("")}
      </tbody>
    </table></div>
  </div>`;
}

function attMonthBody(siteFilter) {
  const rows = DB.employees.filter((e) => e.site && (siteFilter === "all" || e.site === siteFilter));
  const workDays = 16;
  return `
  <div class="card">
    <div class="table-wrap"><table class="tbl">
      <thead><tr>
        <th>${esc(t("attWorker"))}</th>
        <th class="num">${esc(t("attDays"))}</th>
        <th class="num">${esc(t("attOtHours"))}</th>
        <th style="width:34%">${esc(t("attRate"))}</th>
      </tr></thead>
      <tbody>
        ${rows.map((w) => {
          const m = DB.monthAttendance[w.id] || { days: 0, ot: 0 };
          const pct = Math.min(100, Math.round((m.days / workDays) * 100));
          return `<tr>
            <td>${personCell(w)}</td>
            <td class="num strong">${m.days}</td>
            <td class="num">${m.ot}h</td>
            <td><div class="flex"><div class="progress w-full ${pct < 80 ? "warn" : ""}"><i style="width:${pct}%"></i></div><span class="small muted nowrap">${pct}%</span></div></td>
          </tr>`;
        }).join("")}
      </tbody>
    </table></div>
  </div>`;
}

function calcHours(tin, tout) {
  const [h1, m1] = tin.split(":").map(Number);
  const [h2, m2] = tout.split(":").map(Number);
  return Math.max(0, Math.round(((h2 * 60 + m2) - (h1 * 60 + m1)) / 6) / 10 - 1); // minus 1h lunch
}

function wireAttendance(el) {
  el.querySelectorAll("[data-atttab]").forEach((b) =>
    b.addEventListener("click", () => { APP.state.attTab = b.dataset.atttab; APP.render(); }));
  el.querySelectorAll("[data-attsite]").forEach((b) =>
    b.addEventListener("click", () => { APP.state.attSite = b.dataset.attsite; APP.render(); }));
  el.querySelectorAll("[data-kiosk-in]").forEach((b) =>
    b.addEventListener("click", () => {
      const w = empById(b.dataset.kioskIn);
      DB.attendanceToday[w.id] = { state: "in", in: timeNow() };
      toast(t("attInToast", { name: w.name, time: timeNow() }));
      APP.render();
    }));
  el.querySelectorAll("[data-kiosk-out]").forEach((b) =>
    b.addEventListener("click", () => {
      const w = empById(b.dataset.kioskOut);
      const a = DB.attendanceToday[w.id];
      a.state = "out"; a.out = timeNow();
      toast(t("attOutToast", { name: w.name, time: a.out, h: calcHours(a.in, a.out) }));
      APP.render();
    }));
  const confirmBtn = el.querySelector("#att-confirm");
  if (confirmBtn) confirmBtn.addEventListener("click", () => {
    const siteId = (APP.state.attSite && APP.state.attSite !== "all") ? APP.state.attSite : (APP.role === "sup" ? APP.persona.site : "S1");
    DB.siteConfirmed[siteId] = true;
    toast(t("attConfirmToast", { site: tx(siteById(siteId).name) }));
    APP.render();
  });
  const exp = el.querySelector("#att-export");
  if (exp) exp.addEventListener("click", () => {
    const rows = [[t("attWorker"), t("attSite"), t("attIn"), t("attOut"), t("attStatus")]];
    for (const w of DB.employees.filter((e) => e.site)) {
      const a = DB.attendanceToday[w.id] || { state: "none" };
      rows.push([w.name, tx(siteById(w.site).name), a.in || "", a.out || "", a.state]);
    }
    downloadCsv(`attendance-${dOff(0)}.csv`, rows);
    toast(t("attExportToast"));
  });
  // live clock
  const clock = el.querySelector("#kiosk-clock");
  if (clock) APP.clockTimer = setInterval(() => { const c = document.getElementById("kiosk-clock"); if (c) c.textContent = timeNow(); else clearInterval(APP.clockTimer); }, 15000);
}

/* =========================================================
   Employees
   ========================================================= */
function vEmployees() {
  const q = (APP.state.empQuery || "").toLowerCase();
  const typeF = APP.state.empType || "all";
  const rows = DB.employees.filter((e) => {
    if (typeF !== "all" && e.type !== typeF) return false;
    if (!q) return true;
    return e.name.toLowerCase().includes(q) || e.id.toLowerCase().includes(q) ||
      (e.site && tx(siteById(e.site).name).toLowerCase().includes(q));
  });
  return `
  <div class="view-enter">
    <div class="flex wrap mb-16">
      <div class="search-box" style="flex:1; min-width:220px; max-width:380px">
        ${icon("search", 18)}
        <input class="input" id="emp-search" placeholder="${esc(t("empSearch"))}" value="${esc(APP.state.empQuery || "")}">
      </div>
      <div class="seg">
        <button data-emptype="all" class="${typeF === "all" ? "on" : ""}">${esc(t("empAll"))}</button>
        <button data-emptype="local" class="${typeF === "local" ? "on" : ""}">${esc(t("empLocal"))}</button>
        <button data-emptype="foreign" class="${typeF === "foreign" ? "on" : ""}">${esc(t("empForeign"))}</button>
      </div>
      <span class="spacer"></span>
      <button class="btn btn-primary" id="emp-add">${icon("plus", 17)} ${esc(t("empAddEmployee"))}</button>
    </div>
    <div class="card">
      <div class="table-wrap"><table class="tbl">
        <thead><tr>
          <th>${esc(t("empName"))}</th><th>${esc(t("empSite"))}</th><th>${esc(t("empType"))}</th>
          <th class="num">${esc(t("empWage"))}</th><th>${esc(t("empDocs"))}</th><th></th>
        </tr></thead>
        <tbody>
          ${rows.map((e) => {
            const site = e.site ? tx(siteById(e.site).name) : (LANG === "zh" ? "办公室" : "Office");
            const docState = empDocState(e);
            return `<tr class="row-click" data-emp="${e.id}">
              <td>${personCell(e)}</td>
              <td class="small">${esc(site)}</td>
              <td>${e.type === "local" ? badge(t("empLocal"), "gray") : badge(tx(e.nationality || { zh: "外籍", en: "Foreign" }), "blue")}</td>
              <td class="num strong nowrap">RM ${e.wage.toLocaleString()}<span class="muted small">${t(e.wageType === "daily" ? "empPerDay" : "empPerMonth")}</span></td>
              <td>${docState}</td>
              <td>${icon("chevR", 16)}</td>
            </tr>`;
          }).join("")}
        </tbody>
      </table></div>
    </div>
  </div>`;
}

function empDocState(e) {
  if (!e.docs.length) return `<span class="muted small">—</span>`;
  const expired = e.docs.filter((d) => daysUntil(d.exp) < 0).length;
  const soon = e.docs.filter((d) => { const n = daysUntil(d.exp); return n >= 0 && n <= 30; }).length;
  if (expired) return badge(t("empDocsBad", { n: expired }), "red");
  if (soon) return badge(t("empDocsWarn", { n: soon }), "amber");
  return badge(t("empDocsOk"), "green");
}

function openEmpProfile(id) {
  const e = empById(id);
  const kindName = (k) => ({ passport: t("empPassport"), permit: t("empPermit"), cidb: t("empCidb") }[k] || k);
  openModal({
    title: `${esc(t("empProfile"))}`,
    body: `
      <div class="flex" style="gap:16px; margin-bottom:18px">
        ${avatarHtml(e, 62)}
        <div>
          <h3 style="font-size:1.15rem">${esc(e.name)}</h3>
          <div class="muted">${esc(tx(e.role))} · ${e.id}</div>
        </div>
      </div>
      <dl class="kv">
        <dt>${esc(t("empSite"))}</dt><dd>${esc(e.site ? tx(siteById(e.site).name) : (LANG === "zh" ? "办公室" : "Office"))}</dd>
        <dt>${esc(t("empPhone"))}</dt><dd>${esc(e.phone)}</dd>
        <dt>${esc(t("empJoined"))}</dt><dd>${esc(fmtDate(e.joined))}</dd>
        <dt>${esc(t("empWage"))}</dt><dd>RM ${e.wage.toLocaleString()}${t(e.wageType === "daily" ? "empPerDay" : "empPerMonth")}</dd>
        <dt>${esc(t("empBank"))}</dt><dd>Maybank ····${(parseInt(e.id.slice(1)) * 37 % 9000 + 1000)}</dd>
      </dl>
      ${e.docs.length ? `
      <h4 style="margin:18px 0 8px">${esc(t("empDocuments"))}</h4>
      <table class="tbl"><thead><tr><th>${esc(t("docsType"))}</th><th>${esc(t("empExpiry"))}</th><th></th></tr></thead>
      <tbody>${e.docs.map((d) => `<tr>
        <td>${esc(kindName(d.kind))}</td>
        <td class="nowrap">${esc(fmtDate(d.exp))}</td>
        <td>${daysBadge(d.exp)}</td></tr>`).join("")}
      </tbody></table>` : ""}
    `,
    foot: `<button class="btn" data-close="1">${esc(t("close"))}</button>`,
  });
}

function wireEmployees(el) {
  const search = el.querySelector("#emp-search");
  search.addEventListener("input", () => {
    APP.state.empQuery = search.value;
    APP.render();
    const s2 = document.getElementById("emp-search");
    s2.focus(); s2.setSelectionRange(s2.value.length, s2.value.length);
  });
  el.querySelectorAll("[data-emptype]").forEach((b) =>
    b.addEventListener("click", () => { APP.state.empType = b.dataset.emptype; APP.render(); }));
  el.querySelectorAll("[data-emp]").forEach((r) =>
    r.addEventListener("click", () => openEmpProfile(r.dataset.emp)));
  el.querySelector("#emp-add").addEventListener("click", () => toast(t("empAddNote"), "warn"));
}

/* =========================================================
   Approvals (leave / OT / claims)
   ========================================================= */
function vApprovals() {
  const tab = APP.state.apprTab || "pending";
  const list = DB.approvals.filter((a) => tab === "pending" ? a.status === "pending" : a.status !== "pending");
  const kindLabel = (k) => t(k === "leave" ? "apprLeave" : k === "ot" ? "apprOt" : "apprClaim");
  const kindColor = (k) => (k === "leave" ? "blue" : k === "ot" ? "amber" : "green");

  return `
  <div class="view-enter">
    <div class="flex wrap mb-16">
      <div class="seg">
        <button data-apprtab="pending" class="${tab === "pending" ? "on" : ""}">${esc(t("apprPending"))} (${pendingApprovals().length})</button>
        <button data-apprtab="history" class="${tab === "history" ? "on" : ""}">${esc(t("apprHistory"))}</button>
      </div>
      <span class="spacer"></span>
      <button class="btn btn-primary" id="appr-new">${icon("plus", 17)} ${esc(t("apprNew"))}</button>
    </div>
    <div class="card">
      ${list.length ? list.map((a) => {
        const e = empById(a.emp);
        const detail = a.kind === "leave" ? `${fmtDate(a.from)} · ${t("apprDays", { n: a.days })}`
          : a.kind === "ot" ? `${fmtDate(a.from)} · ${t("apprHoursN", { n: a.hours })}`
          : `${fmtDate(a.from)} · ${fmtMoney(a.amount)}`;
        return `
        <div class="appr-row">
          <div style="flex:0 0 auto">${avatarHtml(e, 44)}</div>
          <div class="appr-main">
            <div class="flex" style="gap:8px; margin-bottom:2px">
              <strong>${esc(e.name)}</strong> ${badge(kindLabel(a.kind), kindColor(a.kind))}
            </div>
            <div class="small muted">${esc(detail)}</div>
            <div class="small" style="margin-top:2px">${esc(tx(a.reason))}</div>
          </div>
          ${a.status === "pending" ? `
          <div class="appr-actions">
            <button class="btn btn-success" data-appr-ok="${a.id}">${icon("check", 17)} ${esc(t("apprApprove"))}</button>
            <button class="btn btn-danger-soft" data-appr-no="${a.id}">${icon("x", 16)} ${esc(t("apprReject"))}</button>
          </div>` : `
          <div>${a.status === "approved" ? badge(t("apprApproved"), "green") : badge(t("apprRejected"), "red")}</div>`}
        </div>`;
      }).join("") : `<div class="empty">${icon("check", 36)}<span>${esc(t("apprEmpty"))}</span></div>`}
    </div>
  </div>`;
}

function wireApprovals(el) {
  el.querySelectorAll("[data-apprtab]").forEach((b) =>
    b.addEventListener("click", () => { APP.state.apprTab = b.dataset.apprtab; APP.render(); }));
  const act = (id, ok) => {
    const a = DB.approvals.find((x) => x.id === id);
    a.status = ok ? "approved" : "rejected";
    const e = empById(a.emp);
    const typeName = t(a.kind === "leave" ? "apprLeave" : a.kind === "ot" ? "apprOt" : "apprClaim");
    if (a.kind === "leave" && ok && a.from === dOff(0)) DB.attendanceToday[a.emp] = { state: "leave" };
    toast(t(ok ? "apprApproveToast" : "apprRejectToast", { name: e.name, type: typeName }), ok ? "ok" : "warn");
    APP.render();
  };
  el.querySelectorAll("[data-appr-ok]").forEach((b) => b.addEventListener("click", () => act(b.dataset.apprOk, true)));
  el.querySelectorAll("[data-appr-no]").forEach((b) => b.addEventListener("click", () => act(b.dataset.apprNo, false)));
  el.querySelector("#appr-new").addEventListener("click", openNewRequestModal);
}

function openNewRequestModal() {
  const workers = DB.employees.filter((e) => e.site);
  openModal({
    title: esc(t("apprNew")),
    body: `
      <div class="field"><label>${esc(t("attWorker"))}</label>
        <select class="input" id="nr-emp">${workers.map((w) => `<option value="${w.id}">${esc(w.name)}</option>`).join("")}</select></div>
      <div class="field"><label>${esc(t("apprType"))}</label>
        <select class="input" id="nr-kind">
          <option value="leave">${esc(t("apprLeave"))}</option>
          <option value="ot">${esc(t("apprOt"))}</option>
          <option value="claim">${esc(t("apprClaim"))}</option>
        </select></div>
      <div class="field"><label>${esc(t("apprDate"))}</label>
        <input class="input" type="date" id="nr-date" value="${dOff(1)}"></div>
      <div class="field"><label>${esc(t("apprReason"))}</label>
        <textarea class="input" id="nr-reason" placeholder="…"></textarea></div>
    `,
    foot: `
      <button class="btn" data-close="1">${esc(t("cancel"))}</button>
      <button class="btn btn-primary" id="nr-submit">${esc(t("submit"))}</button>`,
    onOpen(overlay) {
      overlay.querySelector("#nr-submit").addEventListener("click", () => {
        const kind = overlay.querySelector("#nr-kind").value;
        const req = {
          id: "A" + Math.floor(200 + DB.approvals.length),
          kind, emp: overlay.querySelector("#nr-emp").value,
          from: overlay.querySelector("#nr-date").value || dOff(1),
          reason: overlay.querySelector("#nr-reason").value || "—",
          status: "pending",
        };
        if (kind === "leave") req.days = 1;
        else if (kind === "ot") req.hours = 2;
        else req.amount = 50;
        DB.approvals.unshift(req);
        closeModal();
        APP.state.apprTab = "pending";
        toast(t("apprSubmitted"));
        APP.render();
      });
    },
  });
}

/* =========================================================
   Payroll
   ========================================================= */
function vPayroll() {
  const monthName = NOW.toLocaleDateString(LANG === "zh" ? "zh-CN" : "en-MY", { year: "numeric", month: "long" });
  const rows = DB.employees;
  const total = payrollTotal();
  return `
  <div class="view-enter">
    <div class="flex wrap mb-16">
      <div class="card card-pad" style="padding:12px 18px"><strong>${esc(t("payMonth"))}:</strong> <span class="muted">${esc(monthName)}</span></div>
      <span class="spacer"></span>
      <button class="btn" id="pay-export">${icon("download", 17)} ${esc(t("payExport"))}</button>
    </div>
    <p class="muted small mb-16">${icon("alert", 14)} ${esc(t("payAutoNote"))}</p>
    <div class="card">
      <div class="table-wrap"><table class="tbl">
        <thead><tr>
          <th>${esc(t("empName"))}</th>
          <th class="num">${esc(t("payDaysWorked"))}</th>
          <th class="num">${esc(t("payBasic"))}</th>
          <th class="num">${esc(t("payOt"))}</th>
          <th class="num">${esc(t("payDeduct"))}</th>
          <th class="num">${esc(t("payNet"))}</th>
          <th></th>
        </tr></thead>
        <tbody>
          ${rows.map((e) => {
            const p = payrollFor(e);
            const ded = p.epf + p.socso + p.eis;
            return `<tr>
              <td>${personCell(e)}</td>
              <td class="num">${p.att.days}</td>
              <td class="num">${p.basic.toLocaleString("en-MY", { minimumFractionDigits: 2 })}</td>
              <td class="num">${p.otPay.toLocaleString("en-MY", { minimumFractionDigits: 2 })}</td>
              <td class="num muted">${ded ? "−" + ded.toLocaleString("en-MY", { minimumFractionDigits: 2 }) : "—"}</td>
              <td class="num strong">${p.net.toLocaleString("en-MY", { minimumFractionDigits: 2 })}</td>
              <td><button class="btn btn-sm" data-payslip="${e.id}">${icon("eye", 15)} ${esc(t("paySlip"))}</button></td>
            </tr>`;
          }).join("")}
        </tbody>
        <tfoot><tr>
          <td class="strong">${esc(t("payTotalNet"))}</td>
          <td colspan="4"></td>
          <td class="num strong" style="font-size:1.05rem">${esc(fmtMoney(total))}</td>
          <td></td>
        </tr></tfoot>
      </table></div>
    </div>
    <p class="muted small" style="margin-top:14px">${icon("doc", 14)} ${esc(t("payEaNote"))}</p>
  </div>`;
}

function openPayslip(id) {
  const e = empById(id);
  const p = payrollFor(e);
  const monthName = NOW.toLocaleDateString(LANG === "zh" ? "zh-CN" : "en-MY", { year: "numeric", month: "long" });
  const row = (label, val, neg) => `<tr><td>${esc(label)}</td><td class="num">${neg ? "−" : ""}${val.toLocaleString("en-MY", { minimumFractionDigits: 2 })}</td></tr>`;
  openModal({
    title: `${esc(t("paySlip"))} — ${esc(e.name)}`,
    body: `
    <div class="payslip print-area">
      <div class="payslip-head">
        <div>
          <strong style="font-size:1.05rem">LSH GLOBAL ENTERPRISE SDN BHD</strong><br>
          <span class="muted small">29-3-11, Golden Triangle, Jalan Paya Terubong, 11900 Bayan Lepas, Penang</span>
        </div>
        <div class="right small">
          <strong>${esc(t("paySlip"))}</strong><br>${esc(monthName)}
        </div>
      </div>
      <dl class="kv" style="margin-bottom:14px">
        <dt>${esc(t("payEmployee"))}</dt><dd>${esc(e.name)} (${e.id})</dd>
        <dt>${esc(t("empRole"))}</dt><dd>${esc(tx(e.role))}</dd>
        <dt>${esc(t("payPeriod"))}</dt><dd>${esc(monthName)}</dd>
        <dt>${esc(t("payDaysWorked"))}</dt><dd>${p.att.days} ${LANG === "zh" ? "天" : "days"} · OT ${p.att.ot}h</dd>
      </dl>
      <table>
        ${row(t("payBasic"), p.basic)}
        ${row(t("payOt") + ` (1.5×)`, p.otPay)}
        ${p.allowance ? row(t("payAllowance"), p.allowance) : ""}
        ${row(t("payGross"), p.gross)}
        ${p.epf ? row(t("payEpf") + " (11%)", p.epf, true) : ""}
        ${p.socso ? row(t("paySocso"), p.socso, true) : ""}
        ${p.eis ? row(t("payEis"), p.eis, true) : ""}
        <tr class="total-row"><td>${esc(t("payNet"))}</td><td class="num">RM ${p.net.toLocaleString("en-MY", { minimumFractionDigits: 2 })}</td></tr>
      </table>
    </div>`,
    foot: `
      <button class="btn" data-close="1">${esc(t("close"))}</button>
      <button class="btn btn-primary" onclick="window.print()">${icon("print", 17)} ${esc(t("payPrint"))}</button>`,
  });
}

function wirePayroll(el) {
  el.querySelectorAll("[data-payslip]").forEach((b) =>
    b.addEventListener("click", () => openPayslip(b.dataset.payslip)));
  el.querySelector("#pay-export").addEventListener("click", () => {
    const rows = [[t("empName"), t("payDaysWorked"), t("payBasic"), t("payOt"), t("payEpf"), t("paySocso"), t("payEis"), t("payNet")]];
    for (const e of DB.employees) {
      const p = payrollFor(e);
      rows.push([e.name, p.att.days, p.basic, p.otPay, p.epf, p.socso, p.eis, p.net]);
    }
    downloadCsv(`payroll-${NOW.getFullYear()}-${String(NOW.getMonth() + 1).padStart(2, "0")}.csv`, rows);
    toast(t("attExportToast"));
  });
}

/* =========================================================
   Purchasing
   ========================================================= */
function vPurchasing() {
  const tab = APP.state.purTab || "requests";
  return `
  <div class="view-enter">
    <div class="flex wrap mb-16">
      <div class="seg">
        <button data-purtab="requests" class="${tab === "requests" ? "on" : ""}">${esc(t("purRequests"))}</button>
        <button data-purtab="stock" class="${tab === "stock" ? "on" : ""}">${esc(t("purStock"))}</button>
        <button data-purtab="suppliers" class="${tab === "suppliers" ? "on" : ""}">${esc(t("purSuppliers"))}</button>
      </div>
      <span class="spacer"></span>
      <button class="btn btn-primary" id="pur-new">${icon("plus", 17)} ${esc(t("purNewRequest"))}</button>
    </div>
    ${tab === "requests" ? purRequestsBody() : tab === "stock" ? purStockBody() : purSuppliersBody()}
  </div>`;
}

function purRequestsBody() {
  return `
  <div class="card">
    <div class="table-wrap"><table class="tbl">
      <thead><tr>
        <th>ID</th><th>${esc(t("purMaterial"))}</th><th class="num">${esc(t("purQty"))}</th>
        <th>${esc(t("purForSite"))}</th><th>${esc(t("purReqBy"))}</th>
        <th class="num">${esc(t("purAmountRm"))}</th><th>${esc(t("purStatus"))}</th><th>${esc(t("action"))}</th>
      </tr></thead>
      <tbody>
        ${DB.purchases.map((p) => {
          const m = matById(p.material);
          const by = empById(p.by);
          let action = "";
          if (p.status === "pending") action = `<button class="btn btn-success btn-sm" data-pr-approve="${p.id}">${icon("check", 15)} ${esc(t("apprApprove"))}</button>`;
          else if (p.status === "approved") action = `<button class="btn btn-primary btn-sm" data-pr-order="${p.id}">${esc(t("purMakePo"))}</button>`;
          else if (p.status === "delivering") action = `<button class="btn btn-sm" data-pr-deliver="${p.id}">${esc(t("purConfirmDo"))}</button>`;
          else if (p.status === "delivered") action = `<button class="btn btn-sm" data-pr-invoice="${p.id}">${icon("doc", 15)} ${esc(t("purGenInvoice"))}</button>`;
          return `<tr>
            <td class="strong nowrap">${p.id}${p.po ? `<div class="muted small">${p.po}</div>` : ""}</td>
            <td>${esc(tx(m.name))}</td>
            <td class="num">${p.qty.toLocaleString()} ${esc(tx(m.unit))}</td>
            <td class="small">${esc(tx(siteById(p.site).name))}</td>
            <td class="small">${esc(by.name)}</td>
            <td class="num">${p.amount.toLocaleString("en-MY", { minimumFractionDigits: 2 })}</td>
            <td>${statusBadgePR(p.status)}</td>
            <td>${action}</td>
          </tr>`;
        }).join("")}
      </tbody>
    </table></div>
  </div>
  <p class="muted small" style="margin-top:12px">${icon("doc", 14)} ${esc(t("purEInvoiceNote"))}</p>`;
}

function purStockBody() {
  return `
  <div class="card">
    <div class="table-wrap"><table class="tbl">
      <thead><tr>
        <th>${esc(t("purMaterial"))}</th><th class="num">${esc(t("purInStock"))}</th>
        <th class="num">${esc(t("purMinStock"))}</th><th style="width:30%">${esc(t("status"))}</th>
      </tr></thead>
      <tbody>
        ${DB.materials.map((m) => {
          const pct = Math.min(100, Math.round((m.stock / (m.min * 2)) * 100));
          const low = m.stock < m.min;
          return `<tr>
            <td class="strong">${esc(tx(m.name))}</td>
            <td class="num">${m.stock.toLocaleString()} ${esc(tx(m.unit))}</td>
            <td class="num muted">${m.min.toLocaleString()}</td>
            <td><div class="flex">
              <div class="progress w-full ${low ? "bad" : pct < 60 ? "warn" : ""}"><i style="width:${Math.max(6, pct)}%"></i></div>
              ${low ? badge(t("purStockLow"), "red") : badge(t("purStockOk"), "green")}
            </div></td>
          </tr>`;
        }).join("")}
      </tbody>
    </table></div>
  </div>`;
}

function purSuppliersBody() {
  return `
  <div class="grid grid-2">
    ${DB.suppliers.map((s) => `
      <div class="card card-pad">
        <div class="flex" style="margin-bottom:10px">
          <span class="stat-ico tint-blue">${icon("box", 17)}</span>
          <strong>${esc(s.name)}</strong>
        </div>
        <dl class="kv">
          <dt>${esc(t("purContact"))}</dt><dd>${esc(s.contact)}</dd>
          <dt>${esc(t("purTerms"))}</dt><dd>${esc(tx(s.terms))}</dd>
          <dt>${esc(t("purOnTime"))}</dt><dd>
            <div class="flex"><div class="progress" style="width:110px"><i style="width:${s.onTime}%"></i></div> ${s.onTime}%</div>
          </dd>
        </dl>
      </div>`).join("")}
  </div>`;
}

function wirePurchasing(el) {
  el.querySelectorAll("[data-purtab]").forEach((b) =>
    b.addEventListener("click", () => { APP.state.purTab = b.dataset.purtab; APP.render(); }));
  el.querySelectorAll("[data-pr-approve]").forEach((b) =>
    b.addEventListener("click", () => {
      const p = DB.purchases.find((x) => x.id === b.dataset.prApprove);
      p.status = "approved";
      toast(t("purApproveToast", { id: p.id }));
      APP.render();
    }));
  el.querySelectorAll("[data-pr-order]").forEach((b) =>
    b.addEventListener("click", () => {
      const p = DB.purchases.find((x) => x.id === b.dataset.prOrder);
      p.status = "ordered";
      p.po = "PO-" + (1175 + DB.purchases.filter((x) => x.po).length);
      toast(t("purOrderToast", { po: p.po }));
      APP.render();
    }));
  el.querySelectorAll("[data-pr-deliver]").forEach((b) =>
    b.addEventListener("click", () => {
      const p = DB.purchases.find((x) => x.id === b.dataset.prDeliver);
      p.status = "delivered";
      p.deliveredOn = dOff(0);
      const d = DB.deliveries.find((x) => x.pr === p.id);
      if (d) { d.status = "arrived"; d.arrivedAt = timeNow(); d.doNo = "DO-" + (88710 + Math.floor(p.amount % 90)); }
      toast(t("purDeliveredToast", { id: p.id }));
      APP.render();
    }));
  el.querySelectorAll("[data-pr-invoice]").forEach((b) =>
    b.addEventListener("click", () => openInvoice(b.dataset.prInvoice)));
  el.querySelector("#pur-new").addEventListener("click", openNewPrModal);
}

function openInvoice(prId) {
  const p = DB.purchases.find((x) => x.id === prId);
  const m = matById(p.material);
  const sp = supById(p.supplier);
  const sst = Math.round(p.amount * 0.08 * 100) / 100;
  openModal({
    title: esc(t("purEInvoice")),
    body: `
    <div class="payslip print-area">
      <div class="payslip-head">
        <div>
          <strong style="font-size:1.05rem">${esc(sp.name)}</strong><br>
          <span class="muted small">e-Invoice · LHDN MyInvois (${esc(t("demoOnly"))})</span>
        </div>
        <div class="right small"><strong>INV-${p.id.replace("PR-", "")}</strong><br>${esc(fmtDate(dOff(0)))}</div>
      </div>
      <dl class="kv" style="margin-bottom:14px">
        <dt>Bill to</dt><dd>LSH GLOBAL ENTERPRISE SDN BHD</dd>
        <dt>TIN</dt><dd>C2396711908</dd>
        <dt>${esc(t("purForSite"))}</dt><dd>${esc(tx(siteById(p.site).name))}</dd>
        <dt>DO</dt><dd>${esc((DB.deliveries.find((x) => x.pr === p.id) || {}).doNo || "DO-88712")}</dd>
      </dl>
      <table>
        <tr><td>${esc(tx(m.name))} × ${p.qty.toLocaleString()} ${esc(tx(m.unit))}</td><td class="num">${p.amount.toLocaleString("en-MY", { minimumFractionDigits: 2 })}</td></tr>
        <tr><td>SST 8%</td><td class="num">${sst.toLocaleString("en-MY", { minimumFractionDigits: 2 })}</td></tr>
        <tr class="total-row"><td>${esc(t("total"))}</td><td class="num">RM ${(p.amount + sst).toLocaleString("en-MY", { minimumFractionDigits: 2 })}</td></tr>
      </table>
    </div>`,
    foot: `
      <button class="btn" data-close="1">${esc(t("close"))}</button>
      <button class="btn btn-primary" onclick="window.print()">${icon("print", 17)} ${esc(t("payPrint"))}</button>`,
  });
}

function openNewPrModal() {
  openModal({
    title: esc(t("purNewRequest")),
    body: `
      <div class="field"><label>${esc(t("purSelectMaterial"))}</label>
        <select class="input" id="pr-mat">${DB.materials.map((m) => `<option value="${m.id}">${esc(tx(m.name))}</option>`).join("")}</select></div>
      <div class="field"><label>${esc(t("purQty"))}</label>
        <input class="input" type="number" id="pr-qty" value="100" min="1"></div>
      <div class="field"><label>${esc(t("purForSite"))}</label>
        <select class="input" id="pr-site">${DB.sites.map((s) => `<option value="${s.id}">${esc(tx(s.name))}</option>`).join("")}</select></div>
      <div class="field"><label>${esc(t("purSupplier"))}</label>
        <select class="input" id="pr-sup">${DB.suppliers.map((s) => `<option value="${s.id}">${esc(s.name)}</option>`).join("")}</select></div>
    `,
    foot: `
      <button class="btn" data-close="1">${esc(t("cancel"))}</button>
      <button class="btn btn-primary" id="pr-submit">${esc(t("submit"))}</button>`,
    onOpen(overlay) {
      overlay.querySelector("#pr-submit").addEventListener("click", () => {
        const matId = overlay.querySelector("#pr-mat").value;
        const qty = Math.max(1, parseInt(overlay.querySelector("#pr-qty").value) || 1);
        const m = matById(matId);
        DB.purchases.unshift({
          id: "PR-" + (2609 + DB.purchases.length - 7),
          material: matId, qty,
          site: overlay.querySelector("#pr-site").value,
          by: APP.persona.empId || "E003",
          date: dOff(0), status: "pending",
          supplier: overlay.querySelector("#pr-sup").value,
          amount: Math.round(qty * m.price * 100) / 100,
        });
        closeModal();
        APP.state.purTab = "requests";
        toast(t("purReqSubmitted"));
        APP.render();
      });
    },
  });
}

/* =========================================================
   Logistics
   ========================================================= */
function vLogistics() {
  return `
  <div class="view-enter">
    <p class="muted small mb-16">${icon("phone", 14)} ${esc(t("logWaNote"))}</p>
    <div class="card mb-16">
      <div class="card-head">
        <span class="stat-ico tint-blue">${icon("truck", 18)}</span>
        <div><h3>${esc(t("logToday"))}</h3><div class="card-sub">${esc(APP.todayLabel())}</div></div>
      </div>
      ${DB.deliveries.map((d) => {
        const sp = supById(d.supplier);
        const pr = DB.purchases.find((x) => x.id === d.pr);
        const m = pr ? matById(pr.material) : null;
        let st, extra = "";
        if (d.status === "arrived") st = badge(`${t("logArrived")} ${d.arrivedAt}`, "green");
        else if (d.status === "late") { st = badge(`${t("logLate")} ${d.lateMin} min`, "red"); extra = d.waSent ? `<span class="badge b-blue plain">${icon("phone", 12)} ${esc(t("logWaSent"))}</span>` : ""; }
        else st = badge(t("logOnWay"), "amber");
        return `
        <div class="appr-row">
          <span class="stat-ico ${d.status === "late" ? "tint-red" : d.status === "arrived" ? "tint-green" : "tint-amber"}">${icon("truck", 17)}</span>
          <div class="appr-main">
            <div class="flex" style="gap:8px"><strong>${esc(sp.name)}</strong>${st}${extra}</div>
            <div class="small muted">${m ? esc(tx(m.name)) + " → " : ""}${esc(tx(siteById(d.site).name))} · ${esc(t("logEta"))} ${d.eta}${d.doNo ? " · " + d.doNo : ""}</div>
          </div>
          ${d.status !== "arrived" ? `<button class="btn btn-success btn-sm" data-del-arrive="${d.id}">${icon("check", 15)} ${esc(t("logMarkArrived"))}</button>` : ""}
        </div>`;
      }).join("")}
    </div>
    <div class="card card-pad">
      <div class="flex" style="margin-bottom:6px">
        <span class="stat-ico tint-green">${icon("doc", 17)}</span>
        <strong>${esc(t("logDo"))}</strong>
      </div>
      <p class="muted small">${esc(t("logDoSubmit"))}</p>
    </div>
  </div>`;
}

function wireLogistics(el) {
  el.querySelectorAll("[data-del-arrive]").forEach((b) =>
    b.addEventListener("click", () => {
      const d = DB.deliveries.find((x) => x.id === b.dataset.delArrive);
      d.status = "arrived"; d.arrivedAt = timeNow(); d.doNo = d.doNo || "DO-" + (88713 + DB.deliveries.indexOf(d));
      const pr = DB.purchases.find((x) => x.id === d.pr);
      if (pr && pr.status === "delivering") { pr.status = "delivered"; pr.deliveredOn = dOff(0); }
      toast(t("logArrivedToast", { supplier: supById(d.supplier).name, site: tx(siteById(d.site).name) }));
      APP.render();
    }));
}

/* =========================================================
   Fleet & machinery
   ========================================================= */
function vFleet() {
  const tab = APP.state.fleetTab || "map";
  return `
  <div class="view-enter">
    <div class="flex wrap mb-16">
      <div class="seg">
        <button data-fleettab="map" class="${tab === "map" ? "on" : ""}">${esc(t("fleetMap"))}</button>
        <button data-fleettab="booking" class="${tab === "booking" ? "on" : ""}">${esc(t("fleetBooking"))}</button>
        <button data-fleettab="maint" class="${tab === "maint" ? "on" : ""}">${esc(t("fleetMaint"))}</button>
      </div>
    </div>
    ${tab === "map" ? fleetMapBody() : tab === "booking" ? fleetBookingBody() : fleetMaintBody()}
  </div>`;
}

const FLEET_COLORS = { driving: "#33795B", idle: "#C97F1B", parked: "#3E6FA3", offline: "#8A96A3" };

function fleetMapBody() {
  const sel = APP.state.fleetSel;
  const idle = idleVehicles();
  const statusLabel = (v) => v.status === "driving" ? `${t("fleetDriving")} · ${v.speed} km/h`
    : v.status === "idle" ? t("fleetIdleFor", { n: v.idleMin })
    : v.status === "parked" ? t("fleetParked") : t("fleetOffline");
  return `
  ${idle.length ? `
  <div class="card card-pad mb-16" style="background:linear-gradient(180deg,#FFF9EF,#FDF3E2); border-color:#EDD9B4">
    <div class="flex wrap">
      <span class="stat-ico tint-amber">${icon("alert", 18)}</span>
      <div>
        <strong>${esc(t("fleetIdleAlert"))}</strong>
        <div class="small muted">${esc(t("fleetIdleAlertSub", { n: 20 }))}</div>
      </div>
      <span class="spacer"></span>
      ${idle.map((v) => `<button class="chip" data-fleet-sel="${v.plate}">${esc(v.plate)} · ${v.idleMin}min</button>`).join("")}
    </div>
  </div>` : ""}
  <p class="muted small mb-16" style="margin-top:-4px">${icon("pin", 14)} ${esc(t("fleetMapSub"))}</p>
  <div class="grid" style="grid-template-columns: minmax(0,1.6fr) minmax(260px,1fr); align-items:start">
    <div class="map-stage" id="map-stage">
      ${penangMapSvg()}
      ${DB.vehicles.map((v) => `
        <button class="map-pin ${sel === v.plate ? "selected" : ""}" style="left:${v.x}%;top:${v.y}%" data-fleet-sel="${v.plate}" aria-label="${esc(v.plate)}">
          <svg width="30" height="38" viewBox="0 0 30 38">
            <path d="M15 37C15 37 3 22.5 3 13a12 12 0 0 1 24 0c0 9.5-12 24-12 24z" fill="${FLEET_COLORS[v.status]}" stroke="#fff" stroke-width="2"/>
            <circle cx="15" cy="13" r="5" fill="#fff"/>
          </svg>
          <span class="plate">${esc(v.plate)}</span>
        </button>`).join("")}
      <div class="map-legend">
        <span><i style="background:${FLEET_COLORS.driving}"></i>${esc(t("fleetDriving"))}</span>
        <span><i style="background:${FLEET_COLORS.idle}"></i>${esc(t("fleetIdle"))}</span>
        <span><i style="background:${FLEET_COLORS.parked}"></i>${esc(t("fleetParked"))}</span>
        <span><i style="background:${FLEET_COLORS.offline}"></i>${esc(t("fleetOffline"))}</span>
      </div>
    </div>
    <div class="card" style="max-height:520px; overflow-y:auto">
      <div class="card-head"><h3>${esc(t("fleetList"))}</h3><span class="spacer card-sub">${DB.vehicles.length} ${esc(t("vehicles"))}</span></div>
      ${DB.vehicles.map((v) => `
        <div class="veh-row ${sel === v.plate ? "selected" : ""}" data-fleet-sel="${v.plate}">
          <span style="width:10px;height:10px;border-radius:50%;background:${FLEET_COLORS[v.status]};flex:0 0 auto"></span>
          <div style="min-width:0">
            <div class="veh-plate">${esc(v.plate)}</div>
            <div class="veh-sub">${esc(tx(v.kind))} · ${esc(statusLabel(v))}</div>
          </div>
          <span class="spacer small muted nowrap">${v.todayKm} km</span>
        </div>`).join("")}
    </div>
  </div>
  ${sel ? fleetDetailCard(DB.vehicles.find((v) => v.plate === sel)) : ""}`;
}

function fleetDetailCard(v) {
  if (!v) return "";
  return `
  <div class="card card-pad" style="margin-top:16px">
    <div class="flex wrap" style="margin-bottom:12px">
      <span class="stat-ico" style="background:${FLEET_COLORS[v.status]}1A; color:${FLEET_COLORS[v.status]}">${icon("truck", 18)}</span>
      <strong style="font-size:1.1rem">${esc(v.plate)}</strong>
      <span class="muted">${esc(tx(v.kind))}</span>
      <span class="spacer"></span>
      ${v.status === "idle" ? `<button class="btn btn-sm" data-fleet-ack="${v.plate}">${icon("phone", 15)} ${esc(t("fleetAlertAck"))}</button>` : ""}
    </div>
    <div class="grid grid-4">
      <div><div class="muted small">${esc(t("fleetSpeed"))}</div><strong>${v.speed} km/h</strong></div>
      <div><div class="muted small">${esc(t("fleetEngine"))}</div><strong>${esc(v.status === "driving" || v.status === "idle" ? t("fleetOn") : t("fleetOff"))}</strong></div>
      <div><div class="muted small">${esc(t("fleetMileage"))}</div><strong>${v.mileage.toLocaleString()} km</strong></div>
      <div><div class="muted small">${esc(t("fleetTodayKm"))}</div><strong>${v.todayKm} km</strong></div>
      <div><div class="muted small">${esc(t("fleetDriver"))}</div><strong>${esc(v.driver)}</strong></div>
      <div style="grid-column: span 3"><div class="muted small">${esc(t("fleetLocation"))}</div><strong>${esc(tx(v.loc))}</strong></div>
    </div>
  </div>`;
}

function penangMapSvg() {
  return `
  <svg class="basemap" viewBox="0 0 100 70" role="img" aria-label="Map">
    <!-- NOTE: pin positions are % of the container; convert to units with unit_y = %*0.7 -->
    <rect width="100" height="70" fill="#C3D9E8"/>
    <!-- mainland (Seberang Perai / Kulim) -->
    <path d="M54 0 L100 0 L100 70 L50 70 Q52 62 51 54 Q50 44 52 34 Q54 22 52 12 Q51 5 54 0 Z" fill="#E7EDDC" stroke="#D3DAC6" stroke-width="0.4"/>
    <!-- penang island (covers pins at y 45-68%) -->
    <path d="M33 27.5 Q26 30.5 24.5 38 Q23.5 47 30 52.5 Q37 56.5 43 53.5 Q48 50 48.5 43.5 Q49.5 35.5 45.5 31.5 Q41 27.5 35.5 27.5 Z" fill="#E7EDDC" stroke="#D3DAC6" stroke-width="0.4"/>
    <!-- bridges -->
    <path d="M48.4 38.5 L52 37.5" stroke="#C9CDBF" stroke-width="0.9" fill="none"/>
    <path d="M44.5 51.5 L51 53" stroke="#C9CDBF" stroke-width="0.9" fill="none"/>
    <!-- roads mainland -->
    <path d="M57 2 Q59 18 56.5 32 Q55 48 58.5 68" stroke="#FFFFFF" stroke-width="1.1" fill="none" opacity="0.9"/>
    <path d="M53 20 Q66 22 77 18 Q88 15 98 18" stroke="#FFFFFF" stroke-width="0.9" fill="none" opacity="0.9"/>
    <path d="M54 40 Q66 37 75 41 Q85 46 97 44" stroke="#FFFFFF" stroke-width="0.9" fill="none" opacity="0.9"/>
    <!-- roads island -->
    <path d="M34 29.5 Q37 36 36 42 Q35.5 46 40 50.5" stroke="#FFFFFF" stroke-width="0.8" fill="none" opacity="0.9"/>
    <path d="M27 38.5 Q36 40.5 46.5 39.5" stroke="#FFFFFF" stroke-width="0.7" fill="none" opacity="0.9"/>
    <!-- labels -->
    <text x="36.5" y="26" font-size="2.5" fill="#6B7668" font-family="sans-serif">George Town</text>
    <text x="25.5" y="55.5" font-size="2.3" fill="#6B7668" font-family="sans-serif">Bayan Lepas</text>
    <text x="59" y="27" font-size="2.3" fill="#6B7668" font-family="sans-serif">Bukit Mertajam</text>
    <text x="60" y="6.5" font-size="2.3" fill="#6B7668" font-family="sans-serif">Sungai Petani</text>
    <text x="72" y="47.5" font-size="2.3" fill="#6B7668" font-family="sans-serif">Kulim</text>
    <text x="68" y="14.5" font-size="2.2" fill="#6B7668" font-family="sans-serif">Padang Serai</text>
    <text x="7" y="18" font-size="2.2" fill="#7E93A4" font-family="sans-serif" font-style="italic">Straits of Malacca</text>
  </svg>`;
}

function fleetBookingBody() {
  const days = [0, 1, 2, 3, 4].map((n) => dOff(n));
  const dayLabel = (iso) => {
    const [y, m, d] = iso.split("-").map(Number);
    const wd = new Date(y, m - 1, d).toLocaleDateString(LANG === "zh" ? "zh-CN" : "en-MY", { weekday: "short" });
    return `${d}/${m} ${wd}`;
  };
  return `
  <div class="flex wrap mb-16">
    <p class="muted small" style="margin:0">${esc(t("fleetIdleAlertSub", { n: 20 })).split("→")[0]}</p>
    <span class="spacer"></span>
    <button class="btn btn-primary" id="mc-book">${icon("plus", 17)} ${esc(t("fleetBook"))}</button>
  </div>
  <div class="card">
    <div class="table-wrap"><table class="tbl">
      <thead><tr>
        <th>${esc(t("fleetMachine"))}</th>
        ${days.map((d0) => `<th class="nowrap" style="text-align:center">${esc(dayLabel(d0))}</th>`).join("")}
      </tr></thead>
      <tbody>
        ${DB.machines.map((m) => `
          <tr>
            <td class="strong">${esc(tx(m.name))}${m.plate !== "—" ? `<div class="muted small">${esc(m.plate)}</div>` : ""}</td>
            ${days.map((d0) => {
              const b = m.bookings.find((x) => x.date === d0);
              return `<td style="text-align:center">${b
                ? `<span class="badge b-blue plain">${esc(tx(siteById(b.site).name).split(" ")[0])}</span>`
                : `<span class="muted small">·</span>`}</td>`;
            }).join("")}
          </tr>`).join("")}
      </tbody>
    </table></div>
  </div>`;
}

function fleetMaintBody() {
  return `
  <div class="grid grid-2 mb-16">
    ${DB.machines.map((m) => {
      const due = m.hours >= m.nextServiceH;
      const toGo = m.nextServiceH - m.hours;
      return `
      <div class="card card-pad">
        <div class="flex" style="margin-bottom:10px">
          <span class="stat-ico ${due ? "tint-red" : "tint-brand"}">${icon("wrench", 17)}</span>
          <strong>${esc(tx(m.name))}</strong>
          <span class="spacer"></span>
          ${due ? badge(t("fleetServiceDue"), "red") : badge(t("fleetFree"), "green")}
        </div>
        <dl class="kv">
          <dt>${LANG === "zh" ? "使用小时" : "Hours"}</dt><dd>${m.hours.toLocaleString()}h ${t("of")} ${m.nextServiceH.toLocaleString()}h</dd>
          <dt>${esc(t("fleetLastService"))}</dt><dd>${esc(fmtDate(m.lastService))}</dd>
          ${m.roadTax ? `<dt>${esc(t("fleetRoadTax"))}</dt><dd>${esc(fmtDate(m.roadTax))} · ${daysBadge(m.roadTax)}</dd>` : ""}
          ${m.insurance ? `<dt>${esc(t("fleetInsurance"))}</dt><dd>${esc(fmtDate(m.insurance))} · ${daysBadge(m.insurance)}</dd>` : ""}
        </dl>
        ${!due && toGo > 0 ? `<p class="muted small" style="margin-top:8px">${esc(t("fleetKmToService", { n: toGo }).replace("km", "h"))}</p>` : ""}
      </div>`;
    }).join("")}
  </div>
  <div class="card">
    <div class="card-head"><h3>${esc(t("fleetRoadTax"))} · ${esc(t("fleetInsurance"))} — ${LANG === "zh" ? "车辆" : "Vehicles"}</h3></div>
    <div class="table-wrap"><table class="tbl">
      <thead><tr><th>${LANG === "zh" ? "车牌" : "Plate"}</th><th>${esc(t("fleetRoadTax"))}</th><th>${esc(t("fleetInsurance"))}</th><th>${esc(t("fleetNextService"))}</th></tr></thead>
      <tbody>
        ${DB.vehicleAdmin.map((v) => `
          <tr>
            <td class="strong">${esc(v.plate)}</td>
            <td class="nowrap">${esc(fmtDate(v.roadTax))} ${daysBadge(v.roadTax)}</td>
            <td class="nowrap">${esc(fmtDate(v.insurance))} ${daysBadge(v.insurance)}</td>
            <td class="nowrap">${esc(fmtDate(v.nextService))} ${daysBadge(v.nextService)}</td>
          </tr>`).join("")}
      </tbody>
    </table></div>
  </div>`;
}

function wireFleet(el) {
  el.querySelectorAll("[data-fleettab]").forEach((b) =>
    b.addEventListener("click", () => { APP.state.fleetTab = b.dataset.fleettab; APP.render(); }));
  el.querySelectorAll("[data-fleet-sel]").forEach((b) =>
    b.addEventListener("click", () => {
      APP.state.fleetTab = "map";
      APP.state.fleetSel = b.dataset.fleetSel;
      APP.render();
      const d = document.getElementById("map-stage");
      if (d) d.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }));
  el.querySelectorAll("[data-fleet-ack]").forEach((b) =>
    b.addEventListener("click", () => toast(t("fleetAlertAck"))));
  const book = el.querySelector("#mc-book");
  if (book) book.addEventListener("click", openBookingModal);
}

function openBookingModal() {
  openModal({
    title: esc(t("fleetBook")),
    body: `
      <div class="field"><label>${esc(t("fleetMachine"))}</label>
        <select class="input" id="bk-machine">${DB.machines.map((m) => `<option value="${m.id}">${esc(tx(m.name))}</option>`).join("")}</select></div>
      <div class="field"><label>${esc(t("date"))}</label>
        <input class="input" type="date" id="bk-date" value="${dOff(1)}"></div>
      <div class="field"><label>${esc(t("attSite"))}</label>
        <select class="input" id="bk-site">${DB.sites.map((s) => `<option value="${s.id}">${esc(tx(s.name))}</option>`).join("")}</select></div>
      <p class="muted small" id="bk-conflict" style="display:none; color:var(--red)"></p>
    `,
    foot: `
      <button class="btn" data-close="1">${esc(t("cancel"))}</button>
      <button class="btn btn-primary" id="bk-submit">${esc(t("confirm"))}</button>`,
    onOpen(overlay) {
      const check = () => {
        const m = DB.machines.find((x) => x.id === overlay.querySelector("#bk-machine").value);
        const date = overlay.querySelector("#bk-date").value;
        const conflict = m.bookings.find((b) => b.date === date);
        const p = overlay.querySelector("#bk-conflict");
        if (conflict) {
          p.style.display = "block";
          p.textContent = t("fleetConflict", { machine: tx(m.name), site: tx(siteById(conflict.site).name) });
        } else p.style.display = "none";
      };
      overlay.querySelector("#bk-machine").addEventListener("change", check);
      overlay.querySelector("#bk-date").addEventListener("change", check);
      check();
      overlay.querySelector("#bk-submit").addEventListener("click", () => {
        const m = DB.machines.find((x) => x.id === overlay.querySelector("#bk-machine").value);
        const date = overlay.querySelector("#bk-date").value || dOff(1);
        const site = overlay.querySelector("#bk-site").value;
        if (m.bookings.find((b) => b.date === date)) {
          toast(t("fleetConflict", { machine: tx(m.name), site: tx(siteById(m.bookings.find((b) => b.date === date).site).name) }), "warn");
          return;
        }
        m.bookings.push({ date, site });
        closeModal();
        APP.state.fleetTab = "booking";
        toast(t("fleetBooked", { machine: tx(m.name), date: fmtDate(date), site: tx(siteById(site).name) }));
        APP.render();
      });
    },
  });
}

/* =========================================================
   Documents & reminders
   ========================================================= */
function vDocs() {
  const items = allExpiryItems();
  const expired = items.filter((i) => daysUntil(i.exp) < 0);
  const soon = items.filter((i) => { const n = daysUntil(i.exp); return n >= 0 && n <= 30; });
  const later = items.filter((i) => daysUntil(i.exp) > 30).slice(0, 6);
  const catMeta = {
    employee: { key: "docsCatEmployee", ico: "users", tint: "tint-brand" },
    project: { key: "docsCatProject", ico: "folder", tint: "tint-green" },
    supplier: { key: "docsCatSupplier", ico: "box", tint: "tint-amber" },
    machine: { key: "docsCatMachine", ico: "truck", tint: "tint-blue" },
  };
  const section = (title, arr, color) => arr.length ? `
    <h4 style="margin:16px 0 8px; color:var(--${color})">${esc(title)} (${arr.length})</h4>
    <div class="card">
      ${arr.map((i) => `
      <div class="appr-row">
        <div class="appr-main">
          <strong>${esc(i.doc)}</strong> <span class="muted">— ${esc(i.owner)}</span>
          <div class="small muted">${esc(fmtDate(i.exp))}</div>
        </div>
        ${daysBadge(i.exp)}
        <button class="btn btn-sm" data-remind="${esc(i.owner)}|${esc(i.doc)}">${icon("phone", 14)} ${esc(t("docsRemind"))}</button>
      </div>`).join("")}
    </div>` : "";
  return `
  <div class="view-enter">
    <div class="card card-pad mb-16">
      <div class="flex">
        <span class="stat-ico tint-amber">${icon("bell", 18)}</span>
        <div><strong>${esc(t("docsExpiry"))}</strong><div class="small muted">${esc(t("docsExpirySub"))}</div></div>
      </div>
    </div>
    ${section(t("docsExpired"), expired, "red")}
    ${section(t("docsSoon"), soon, "amber")}
    ${section(t("docsLater"), later, "green")}
    <div class="section-title"><h2>${esc(t("docsLibrary"))}</h2></div>
    <div class="grid grid-4">
      ${DB.docLibrary.map((c) => {
        const meta = catMeta[c.cat];
        return `
        <button class="stat" data-doc-cat="${c.cat}">
          <span class="stat-top"><span class="stat-ico ${meta.tint}">${icon(meta.ico, 17)}</span>${esc(t(meta.key))}</span>
          <span class="stat-num">${c.count}<small>${esc(t("docsFiles", { n: "" }).replace(/\d+\s*/, "").trim())}</small></span>
        </button>`;
      }).join("")}
    </div>
  </div>`;
}

function wireDocs(el) {
  el.querySelectorAll("[data-remind]").forEach((b) =>
    b.addEventListener("click", () => {
      const [name, doc] = b.dataset.remind.split("|");
      toast(t("docsRemindToast", { name, doc }));
    }));
  el.querySelectorAll("[data-doc-cat]").forEach((b) =>
    b.addEventListener("click", () => toast(t("demoOnly"), "warn")));
}

/* =========================================================
   Job applications
   ========================================================= */
function vJobs() {
  const stages = [
    { id: "new", label: t("jobsNew"), color: "blue" },
    { id: "reviewing", label: t("jobsReviewing"), color: "amber" },
    { id: "hired", label: t("jobsHired"), color: "green" },
    { id: "declined", label: t("jobsDeclined"), color: "red" },
  ];
  return `
  <div class="view-enter">
    <p class="muted small mb-16">${icon("globe", 14)} ${esc(t("jobsSub"))}</p>
    <div class="card">
      ${DB.applicants.map((a) => {
        const stage = stages.find((s) => s.id === a.stage);
        const next = a.stage === "new" ? "reviewing" : a.stage === "reviewing" ? "hired" : null;
        return `
        <div class="appr-row">
          <span class="avatar" style="background:linear-gradient(160deg,#51606F,#3A4552)">${esc(a.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase())}</span>
          <div class="appr-main">
            <div class="flex" style="gap:8px"><strong>${esc(a.name)}</strong> ${badge(stage.label, stage.color)}</div>
            <div class="small muted">${esc(tx(a.position))} · ${esc(t("jobsExp", { n: a.exp }))} · ${esc(a.phone)}</div>
            <div class="small muted">${esc(t("jobsApplied"))}: ${esc(fmtDate(a.applied))}</div>
          </div>
          ${next ? `<button class="btn btn-sm" data-job-next="${a.id}">${esc(t("jobsMove"))} ${icon("arrowR", 14)}</button>` : ""}
        </div>`;
      }).join("")}
    </div>
  </div>`;
}

function wireJobs(el) {
  el.querySelectorAll("[data-job-next]").forEach((b) =>
    b.addEventListener("click", () => {
      const a = DB.applicants.find((x) => x.id === b.dataset.jobNext);
      a.stage = a.stage === "new" ? "reviewing" : "hired";
      const stageName = t(a.stage === "reviewing" ? "jobsReviewing" : "jobsHired");
      toast(t("jobsMoveToast", { name: a.name, stage: stageName }));
      APP.render();
    }));
}

/* =========================================================
   Settings
   ========================================================= */
function vSettings() {
  const row = (title, sub, control) => `
    <div class="appr-row">
      <div class="appr-main"><strong>${esc(title)}</strong><div class="small muted">${esc(sub)}</div></div>
      ${control}
    </div>`;
  const sw = (id, on) => `
    <label class="switch"><input type="checkbox" id="${id}" ${on ? "checked" : ""}>
    <span class="track"></span><span class="thumb"></span></label>`;
  return `
  <div class="view-enter">
    <div class="card mb-16">
      ${row(t("setLang"), t("setLangSub"), `
        <div class="seg">
          <button data-setlang="zh" class="${LANG === "zh" ? "on" : ""}">中文</button>
          <button data-setlang="en" class="${LANG === "en" ? "on" : ""}">English</button>
        </div>`)}
      ${row(t("setFont"), t("setFontSub"), `
        <div class="seg">
          <button data-setfont="normal" class="${APP.fontSize !== "large" ? "on" : ""}">${esc(t("fontNormal"))}</button>
          <button data-setfont="large" class="${APP.fontSize === "large" ? "on" : ""}">${esc(t("fontLarge"))}</button>
        </div>`)}
    </div>
    <div class="section-title mt-0"><h2>${esc(t("setNotif"))}</h2></div>
    <div class="card mb-16">
      ${row(t("setNotifWa"), t("setNotifWaSub"), sw("set-wa", DB.prefs.waAlerts))}
      ${row(t("setNotifEmail"), t("setNotifEmailSub"), sw("set-email", DB.prefs.emailDigest))}
    </div>
    <div class="section-title mt-0"><h2>${esc(t("setAbout"))}</h2></div>
    <div class="card card-pad">
      <p class="small" style="line-height:1.7">${esc(t("setAboutText"))}</p>
    </div>
  </div>`;
}

function wireSettings(el) {
  el.querySelectorAll("[data-setlang]").forEach((b) =>
    b.addEventListener("click", () => { setLang(b.dataset.setlang); APP.render(); toast(t("setSaved")); }));
  el.querySelectorAll("[data-setfont]").forEach((b) =>
    b.addEventListener("click", () => { APP.setFontSize(b.dataset.setfont); toast(t("setSaved")); }));
  const wa = el.querySelector("#set-wa");
  wa.addEventListener("change", () => { DB.prefs.waAlerts = wa.checked; toast(t("setSaved")); });
  const em = el.querySelector("#set-email");
  em.addEventListener("change", () => { DB.prefs.emailDigest = em.checked; toast(t("setSaved")); });
}

/* =========================================================
   registry
   ========================================================= */
const VIEWS = {
  dashboard: { titleKey: "navDashboard", render: vDashboard, wire: null, icon: "dashboard" },
  attendance: { titleKey: "attTitle", render: vAttendance, wire: wireAttendance, icon: "clock" },
  employees: { titleKey: "empTitle", render: vEmployees, wire: wireEmployees, icon: "users" },
  approvals: { titleKey: "apprTitle", render: vApprovals, wire: wireApprovals, icon: "calendar" },
  payroll: { titleKey: "payTitle", render: vPayroll, wire: wirePayroll, icon: "banknote" },
  purchasing: { titleKey: "purTitle", render: vPurchasing, wire: wirePurchasing, icon: "cart" },
  logistics: { titleKey: "logTitle", render: vLogistics, wire: wireLogistics, icon: "truck" },
  fleet: { titleKey: "fleetTitle", render: vFleet, wire: wireFleet, icon: "crane" },
  docs: { titleKey: "docsTitle", render: vDocs, wire: wireDocs, icon: "folder" },
  jobs: { titleKey: "jobsTitle", render: vJobs, wire: wireJobs, icon: "briefcase" },
  settings: { titleKey: "setTitle", render: vSettings, wire: wireSettings, icon: "gear" },
};
