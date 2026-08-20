# LSH SiteWorks · LSH 工程管理系统

A unified construction-management system demo for **LSH Global Enterprise Sdn Bhd** (Penang) — one website that brings the company's daily paperwork into a single, simple place.

**一站式工程管理系统演示** — 把公司每天的纸上作业，集中到一个简单好用的网站。

## Live demo

Enable **GitHub Pages** for this repository (Settings → Pages → Deploy from branch → `main`, root folder) and the demo is served at:

```
https://kho05.github.io/oh/
```

No build step, no server, no database — plain HTML/CSS/JS, all demo data included.

## What's inside · 功能

| Module 模块 | Details |
| --- | --- |
| 仪表板 Dashboard | Company-wide KPIs, "needs attention" feed, attendance by site |
| 考勤打卡 Attendance | Big-button site roll-call (kiosk) for supervisors, today & monthly views, Excel export, face-recognition device ready |
| 员工资料 Employees | Local & foreign workers, wages, passports / permits / CIDB with expiry badges |
| 请假·加班·报销 Approvals | Leave / OT / claim requests with one-tap approve & reject |
| 工资 Payroll | Auto-calculated from attendance + OT (1.5×), EPF / SOCSO / EIS, printable payslips, Excel export |
| 材料采购 Purchasing | Stock levels with low-stock alerts, PR → approval → PO → delivery → e-Invoice (LHDN MyInvois preview) |
| 送货物流 Deliveries | Delivery schedule, late-delivery WhatsApp alerts, DO photo filing |
| 机械与车辆 Fleet | Live map (linked to the existing BSJ GPS), idle-too-long alerts, machine booking with conflict warnings, service / road tax / insurance reminders |
| 文件与提醒 Documents | Expiry reminder centre for passports, permits, CIDB, insurance, road tax |
| 招聘申请 Jobs | Applications from the company website land in one inbox |

Plus: 中文 / English toggle everywhere, large-font mode for senior colleagues, five role-based logins (Management, HR, Site Supervisor, Purchasing, Store/Machinery).

## Project structure

```
index.html            entry point
assets/css/app.css    design system (light, soft-3D, senior-friendly)
assets/js/i18n.js     简体中文 / English dictionary
assets/js/data.js     realistic demo data (relative dates — demo never goes stale)
assets/js/ui.js       icons, toasts, modals, CSV export
assets/js/views.js    all screens
assets/js/app.js      roles, routing, app shell
```

## Notes

- All data is sample data held in memory; refresh resets the demo.
- The full version would add a backend, face-recognition clock-in devices, the BSJ GPS API, WhatsApp Business API and LHDN MyInvois.
