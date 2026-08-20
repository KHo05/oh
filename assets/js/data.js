/* ============================================================
   LSH SiteWorks — demo dataset
   Realistic sample data for LSH Global Enterprise Sdn Bhd (Penang).
   Dates are generated relative to "today" so the demo stays alive.
   ============================================================ */
"use strict";

const NOW = new Date();

/** ISO date string offset by n days from today */
function dOff(n) {
  const d = new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate() + n);
  const p = (x) => String(x).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/** display date (short) from ISO */
function fmtDate(iso) {
  if (!iso) return "—";
  const [y, m, day] = iso.split("-").map(Number);
  return LANG === "zh" ? `${y}年${m}月${day}日` : `${day}/${m}/${y}`;
}

function fmtMoney(n) {
  return "RM " + n.toLocaleString("en-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function daysUntil(iso) {
  const [y, m, day] = iso.split("-").map(Number);
  const target = new Date(y, m - 1, day);
  const base = new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate());
  return Math.round((target - base) / 86400000);
}

/* ------------------------------------------------------------ */

const DB = {

  sites: [
    { id: "S1", name: { zh: "Taman Cempaka 排屋项目", en: "Taman Cempaka Terrace Housing" }, area: "Bayan Lepas", type: { zh: "建筑", en: "Building" } },
    { id: "S2", name: { zh: "Jalan Relau 道路与排水工程", en: "Jalan Relau Road & Drainage" }, area: "Relau", type: { zh: "道路排水", en: "Road & drainage" } },
    { id: "S3", name: { zh: "Bukit Mertajam 厂房扩建", en: "BM Factory Extension" }, area: "Bukit Mertajam", type: { zh: "建筑", en: "Building" } },
  ],

  employees: [
    // office / management
    { id: "E001", name: "Loh Xin Yi", role: { zh: "行政经理", en: "Admin Manager" }, site: null, type: "local", wageType: "monthly", wage: 6500, phone: "012-476 8819", joined: "2019-03-01", color: "#35577D",
      docs: [{ kind: "cidb", exp: dOff(210) }] },
    { id: "E002", name: "Irish Tan", role: { zh: "人事 / 会计", en: "HR / Accounts" }, site: null, type: "local", wageType: "monthly", wage: 4800, phone: "016-552 3301", joined: "2020-07-15", color: "#8A5A9E",
      docs: [] },
    { id: "E003", name: "Cheah Kok Leong", role: { zh: "采购经理", en: "Purchasing Manager" }, site: null, type: "local", wageType: "monthly", wage: 5200, phone: "012-388 4402", joined: "2018-01-10", color: "#3E6FA3",
      docs: [] },
    // supervisors
    { id: "E010", name: "Ahmad bin Ismail", role: { zh: "工地主管", en: "Site Supervisor" }, site: "S1", type: "local", wageType: "monthly", wage: 4200, phone: "013-770 1256", joined: "2017-06-01", color: "#33795B",
      docs: [{ kind: "cidb", exp: dOff(48) }] },
    { id: "E011", name: "Ong Chee Keong", role: { zh: "工地主管", en: "Site Supervisor" }, site: "S2", type: "local", wageType: "monthly", wage: 4200, phone: "019-448 2210", joined: "2015-02-01", color: "#C97F1B",
      docs: [{ kind: "cidb", exp: dOff(300) }] },
    { id: "E012", name: "Muthu a/l Kumaran", role: { zh: "工地主管", en: "Site Supervisor" }, site: "S3", type: "local", wageType: "monthly", wage: 4000, phone: "017-660 8873", joined: "2021-09-01", color: "#B4513F",
      docs: [{ kind: "cidb", exp: dOff(126) }] },
    // local workers
    { id: "E020", name: "Lim Wei Sheng", role: { zh: "泥水师傅", en: "Mason" }, site: "S1", type: "local", wageType: "daily", wage: 180, phone: "011-2635 7789", joined: "2022-04-11", color: "#51606F",
      docs: [{ kind: "cidb", exp: dOff(-12) }] },
    { id: "E021", name: "Tan Chin Huat", role: { zh: "电工", en: "Electrician" }, site: "S1", type: "local", wageType: "daily", wage: 200, phone: "012-990 4471", joined: "2023-02-20", color: "#2E6B50",
      docs: [{ kind: "cidb", exp: dOff(410) }] },
    { id: "E022", name: "Roslan bin Hashim", role: { zh: "挖掘机操作员", en: "Excavator Operator" }, site: "S2", type: "local", wageType: "daily", wage: 220, phone: "013-208 5566", joined: "2016-08-01", color: "#7A6A2F",
      docs: [{ kind: "cidb", exp: dOff(88) }] },
    // foreign workers
    { id: "E030", name: "Rahman Uddin", role: { zh: "普通工人", en: "General Worker" }, site: "S1", type: "foreign", nationality: { zh: "孟加拉", en: "Bangladesh" }, wageType: "daily", wage: 85, phone: "011-1682 3345", joined: "2023-05-02", color: "#3E6FA3",
      docs: [{ kind: "passport", exp: dOff(24) }, { kind: "permit", exp: dOff(96) }] },
    { id: "E031", name: "Md Karim Hossain", role: { zh: "普通工人", en: "General Worker" }, site: "S2", type: "foreign", nationality: { zh: "孟加拉", en: "Bangladesh" }, wageType: "daily", wage: 85, phone: "011-3355 9082", joined: "2022-11-14", color: "#33795B",
      docs: [{ kind: "passport", exp: dOff(388) }, { kind: "permit", exp: dOff(-5) }] },
    { id: "E032", name: "Aung Ko Min", role: { zh: "钢筋工人", en: "Bar Bender" }, site: "S2", type: "foreign", nationality: { zh: "缅甸", en: "Myanmar" }, wageType: "daily", wage: 95, phone: "011-2740 6618", joined: "2021-03-08", color: "#8A5A9E",
      docs: [{ kind: "passport", exp: dOff(160) }, { kind: "permit", exp: dOff(160) }] },
    { id: "E033", name: "Slamet Riyadi", role: { zh: "木工", en: "Carpenter" }, site: "S3", type: "foreign", nationality: { zh: "印尼", en: "Indonesia" }, wageType: "daily", wage: 100, phone: "011-5901 2247", joined: "2020-01-20", color: "#C97F1B",
      docs: [{ kind: "passport", exp: dOff(452) }, { kind: "permit", exp: dOff(18) }] },
    { id: "E034", name: "Sojib Ahmed", role: { zh: "普通工人", en: "General Worker" }, site: "S3", type: "foreign", nationality: { zh: "孟加拉", en: "Bangladesh" }, wageType: "daily", wage: 85, phone: "011-6118 0954", joined: "2024-02-05", color: "#B4513F",
      docs: [{ kind: "passport", exp: dOff(720) }, { kind: "permit", exp: dOff(255) }] },
  ],

  /* today's attendance — mutable in the demo.
     state: none | in | out | leave | absent  */
  attendanceToday: {
    E010: { state: "in", in: "07:02" },
    E011: { state: "in", in: "06:55" },
    E012: { state: "in", in: "07:15" },
    E020: { state: "in", in: "07:04" },
    E021: { state: "none" },
    E022: { state: "in", in: "06:58" },
    E030: { state: "in", in: "07:03" },
    E031: { state: "leave" },
    E032: { state: "in", in: "07:00" },
    E033: { state: "in", in: "07:12" },
    E034: { state: "none" },
  },

  /* current-month totals (up to yesterday), used by payroll */
  monthAttendance: {
    E010: { days: 16, ot: 6 },
    E011: { days: 16, ot: 4 },
    E012: { days: 15, ot: 8 },
    E020: { days: 15, ot: 10 },
    E021: { days: 14, ot: 2 },
    E022: { days: 16, ot: 12 },
    E030: { days: 16, ot: 14 },
    E031: { days: 13, ot: 6 },
    E032: { days: 15, ot: 9 },
    E033: { days: 16, ot: 11 },
    E034: { days: 12, ot: 4 },
  },

  siteConfirmed: {}, // siteId -> true once supervisor confirms today

  approvals: [
    { id: "A101", kind: "leave", emp: "E031", from: dOff(0), days: 2, reason: { zh: "家人生病，需回乡探望", en: "Family member ill — going back to hometown" }, status: "pending" },
    { id: "A102", kind: "ot", emp: "E022", from: dOff(-1), hours: 3, reason: { zh: "赶排水管铺设进度", en: "Rushing drainage pipe laying" }, status: "pending" },
    { id: "A103", kind: "claim", emp: "E010", from: dOff(-2), amount: 156.80, reason: { zh: "购买工地急用五金（有收据）", en: "Urgent site hardware (receipt attached)" }, status: "pending" },
    { id: "A104", kind: "leave", emp: "E021", from: dOff(3), days: 1, reason: { zh: "陪家人复诊", en: "Accompany family to clinic" }, status: "pending" },
    { id: "A105", kind: "ot", emp: "E032", from: dOff(-3), hours: 2, reason: { zh: "混凝土浇灌加班", en: "Concrete pour overtime" }, status: "approved" },
    { id: "A106", kind: "claim", emp: "E011", from: dOff(-6), amount: 88.00, reason: { zh: "柴油报销", en: "Diesel claim" }, status: "approved" },
    { id: "A107", kind: "leave", emp: "E034", from: dOff(-8), days: 1, reason: { zh: "身体不适", en: "Unwell" }, status: "rejected" },
  ],

  materials: [
    { id: "M1", name: { zh: "水泥 (50kg)", en: "Cement (50kg)" }, unit: { zh: "包", en: "bags" }, stock: 42, min: 100, price: 19.5 },
    { id: "M2", name: { zh: "河沙", en: "River sand" }, unit: { zh: "吨", en: "tonnes" }, stock: 18, min: 10, price: 65 },
    { id: "M3", name: { zh: "碎石 (Batu 3/4)", en: "Aggregate (3/4\")" }, unit: { zh: "吨", en: "tonnes" }, stock: 22, min: 10, price: 58 },
    { id: "M4", name: { zh: "钢筋 Y12", en: "Steel bar Y12" }, unit: { zh: "条", en: "pcs" }, stock: 260, min: 150, price: 34 },
    { id: "M5", name: { zh: "红砖", en: "Clay bricks" }, unit: { zh: "块", en: "pcs" }, stock: 3200, min: 5000, price: 0.42 },
    { id: "M6", name: { zh: "RC 排水管 (900mm)", en: "RC drainage pipe (900mm)" }, unit: { zh: "支", en: "pcs" }, stock: 14, min: 8, price: 310 },
    { id: "M7", name: { zh: "模板夹板", en: "Formwork plywood" }, unit: { zh: "张", en: "sheets" }, stock: 75, min: 60, price: 48 },
  ],

  suppliers: [
    { id: "SP1", name: "Chuan Seng Hardware Sdn Bhd", contact: "Mr. Teoh · 012-433 8821", terms: { zh: "30 天", en: "30 days" }, onTime: 96 },
    { id: "SP2", name: "Penang Mix Concrete Sdn Bhd", contact: "Ms. Yeoh · 016-208 1145", terms: { zh: "货到付款", en: "COD" }, onTime: 88 },
    { id: "SP3", name: "Weld & Steel Trading", contact: "Mr. Gan · 019-556 7702", terms: { zh: "60 天", en: "60 days" }, onTime: 92 },
    { id: "SP4", name: "Sin Hup Lee Building Materials", contact: "Mr. Lau · 013-980 4433", terms: { zh: "30 天", en: "30 days" }, onTime: 84 },
  ],

  purchases: [
    { id: "PR-2608", material: "M1", qty: 200, site: "S1", by: "E010", date: dOff(0), status: "pending", supplier: "SP1", amount: 3900 },
    { id: "PR-2607", material: "M5", qty: 8000, site: "S1", by: "E010", date: dOff(-1), status: "pending", supplier: "SP4", amount: 3360 },
    { id: "PR-2606", material: "M6", qty: 12, site: "S2", by: "E011", date: dOff(-1), status: "approved", supplier: "SP4", amount: 3720 },
    { id: "PR-2605", material: "M4", qty: 300, site: "S3", by: "E012", date: dOff(-2), status: "ordered", po: "PO-1174", supplier: "SP3", amount: 10200 },
    { id: "PR-2604", material: "M2", qty: 15, site: "S2", by: "E011", date: dOff(-3), status: "delivering", po: "PO-1173", supplier: "SP2", amount: 975, eta: "14:30" },
    { id: "PR-2603", material: "M7", qty: 40, site: "S1", by: "E010", date: dOff(-5), status: "delivered", po: "PO-1172", supplier: "SP1", amount: 1920, deliveredOn: dOff(-2) },
    { id: "PR-2602", material: "M3", qty: 20, site: "S3", by: "E012", date: dOff(-7), status: "delivered", po: "PO-1171", supplier: "SP2", amount: 1160, deliveredOn: dOff(-4) },
  ],

  deliveries: [
    { id: "D1", pr: "PR-2604", supplier: "SP2", site: "S2", eta: "14:30", status: "late", lateMin: 40, waSent: true },
    { id: "D2", pr: "PR-2605", material: "M4", supplier: "SP3", site: "S3", eta: "16:00", status: "onway" },
    { id: "D3", pr: "PR-2603", supplier: "SP1", site: "S1", eta: "09:30", status: "arrived", arrivedAt: "09:22", doNo: "DO-88712" },
  ],

  /* fleet — plates mirror the real BSJ GPS account */
  vehicles: [
    { plate: "BPD8819", kind: { zh: "罗里 (10 吨)", en: "Lorry (10t)" }, status: "driving", speed: 47, mileage: 145159, todayKm: 62.4, driver: "Roslan", site: "S2", x: 37, y: 47, loc: { zh: "Jalan Relau 路上", en: "On Jalan Relau" } },
    { plate: "BPX8819", kind: { zh: "罗里 (10 吨)", en: "Lorry (10t)" }, status: "idle", idleMin: 26, speed: 0, mileage: 140970, todayKm: 117.1, driver: "Karim", site: "S1", x: 31, y: 59, loc: { zh: "Bayan Lepas 工业区", en: "Bayan Lepas industrial area" } },
    { plate: "DCX8819", kind: { zh: "泥头车", en: "Tipper truck" }, status: "driving", speed: 32, mileage: 98421, todayKm: 45.0, driver: "Aziz", site: "S2", x: 60, y: 18, loc: { zh: "Kepala Batas 方向", en: "Towards Kepala Batas" } },
    { plate: "DCY8819", kind: { zh: "泥头车", en: "Tipper truck" }, status: "idle", idleMin: 34, speed: 0, mileage: 102885, todayKm: 38.6, driver: "Hafiz", site: "S3", x: 68, y: 48, loc: { zh: "Bukit Mertajam 工地外", en: "Outside BM site" } },
    { plate: "DDA8819", kind: { zh: "罗里 (5 吨)", en: "Lorry (5t)" }, status: "parked", speed: 0, mileage: 76310, todayKm: 21.3, driver: "Wei Sheng", site: "S1", x: 42, y: 63, loc: { zh: "公司仓库", en: "Company yard" } },
    { plate: "PNE8819", kind: { zh: "罗里 (5 吨)", en: "Lorry (5t)" }, status: "parked", speed: 0, mileage: 140970, todayKm: 117.1, driver: "Din", site: "S3", x: 78, y: 58, loc: { zh: "Kulim 附近", en: "Near Kulim" } },
    { plate: "QTQ8819", kind: { zh: "吊车", en: "Mobile crane" }, status: "driving", speed: 18, mileage: 55102, todayKm: 12.7, driver: "Ah Seng", site: "S3", x: 71, y: 28, loc: { zh: "Padang Serai", en: "Padang Serai" } },
    { plate: "KEF8819", kind: { zh: "罗里 (3 吨)", en: "Lorry (3t)" }, status: "parked", speed: 0, mileage: 44780, todayKm: 8.9, driver: "Kumar", site: "S1", x: 45, y: 52, loc: { zh: "Bayan Baru", en: "Bayan Baru" } },
    { plate: "KEK8819", kind: { zh: "小货车", en: "Van" }, status: "offline", speed: 0, mileage: 88450, todayKm: 0, driver: "—", site: null, x: 28, y: 49, loc: { zh: "最后位置：Bayan Lepas", en: "Last seen: Bayan Lepas" } },
    { plate: "MCX8819", kind: { zh: "罗里 (10 吨)", en: "Lorry (10t)" }, status: "parked", speed: 0, mileage: 120344, todayKm: 54.2, driver: "Faizal", site: "S2", x: 62, y: 42, loc: { zh: "Bukit Mertajam", en: "Bukit Mertajam" } },
    { plate: "QM8819C", kind: { zh: "罗里 (1 吨)", en: "Lorry (1t)" }, status: "driving", speed: 3, mileage: 39204, todayKm: 30.5, driver: "Ah Huat", site: "S1", x: 36, y: 66, loc: { zh: "Bayan Lepas", en: "Bayan Lepas" } },
    { plate: "TBU8819", kind: { zh: "小货车", en: "Van" }, status: "offline", speed: 0, mileage: 61220, todayKm: 0, driver: "—", site: null, x: 66, y: 24, loc: { zh: "最后位置：Padang Serai", en: "Last seen: Padang Serai" } },
  ],

  machines: [
    { id: "MC1", name: { zh: "挖掘机 PC200", en: "Excavator PC200" }, plate: "—", hours: 6120, nextServiceH: 6250, lastService: dOff(-34),
      roadTax: null, insurance: dOff(112), bookings: [{ date: dOff(0), site: "S2" }, { date: dOff(1), site: "S2" }, { date: dOff(3), site: "S1" }] },
    { id: "MC2", name: { zh: "小型挖掘机 (Backhoe)", en: "Backhoe JCB 3CX" }, plate: "PGT 771", hours: 4310, nextServiceH: 4300, lastService: dOff(-96),
      roadTax: dOff(41), insurance: dOff(41), bookings: [{ date: dOff(0), site: "S1" }] },
    { id: "MC3", name: { zh: "压路机", en: "Road roller" }, plate: "PHC 2204", hours: 2980, nextServiceH: 3200, lastService: dOff(-20),
      roadTax: dOff(-3), insurance: dOff(203), bookings: [{ date: dOff(2), site: "S2" }] },
    { id: "MC4", name: { zh: "混凝土搅拌机", en: "Concrete mixer" }, plate: "—", hours: 1130, nextServiceH: 1400, lastService: dOff(-61),
      roadTax: null, insurance: dOff(330), bookings: [] },
  ],

  vehicleAdmin: [
    { plate: "BPD8819", roadTax: dOff(22), insurance: dOff(22), nextService: dOff(35) },
    { plate: "BPX8819", roadTax: dOff(140), insurance: dOff(140), nextService: dOff(6) },
    { plate: "DCX8819", roadTax: dOff(-8), insurance: dOff(80), nextService: dOff(48) },
    { plate: "DCY8819", roadTax: dOff(64), insurance: dOff(64), nextService: dOff(90) },
    { plate: "DDA8819", roadTax: dOff(201), insurance: dOff(201), nextService: dOff(122) },
    { plate: "PNE8819", roadTax: dOff(9), insurance: dOff(9), nextService: dOff(60) },
  ],

  companyDocs: [
    { id: "CD1", doc: { zh: "CIDB 承包商执照 (G4)", en: "CIDB contractor licence (G4)" }, owner: { zh: "公司", en: "Company" }, exp: dOff(52) },
    { id: "CD2", doc: { zh: "工地一切险 (CAR) — Taman Cempaka", en: "Contractor All-Risk — Taman Cempaka" }, owner: { zh: "S1 项目", en: "Site S1" }, exp: dOff(146) },
    { id: "CD3", doc: { zh: "SST 注册证书", en: "SST registration" }, owner: { zh: "公司", en: "Company" }, exp: dOff(400) },
  ],

  docLibrary: [
    { cat: "employee", count: 42 },
    { cat: "project", count: 128 },
    { cat: "supplier", count: 36 },
    { cat: "machine", count: 54 },
  ],

  applicants: [
    { id: "J1", name: "Yeap Jun Hao", position: { zh: "现场工程师", en: "Site Engineer" }, exp: 3, phone: "017-882 4451", applied: dOff(-1), stage: "new" },
    { id: "J2", name: "Nurul Aina binti Zaki", position: { zh: "文员", en: "Admin Clerk" }, exp: 2, phone: "013-506 7118", applied: dOff(-2), stage: "new" },
    { id: "J3", name: "Chong Kah Wai", position: { zh: "工地主管", en: "Site Supervisor" }, exp: 8, phone: "012-337 9925", applied: dOff(-5), stage: "reviewing" },
    { id: "J4", name: "Ravi a/l Subramaniam", position: { zh: "罗里司机", en: "Lorry Driver" }, exp: 6, phone: "016-778 3040", applied: dOff(-9), stage: "hired" },
  ],

  prefs: { waAlerts: true, emailDigest: false },
};

/* ---------- lookups ---------- */
function empById(id) { return DB.employees.find((e) => e.id === id); }
function siteById(id) { return DB.sites.find((s) => s.id === id); }
function matById(id) { return DB.materials.find((m) => m.id === id); }
function supById(id) { return DB.suppliers.find((s) => s.id === id); }

/* ---------- derived ---------- */

function siteWorkers(siteId) {
  return DB.employees.filter((e) => e.site === siteId);
}

function attendanceStats() {
  const workers = DB.employees.filter((e) => e.site);
  let present = 0, notIn = 0;
  for (const w of workers) {
    const a = DB.attendanceToday[w.id];
    if (a && (a.state === "in" || a.state === "out")) present++;
    else if (!a || a.state === "none") notIn++;
  }
  return { present, total: workers.length, notIn };
}

function pendingApprovals() { return DB.approvals.filter((a) => a.status === "pending"); }
function pendingPurchases() { return DB.purchases.filter((p) => p.status === "pending"); }
function lowStockMaterials() { return DB.materials.filter((m) => m.stock < m.min); }
function idleVehicles() { return DB.vehicles.filter((v) => v.status === "idle" && v.idleMin >= 20); }
function activeVehicles() { return DB.vehicles.filter((v) => v.status !== "offline"); }

/** every expiring document across the system, sorted by urgency */
function allExpiryItems() {
  const items = [];
  const kindName = (k) => ({
    passport: t("empPassport"), permit: t("empPermit"), cidb: t("empCidb"),
  }[k] || k);
  for (const e of DB.employees) {
    for (const doc of e.docs) {
      items.push({ key: e.id + doc.kind, doc: kindName(doc.kind), owner: e.name, ownerId: e.id, exp: doc.exp, cat: "employee" });
    }
  }
  for (const va of DB.vehicleAdmin) {
    items.push({ key: va.plate + "rt", doc: t("fleetRoadTax"), owner: va.plate, exp: va.roadTax, cat: "machine" });
    items.push({ key: va.plate + "ins", doc: t("fleetInsurance"), owner: va.plate, exp: va.insurance, cat: "machine" });
  }
  for (const m of DB.machines) {
    if (m.roadTax) items.push({ key: m.id + "rt", doc: t("fleetRoadTax"), owner: tx(m.name), exp: m.roadTax, cat: "machine" });
    if (m.insurance) items.push({ key: m.id + "ins", doc: t("fleetInsurance"), owner: tx(m.name), exp: m.insurance, cat: "machine" });
  }
  for (const cd of DB.companyDocs) {
    items.push({ key: cd.id, doc: tx(cd.doc), owner: tx(cd.owner), exp: cd.exp, cat: "project" });
  }
  items.sort((a, b) => daysUntil(a.exp) - daysUntil(b.exp));
  return items;
}

function expiringSoon() { return allExpiryItems().filter((i) => daysUntil(i.exp) <= 30); }
function expiredItems() { return allExpiryItems().filter((i) => daysUntil(i.exp) < 0); }

/** payroll row for one employee, current month */
function payrollFor(emp) {
  const att = DB.monthAttendance[emp.id] || { days: 22, ot: 0 };
  let basic, otPay, allowance = 0;
  if (emp.wageType === "daily") {
    basic = emp.wage * att.days;
    const hourly = emp.wage / 8;
    otPay = Math.round(hourly * 1.5 * att.ot * 100) / 100;
  } else {
    basic = emp.wage;
    const hourly = emp.wage / 26 / 8;
    otPay = Math.round(hourly * 1.5 * att.ot * 100) / 100;
    allowance = emp.site ? 200 : 0;
  }
  const gross = basic + otPay + allowance;
  let epf = 0, socso = 0, eis = 0;
  if (emp.type === "local") {
    epf = Math.round(gross * 0.11 * 100) / 100;
    socso = Math.round(Math.min(gross, 6000) * 0.005 * 100) / 100;
    eis = Math.round(Math.min(gross, 6000) * 0.002 * 100) / 100;
  }
  const net = Math.round((gross - epf - socso - eis) * 100) / 100;
  return { att, basic, otPay, allowance, gross, epf, socso, eis, net };
}

function payrollTotal() {
  return DB.employees.reduce((sum, e) => sum + payrollFor(e).net, 0);
}

/** unified "needs attention" feed for dashboard/notifications */
function buildAlerts() {
  const alerts = [];
  for (const v of idleVehicles()) {
    alerts.push({ icon: "truck", tint: "tint-amber", route: "fleet",
      title: LANG === "zh" ? `${v.plate} 怠速超时（${v.idleMin} 分钟）` : `${v.plate} idling too long (${v.idleMin} min)`,
      sub: tx(v.loc) });
  }
  for (const d of DB.deliveries.filter((x) => x.status === "late")) {
    const sp = supById(d.supplier);
    alerts.push({ icon: "clock", tint: "tint-red", route: "logistics",
      title: LANG === "zh" ? `送货迟到 ${d.lateMin} 分钟 — ${sp.name}` : `Delivery ${d.lateMin} min late — ${sp.name}`,
      sub: (LANG === "zh" ? "送往 " : "To ") + tx(siteById(d.site).name) + (d.waSent ? " · " + t("logWaSent") : "") });
  }
  for (const m of lowStockMaterials()) {
    alerts.push({ icon: "box", tint: "tint-amber", route: "purchasing",
      title: t("purLowAlert", { name: tx(m.name) }),
      sub: `${m.stock} / ${t("purMinStock")} ${m.min} ${tx(m.unit)}` });
  }
  for (const item of expiringSoon().slice(0, 4)) {
    const dl = daysUntil(item.exp);
    alerts.push({ icon: "doc", tint: dl < 0 ? "tint-red" : "tint-blue", route: "docs",
      title: `${item.doc} — ${item.owner}`,
      sub: dl < 0 ? t("docsDaysOver", { n: -dl }) : t("docsDaysLeft", { n: dl }) });
  }
  const nPend = pendingApprovals().length;
  if (nPend > 0) {
    alerts.push({ icon: "check", tint: "tint-brand", route: "approvals",
      title: LANG === "zh" ? `${nPend} 项请假 / 加班 / 报销待审批` : `${nPend} leave / OT / claim requests pending`,
      sub: LANG === "zh" ? "点击处理" : "Click to review" });
  }
  for (const m of DB.machines.filter((x) => x.hours >= x.nextServiceH)) {
    alerts.push({ icon: "wrench", tint: "tint-red", route: "fleet",
      title: (LANG === "zh" ? "保养到期 — " : "Service due — ") + tx(m.name),
      sub: `${m.hours}h ≥ ${m.nextServiceH}h` });
  }
  return alerts;
}
