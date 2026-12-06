const els = {
  loginCard: document.getElementById("loginCard"),
  panelCard: document.getElementById("panelCard"),
  adminActions: document.getElementById("adminActions"),
  adminLoginForm: document.getElementById("adminLoginForm"),
  adminEmail: document.getElementById("adminEmail"),
  adminPassword: document.getElementById("adminPassword"),
  adminPasswordForm: document.getElementById("adminPasswordForm"),
  adminCurrentPassword: document.getElementById("adminCurrentPassword"),
  adminNewPassword: document.getElementById("adminNewPassword"),
  adminConfirmPassword: document.getElementById("adminConfirmPassword"),
  ownerPasswordNote: document.getElementById("ownerPasswordNote"),
  dashboardFilterForm: document.getElementById("dashboardFilterForm"),
  dashboardDateFrom: document.getElementById("dashboardDateFrom"),
  dashboardDateTo: document.getElementById("dashboardDateTo"),
  dashboardStatus: document.getElementById("dashboardStatus"),
  dashboardCategory: document.getElementById("dashboardCategory"),
  kpiWrap: document.getElementById("kpiWrap"),
  topProducts: document.getElementById("topProducts"),
  lowStockList: document.getElementById("lowStockList"),
  trendChart: document.getElementById("trendChart"),
  orderFilterForm: document.getElementById("orderFilterForm"),
  orderDateFrom: document.getElementById("orderDateFrom"),
  orderDateTo: document.getElementById("orderDateTo"),
  orderStatus: document.getElementById("orderStatus"),
  orderCategory: document.getElementById("orderCategory"),
  newOrderAlerts: document.getElementById("newOrderAlerts"),
  deliveryAgentsList: document.getElementById("deliveryAgentsList"),
  unassignedDeliveryList: document.getElementById("unassignedDeliveryList"),
  deliveryAssignForm: document.getElementById("deliveryAssignForm"),
  deliveryOrderSelect: document.getElementById("deliveryOrderSelect"),
  deliveryAgentSelect: document.getElementById("deliveryAgentSelect"),
  myDeliveriesWrap: document.getElementById("myDeliveriesWrap"),
  complaintFilterForm: document.getElementById("complaintFilterForm"),
  complaintStatus: document.getElementById("complaintStatus"),
  complaintsWrap: document.getElementById("complaintsWrap"),
  employeeForm: document.getElementById("employeeForm"),
  employeeName: document.getElementById("employeeName"),
  employeeEmail: document.getElementById("employeeEmail"),
  employeePhone: document.getElementById("employeePhone"),
  employeeDob: document.getElementById("employeeDob"),
  employeeAadhaar: document.getElementById("employeeAadhaar"),
  employeeRole: document.getElementById("employeeRole"),
  employeePassword: document.getElementById("employeePassword"),
  employeePhoto: document.getElementById("employeePhoto"),
  employeePermissions: document.getElementById("employeePermissions"),
  employeeList: document.getElementById("employeeList"),
  manageEmployeeSelect: document.getElementById("manageEmployeeSelect"),
  manageEmployeeForm: document.getElementById("manageEmployeeForm"),
  manageEmployeeName: document.getElementById("manageEmployeeName"),
  manageEmployeeEmail: document.getElementById("manageEmployeeEmail"),
  manageEmployeePhone: document.getElementById("manageEmployeePhone"),
  manageEmployeeDob: document.getElementById("manageEmployeeDob"),
  manageEmployeeRole: document.getElementById("manageEmployeeRole"),
  manageEmployeeActive: document.getElementById("manageEmployeeActive"),
  manageEmployeeAadhaar: document.getElementById("manageEmployeeAadhaar"),
  manageEmployeePassword: document.getElementById("manageEmployeePassword"),
  manageEmployeePhoto: document.getElementById("manageEmployeePhoto"),
  manageEmployeePermissions: document.getElementById("manageEmployeePermissions"),
  deleteEmployeeBtn: document.getElementById("deleteEmployeeBtn"),
  promoForm: document.getElementById("promoForm"),
  promoCode: document.getElementById("promoCode"),
  promoDiscount: document.getElementById("promoDiscount"),
  promoMinOrder: document.getElementById("promoMinOrder"),
  promoMaxUses: document.getElementById("promoMaxUses"),
  promoExpiry: document.getElementById("promoExpiry"),
  promoLive: document.getElementById("promoLive"),
  promoList: document.getElementById("promoList"),
  productForm: document.getElementById("productForm"),
  productName: document.getElementById("productName"),
  productCategory: document.getElementById("productCategory"),
  productPrice: document.getElementById("productPrice"),
  productUnit: document.getElementById("productUnit"),
  productDescription: document.getElementById("productDescription"),
  productStock: document.getElementById("productStock"),
  productFeatured: document.getElementById("productFeatured"),
  productSignatureShowcase: document.getElementById("productSignatureShowcase"),
  productVariants: document.getElementById("productVariants"),
  productImage: document.getElementById("productImage"),
  manageProductSelect: document.getElementById("manageProductSelect"),
  manageProductForm: document.getElementById("manageProductForm"),
  manageName: document.getElementById("manageName"),
  manageCategory: document.getElementById("manageCategory"),
  managePrice: document.getElementById("managePrice"),
  manageUnit: document.getElementById("manageUnit"),
  manageDescription: document.getElementById("manageDescription"),
  manageStock: document.getElementById("manageStock"),
  manageFeatured: document.getElementById("manageFeatured"),
  manageSignatureShowcase: document.getElementById("manageSignatureShowcase"),
  deleteProductBtn: document.getElementById("deleteProductBtn"),
  variantList: document.getElementById("variantList"),
  variantForm: document.getElementById("variantForm"),
  variantName: document.getElementById("variantName"),
  variantPrice: document.getElementById("variantPrice"),
  variantStock: document.getElementById("variantStock"),
  stockControlForm: document.getElementById("stockControlForm"),
  stockProductSelect: document.getElementById("stockProductSelect"),
  stockFlag: document.getElementById("stockFlag"),
  restockQuantity: document.getElementById("restockQuantity"),
  stockVariantWrap: document.getElementById("stockVariantWrap"),
  stockVariantList: document.getElementById("stockVariantList"),
  outOfStockList: document.getElementById("outOfStockList"),
  inventoryAlertForm: document.getElementById("inventoryAlertForm"),
  inventoryAlertThreshold: document.getElementById("inventoryAlertThreshold"),
  inventoryAlertsWrap: document.getElementById("inventoryAlertsWrap"),
  ordersWrap: document.getElementById("ordersWrap"),
  deliverySupervisorKpis: document.getElementById("deliverySupervisorKpis"),
  supervisorAgentsWrap: document.getElementById("supervisorAgentsWrap"),
  supervisorUnassignedWrap: document.getElementById("supervisorUnassignedWrap"),
  supervisorPendingWrap: document.getElementById("supervisorPendingWrap"),
  supervisorCanceledWrap: document.getElementById("supervisorCanceledWrap"),
  toast: document.getElementById("toast")
};

const API_BASE = "";

let adminProducts = [];
let adminEmployees = [];
let adminOrders = [];
let deliveryAgents = [];
let myDeliveries = [];
let currentAdmin = null;
let permissionsCatalog = [];
let isAdminLoginSubmitting = false;
let isAdminPasswordSubmitting = false;
let isEmployeeSubmitting = false;
let isManageEmployeeSubmitting = false;
let isPromoSubmitting = false;
let isProductSubmitting = false;
let isManageProductSubmitting = false;
let isVariantSubmitting = false;
let isStockFlagSubmitting = false;
let isDeliveryAssignSubmitting = false;
let orderPollTimer = null;
let adminIdleTimer = null;
let knownOrderIds = new Set();
let orderPollInitialized = false;
let panelAccordionInitialized = false;
let orderAlerts = [];
const ADMIN_IDLE_TIMEOUT_MS = 10 * 60 * 1000;
const ADMIN_NAV_GROUPS = [
  { key: "sales", label: "Sales" },
  { key: "inventory", label: "Inventory" },
  { key: "delivery", label: "Delivery" },
  { key: "administration", label: "Administration" },
  { key: "support", label: "Support" }
];
let activeAdminGroup = "sales";

async function api(path, options = {}) {
  try {
    const isFormData = options.body instanceof FormData;
    const headers = isFormData
      ? { ...(options.headers || {}) }
      : { "Content-Type": "application/json", ...(options.headers || {}) };

    const res = await fetch(`${API_BASE}${path}`, {
      headers,
      credentials: "same-origin",
      ...options
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      if (res.status === 401 && currentAdmin && String(data.error || "").toLowerCase().includes("authentication")) {
        currentAdmin = null;
        setAdminUI(false);
        toast("Session timed out. Please login again.", { type: "error", persistent: true });
      }
      throw new Error(data.error || "Request failed");
    }
    return data;
  } catch (err) {
    if (err && err.name === "TypeError") {
      throw new Error("Failed to fetch. Ensure backend server is running on http://localhost:3000");
    }
    throw err;
  }
}

function resolveAssetUrl(value) {
  const raw = String(value || "").trim();
  if (!raw) return "";
  if (/^\/api\/(?:admin\/employees|complaints)\/[a-f0-9]{24}\/(?:photo|proof)$/.test(raw)) return raw;
  if (/^https?:\/\//i.test(raw)) return raw;
  return `/resources/${encodeURIComponent(raw)}`;
}

let toastTimer = null;

function toast(msg, options = {}) {
  const persistent = Boolean(options.persistent);
  const type = options.type || "info";
  if (toastTimer) clearTimeout(toastTimer);
  if (els.toast && els.toast.parentElement !== document.body) {
    document.body.appendChild(els.toast);
  }

  els.toast.classList.remove("hidden", "toast-error", "toast-success");
  if (type === "error") els.toast.classList.add("toast-error");
  if (type === "success") els.toast.classList.add("toast-success");

  if (persistent) {
    els.toast.innerHTML = `
      <div class="toast-row">
        <span>${escapeHtml(msg)}</span>
        <button type="button" class="toast-close" aria-label="Close notification">x</button>
      </div>
    `;
    const closeBtn = els.toast.querySelector(".toast-close");
    if (closeBtn) closeBtn.onclick = () => els.toast.classList.add("hidden");
    return;
  }

  els.toast.textContent = msg;
  toastTimer = setTimeout(() => els.toast.classList.add("hidden"), 3000);
}

function setButtonLoading(button, loading, loadingText = "Please wait...") {
  if (!button) return;
  if (loading) {
    button.dataset.originalText = button.innerHTML;
    button.disabled = true;
    button.innerHTML = `<span class="btn-loading"><span class="spinner"></span>${escapeHtml(loadingText)}</span>`;
  } else {
    button.disabled = false;
    if (button.dataset.originalText) button.innerHTML = button.dataset.originalText;
  }
}

function hasPermission(permission) {
  if (!permission) return true;
  if (permission === "delivery_agent") {
    return Boolean(currentAdmin && !currentAdmin.isOwner && Array.isArray(currentAdmin.permissions) && currentAdmin.permissions.includes(permission));
  }
  if (currentAdmin && currentAdmin.isOwner) return true;
  return Boolean(currentAdmin && Array.isArray(currentAdmin.permissions) && currentAdmin.permissions.includes(permission));
}

function hasAnyPermission(permissions) {
  return permissions.some((permission) => hasPermission(permission));
}

function applyPermissionVisibility() {
  document.querySelectorAll("[data-owner-only]").forEach((section) => {
    section.classList.toggle("hidden", !currentAdmin?.isOwner);
  });
  document.querySelectorAll("[data-permission]").forEach((section) => {
    const permission = section.dataset.permission;
    section.classList.toggle("hidden", !hasPermission(permission));
  });
  updateAdminGroupNavigation();
}

function resolveAdminSectionGroup(title, permission) {
  if (["alerts", "dashboard", "orders", "promos"].includes(permission)) return "sales";
  if (["products", "stock", "inventory_alerts"].includes(permission)) return "inventory";
  if (["delivery_assign", "delivery_supervisor", "delivery_agent"].includes(permission)) return "delivery";
  if (permission === "administration" || title === "Account Security") return "administration";
  if (permission === "complaints") return "support";
  return "sales";
}

function updateAdminGroupNavigation() {
  if (!panelAccordionInitialized || !els.panelCard) return;
  const sections = Array.from(document.querySelectorAll("#panelCard > section.card"));
  const nav = document.getElementById("adminGroupNav");
  if (!nav) return;
  const visibleGroups = new Set(
    sections
      .filter((section) => !section.classList.contains("hidden"))
      .map((section) => section.dataset.adminGroup)
      .filter(Boolean)
  );

  if (!visibleGroups.has(activeAdminGroup)) {
    activeAdminGroup = ADMIN_NAV_GROUPS.find((group) => visibleGroups.has(group.key))?.key || "sales";
  }

  nav.querySelectorAll("button[data-admin-group]").forEach((btn) => {
    const group = btn.dataset.adminGroup;
    btn.classList.toggle("active", group === activeAdminGroup);
    btn.classList.toggle("hidden", !visibleGroups.has(group));
  });

  sections.forEach((section) => {
    section.classList.toggle("admin-group-hidden", section.dataset.adminGroup !== activeAdminGroup);
  });

  const activeVisibleSections = sections.filter(
    (section) =>
      section.dataset.adminGroup === activeAdminGroup &&
      !section.classList.contains("hidden") &&
      !section.classList.contains("admin-group-hidden")
  );
  if (activeVisibleSections.length && !activeVisibleSections.some((section) => section.classList.contains("expanded"))) {
    activeVisibleSections[0].classList.add("expanded");
  }
}

function availablePermissionsForRole(role) {
  const selectedRole = String(role || "").trim();
  return permissionsCatalog.filter(({ allowedRoles }) => !allowedRoles || allowedRoles.includes(selectedRole));
}

function renderPermissionCheckboxes(container, selectedPermissions = [], prefix = "perm") {
  if (!container) return;
  const selected = new Set(selectedPermissions);
  const roleSelect = container === els.employeePermissions ? els.employeeRole : container === els.manageEmployeePermissions ? els.manageEmployeeRole : null;
  const permissions = availablePermissionsForRole(roleSelect ? roleSelect.value : "");
  container.innerHTML = permissions
    .map(
      (permission) => `
        <label>
          <input type="checkbox" value="${escapeHtml(permission.key)}" id="${escapeHtml(prefix)}-${escapeHtml(permission.key)}" ${selected.has(permission.key) ? "checked" : ""} />
          <span>${escapeHtml(permission.label)}</span>
        </label>
      `
    )
    .join("");
}

function getCheckedPermissions(container) {
  if (!container) return [];
  return Array.from(container.querySelectorAll("input[type='checkbox']:checked")).map((input) => input.value);
}

function loadOrderAlerts() {
  localStorage.removeItem("myfarms_admin_order_alerts");
  try {
    const raw = sessionStorage.getItem("myfarms_admin_order_alerts");
    const parsed = raw ? JSON.parse(raw) : [];
    orderAlerts = Array.isArray(parsed) ? parsed : [];
  } catch {
    orderAlerts = [];
  }
}

function saveOrderAlerts() {
  sessionStorage.setItem("myfarms_admin_order_alerts", JSON.stringify(orderAlerts));
}

function renderOrderAlerts() {
  if (!els.newOrderAlerts) return;
  if (!orderAlerts.length) {
    els.newOrderAlerts.innerHTML = '<div class="meta">No pending order alerts.</div>';
    return;
  }

  els.newOrderAlerts.innerHTML = orderAlerts
    .map(
      (a) => `
      <article class="item order-alert">
        <div class="row" style="justify-content:space-between;">
          <strong>New Order #${String(a.orderId || "").slice(-6).toUpperCase()}</strong>
          <button type="button" class="alert-close" data-alert-id="${escapeHtml(a.orderId)}">Close</button>
        </div>
        <div class="meta">${new Date(a.createdAt).toLocaleString()}</div>
        <div class="meta">Customer: ${escapeHtml(a.customerName || "N/A")} | Payment: ${escapeHtml(a.paymentMethod || "N/A")}</div>
        <div class="meta">Total: Rs.${Number(a.totalAmount || 0).toFixed(2)}</div>
      </article>
    `
    )
    .join("");

  els.newOrderAlerts.querySelectorAll("button[data-alert-id]").forEach((btn) => {
    btn.onclick = () => {
      const id = btn.dataset.alertId;
      orderAlerts = orderAlerts.filter((a) => a.orderId !== id);
      saveOrderAlerts();
      renderOrderAlerts();
    };
  });
}

function addOrderAlerts(newOrders) {
  const existing = new Set(orderAlerts.map((a) => a.orderId));
  for (const o of newOrders || []) {
    if (!o || !o.id || existing.has(o.id)) continue;
    orderAlerts.unshift({
      orderId: o.id,
      createdAt: o.createdAt || new Date().toISOString(),
      customerName: o.customerName || "",
      paymentMethod: o.paymentMethod || "",
      totalAmount: Number(o.totalAmount || 0)
    });
    existing.add(o.id);
  }
  saveOrderAlerts();
  renderOrderAlerts();
}

async function refreshNewOrderAlerts() {
  if (!hasPermission("alerts")) return;
  const data = await api("/api/admin/orders?status=PLACED");
  const openAlerts = (data.orders || []).map((o) => ({
    orderId: o.id,
    createdAt: o.createdAt || new Date().toISOString(),
    customerName: o.customerName || "",
    paymentMethod: o.paymentMethod || "",
    totalAmount: Number(o.totalAmount || 0)
  }));
  orderAlerts = openAlerts
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 25);
  saveOrderAlerts();
  renderOrderAlerts();
}

function setupPanelAccordion() {
  if (panelAccordionInitialized) return;
  const sections = Array.from(document.querySelectorAll("#panelCard > section.card"));
  if (!sections.length) return;

  sections.forEach((section, idx) => {
    const heading = section.querySelector("h2");
    const title = heading ? heading.textContent.trim() : `Section ${idx + 1}`;
    section.dataset.adminGroup = resolveAdminSectionGroup(title, section.dataset.permission || "");
    if (heading) heading.remove();

    const body = document.createElement("div");
    body.className = "card-body";
    while (section.firstChild) {
      body.appendChild(section.firstChild);
    }
    section.appendChild(body);

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "card-toggle";
    toggle.innerHTML = `<span>${escapeHtml(title)}</span><span class="card-toggle-icon">+</span>`;
    section.insertBefore(toggle, body);

    section.classList.toggle("expanded", idx === 0);
    toggle.onclick = () => {
      const shouldOpen = !section.classList.contains("expanded");
      sections.forEach((s) => s.classList.remove("expanded"));
      if (shouldOpen) section.classList.add("expanded");
    };
  });

  const nav = document.createElement("nav");
  nav.id = "adminGroupNav";
  nav.className = "admin-group-nav";
  nav.setAttribute("aria-label", "Admin tool groups");
  nav.innerHTML = ADMIN_NAV_GROUPS.map(
    (group) => `<button type="button" data-admin-group="${escapeHtml(group.key)}">${escapeHtml(group.label)}</button>`
  ).join("");
  els.panelCard.insertBefore(nav, els.panelCard.firstChild);
  nav.querySelectorAll("button[data-admin-group]").forEach((btn) => {
    btn.onclick = () => {
      activeAdminGroup = btn.dataset.adminGroup;
      sections.forEach((section) => section.classList.remove("expanded"));
      const firstSection = sections.find(
        (section) => section.dataset.adminGroup === activeAdminGroup && !section.classList.contains("hidden")
      );
      if (firstSection) firstSection.classList.add("expanded");
      updateAdminGroupNavigation();
    };
  });

  panelAccordionInitialized = true;
  updateAdminGroupNavigation();
}

function openPanelSectionByContentId(contentId) {
  const body = document.getElementById(contentId);
  if (!body) return;
  const section = body.closest("#panelCard > section.card");
  if (!section) return;
  if (section.dataset.adminGroup) activeAdminGroup = section.dataset.adminGroup;
  updateAdminGroupNavigation();
  const all = Array.from(document.querySelectorAll("#panelCard > section.card"));
  all.forEach((s) => s.classList.remove("expanded"));
  section.classList.add("expanded");
}

function statusLabel(status) {
  if (status === "ASSIGNED") return "Assigned";
  if (status === "ACCEPTED_BY_DELIVERY") return "Accepted by Delivery";
  if (status === "OUT_FOR_DELIVERY") return "Out for Delivery";
  if (status === "ORDER_READY_FOR_PICKUP") return "Order Ready for Pickup";
  if (status === "CANCELED") return "Canceled";
  if (status === "DELIVERED") return "Delivered";
  return status || "Placed";
}

function renderTrendChart(points) {
  if (!points || !points.length) {
    els.trendChart.innerHTML = '<div class="meta">No trend data for selected range.</div>';
    return;
  }

  const width = 680;
  const height = 210;
  const padL = 50;
  const padR = 18;
  const padT = 16;
  const padB = 44;
  const maxY = Math.max(...points.map((p) => Number(p.orders || 0)), 1);
  const minY = 0;

  const coords = points.map((p, i) => {
    const x = padL + (i * (width - padL - padR)) / Math.max(points.length - 1, 1);
    const y = height - padB - ((Number(p.orders || 0) - minY) / (maxY - minY || 1)) * (height - padT - padB);
    return { x, y, date: p.date, orders: Number(p.orders || 0) };
  });

  const polyline = coords.map((c) => `${c.x},${c.y}`).join(" ");
  const dots = coords
    .map(
      (c) =>
        `<circle cx="${escapeHtml(c.x)}" cy="${escapeHtml(c.y)}" r="3.5" fill="#2f6b3f"><title>${escapeHtml(c.date)}: ${escapeHtml(c.orders)} orders</title></circle>`
    )
    .join("");

  const firstDate = points[0].date;
  const lastDate = points[points.length - 1].date;
  const totalOrders = points.reduce((sum, p) => sum + Number(p.orders || 0), 0);

  const yTicks = 4;
  const yAxis = Array.from({ length: yTicks + 1 }, (_, i) => {
    const value = Math.round((maxY * (yTicks - i)) / yTicks);
    const y = padT + ((height - padT - padB) * i) / yTicks;
    return { value, y };
  });
  const yTickLines = yAxis
    .map((t) => `<line x1="${padL}" y1="${t.y}" x2="${width - padR}" y2="${t.y}" stroke="#edf3ea" stroke-width="1" />`)
    .join("");
  const yTickLabels = yAxis
    .map((t) => `<text x="${padL - 8}" y="${t.y + 4}" text-anchor="end" font-size="10" fill="#4e6453">${t.value}</text>`)
    .join("");

  const xTickStep = Math.max(1, Math.floor(points.length / 6));
  const xTicks = coords
    .filter((_, i) => i % xTickStep === 0 || i === coords.length - 1)
    .map((c) => {
      const label = c.date.slice(5);
      return `<text x="${escapeHtml(c.x)}" y="${height - 12}" text-anchor="middle" font-size="10" fill="#4e6453">${escapeHtml(label)}</text>`;
    })
    .join("");

  els.trendChart.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" class="trend-svg" preserveAspectRatio="none" aria-label="Orders trend line chart">
      ${yTickLines}
      <line x1="${padL}" y1="${height - padB}" x2="${width - padR}" y2="${height - padB}" stroke="#cddcc8" stroke-width="1.2" />
      <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${height - padB}" stroke="#cddcc8" stroke-width="1.2" />
      <polyline fill="none" stroke="#2f6b3f" stroke-width="2.5" points="${polyline}" />
      ${dots}
      ${yTickLabels}
      ${xTicks}
      <text x="${width / 2}" y="${height - 2}" text-anchor="middle" font-size="11" fill="#39543f">Time (Date)</text>
      <text x="12" y="${height / 2}" text-anchor="middle" font-size="11" fill="#39543f" transform="rotate(-90 12 ${height / 2})">Orders</text>
    </svg>
    <div class="meta">Range: ${escapeHtml(firstDate)} to ${escapeHtml(lastDate)} | Total Orders: ${escapeHtml(totalOrders)}</div>
  `;
}

function setAdminUI(isAdmin) {
  if (!isAdmin) {
    orderAlerts = [];
    sessionStorage.removeItem("myfarms_admin_order_alerts");
  }
  if (!isAdmin && orderPollTimer) {
    clearInterval(orderPollTimer);
    orderPollTimer = null;
    knownOrderIds = new Set();
    orderPollInitialized = false;
  }
  if (!isAdmin) stopAdminIdleTimer();
  els.loginCard.classList.toggle("hidden", isAdmin);
  els.panelCard.classList.toggle("hidden", !isAdmin);
  if (isAdmin) {
    applyPermissionVisibility();
    if (els.adminPasswordForm) els.adminPasswordForm.classList.toggle("hidden", Boolean(currentAdmin?.isOwner));
    if (els.ownerPasswordNote) els.ownerPasswordNote.classList.toggle("hidden", !currentAdmin?.isOwner);
    renderPermissionCheckboxes(els.employeePermissions, [], "new-employee-perm");
    setupPanelAccordion();
    loadOrderAlerts();
    renderOrderAlerts();
  }
  els.adminActions.innerHTML = isAdmin
    ? `<div class="row"><span class="meta">${escapeHtml(currentAdmin?.name || currentAdmin?.email || "Admin")}${currentAdmin?.role ? ` | ${escapeHtml(currentAdmin.role)}` : ""}</span><button id="logoutBtn" type="button">Logout</button></div>`
    : '<a href="/" style="color:#2f6b3f;text-decoration:none;font-weight:700;">Back to Store</a>';

  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.onclick = async () => {
      await api("/api/admin/logout", { method: "POST" });
      if (orderPollTimer) {
        clearInterval(orderPollTimer);
        orderPollTimer = null;
      }
      knownOrderIds = new Set();
      orderPollInitialized = false;
      currentAdmin = null;
      setAdminUI(false);
      toast("Logged out");
    };
  }
}

async function forceAdminSessionTimeout() {
  try {
    await api("/api/admin/logout", { method: "POST" });
  } catch {
    // Session may already be expired server-side.
  }
  if (orderPollTimer) {
    clearInterval(orderPollTimer);
    orderPollTimer = null;
  }
  knownOrderIds = new Set();
  orderPollInitialized = false;
  currentAdmin = null;
  setAdminUI(false);
  toast("Session timed out. Please login again.", { type: "error", persistent: true });
}

function resetAdminIdleTimer() {
  if (!currentAdmin) return;
  if (adminIdleTimer) clearTimeout(adminIdleTimer);
  adminIdleTimer = setTimeout(forceAdminSessionTimeout, ADMIN_IDLE_TIMEOUT_MS);
}

function stopAdminIdleTimer() {
  if (adminIdleTimer) clearTimeout(adminIdleTimer);
  adminIdleTimer = null;
}

["click", "keydown", "mousemove", "scroll", "touchstart"].forEach((eventName) => {
  window.addEventListener(eventName, resetAdminIdleTimer, { passive: true });
});

function buildDashboardQuery() {
  const params = new URLSearchParams();
  if (els.dashboardDateFrom.value) params.set("dateFrom", els.dashboardDateFrom.value);
  if (els.dashboardDateTo.value) params.set("dateTo", els.dashboardDateTo.value);
  if (els.dashboardStatus.value) params.set("status", els.dashboardStatus.value);
  if (els.dashboardCategory.value.trim()) params.set("category", els.dashboardCategory.value.trim());
  const query = params.toString();
  return query ? `?${query}` : "";
}

function buildOrdersQuery() {
  const params = new URLSearchParams();
  if (els.orderDateFrom.value) params.set("dateFrom", els.orderDateFrom.value);
  if (els.orderDateTo.value) params.set("dateTo", els.orderDateTo.value);
  if (els.orderStatus.value) params.set("status", els.orderStatus.value);
  if (els.orderCategory.value.trim()) params.set("category", els.orderCategory.value.trim());
  const query = params.toString();
  return query ? `?${query}` : "";
}

function buildComplaintsQuery() {
  const params = new URLSearchParams();
  if (els.complaintStatus.value) params.set("status", els.complaintStatus.value);
  const query = params.toString();
  return query ? `?${query}` : "";
}

async function renderDashboard() {
  const data = await api(`/api/admin/dashboard${buildDashboardQuery()}`);
  els.kpiWrap.innerHTML = `
    <div class="kpi"><div class="meta">Today's Sales</div><strong>Rs.${Number(data.kpis.todaySales || 0).toFixed(2)}</strong></div>
    <div class="kpi"><div class="meta">Total Orders</div><strong>${escapeHtml(data.kpis.totalOrders || 0)}</strong></div>
    <div class="kpi"><div class="meta">Total Sales</div><strong>Rs.${Number(data.kpis.totalSales || 0).toFixed(2)}</strong></div>
    <div class="kpi"><div class="meta">Low Stock Items</div><strong>${escapeHtml(data.kpis.lowStockCount || 0)}</strong></div>
  `;
  els.topProducts.innerHTML = (data.topProducts || []).length
    ? data.topProducts.map((p) => `<div class="item"><strong>${escapeHtml(p.name)}</strong><span>Sold: ${escapeHtml(p.soldQty)}</span></div>`).join("")
    : '<div class="meta">No data</div>';
  els.lowStockList.innerHTML = (data.lowStockProducts || []).length
    ? data.lowStockProducts
      .map((p) => `<div class="item"><strong>${escapeHtml(p.name)}</strong><span>${escapeHtml(p.category)} | Stock: ${escapeHtml(p.stock)}</span></div>`)
      .join("")
    : '<div class="meta">No low stock products</div>';
  renderTrendChart(data.orderTrend || []);
}

async function renderOrders() {
  const data = await api(`/api/admin/orders${buildOrdersQuery()}`);
  adminOrders = data.orders || [];
  populateDeliveryAssignmentSelects();
  renderUnassignedDeliveries();
  if (!data.orders.length) {
    els.ordersWrap.innerHTML = '<p class="meta">No orders yet.</p>';
    return;
  }

  els.ordersWrap.innerHTML = data.orders
    .map(
      (o) => `
      <article class="order">
        <div class="row" style="justify-content:space-between;">
          <strong>Order #${o.id.slice(-6).toUpperCase()}</strong>
          <span class="tag">${escapeHtml(statusLabel(o.status))}</span>
        </div>
        <div class="meta">${new Date(o.createdAt).toLocaleString()}</div>
        ${o.modifiedAt ? `<div class="meta"><span class="tag">Modified</span> ${new Date(o.modifiedAt).toLocaleString()}</div>` : ""}
        <div class="meta">Customer: ${escapeHtml(o.customerName)} | ${escapeHtml(o.customerEmail)} | ${escapeHtml(o.customerPhone)}</div>
        <div class="meta">Payment: ${escapeHtml(o.paymentMethod)} | Total: Rs.${Number(o.totalAmount).toFixed(2)}</div>
        <div class="meta">Address: ${escapeHtml(o.deliveryAddress)}</div>
        ${o.delivery && o.delivery.employee ? `
          <div class="meta">
            Delivered By / Assigned To:
            <button type="button" class="link-button" data-delivery-info="${escapeHtml(o.id)}">${escapeHtml(o.delivery.employee.name)}</button>
            ${o.delivery.acceptedAt ? "| Accepted" : "| Waiting for acceptance"}
          </div>
        ` : '<div class="meta">Delivered By / Assigned To: Not assigned</div>'}
        <div class="meta">Items: ${o.items
          .map((it) => `${escapeHtml(it.productName)}${it.variantName ? ` (${escapeHtml(it.variantName)})` : ""} x ${escapeHtml(it.quantity)}`)
          .join(", ")}</div>
        ${o.cancelNote ? `<div class="meta"><strong>Cancel Reason:</strong> ${escapeHtml(o.cancelNote)}</div>` : ""}
        <div class="row" style="margin-top:0.5rem;">
          ${o.paymentMethod === "PICKUP"
          ? `<button type="button" data-id="${escapeHtml(o.id)}" data-status="ORDER_READY_FOR_PICKUP">Order Ready for Pickup</button>`
          : `<button type="button" data-id="${escapeHtml(o.id)}" data-status="OUT_FOR_DELIVERY">Set Out for Delivery</button>`
        }
          <button type="button" data-id="${escapeHtml(o.id)}" data-status="CANCELED">Cancel Order</button>
          <button type="button" data-id="${escapeHtml(o.id)}" data-status="DELIVERED">Set Delivered</button>
        </div>
      </article>
    `
    )
    .join("");

  els.ordersWrap.querySelectorAll("button[data-id]").forEach((btn) => {
    btn.onclick = async () => {
      setButtonLoading(btn, true, "Updating...");
      try {
        const payload = { status: btn.dataset.status };
        if (btn.dataset.status === "CANCELED") {
          const note = window.prompt("Enter cancel reason for customer notification:");
          if (!note || note.trim().length < 3) {
            toast("Cancel reason is required");
            return;
          }
          payload.cancelNote = note.trim();
        }
        await api(`/api/admin/orders/${btn.dataset.id}/status`, {
          method: "POST",
          body: JSON.stringify(payload)
        });
        toast(`Updated: ${statusLabel(btn.dataset.status)}`);
        await Promise.all([refreshOrdersIfAllowed(), refreshDashboardIfAllowed()]);
      } catch (err) {
        toast(err.message);
      } finally {
        setButtonLoading(btn, false);
      }
    };
  });

  els.ordersWrap.querySelectorAll("button[data-delivery-info]").forEach((btn) => {
    btn.onclick = () => {
      const order = adminOrders.find((item) => item.id === btn.dataset.deliveryInfo);
      const employee = order && order.delivery ? order.delivery.employee : null;
      if (!employee) return;
      window.alert([
        `Name: ${employee.name}`,
        `Role: ${employee.role}`,
        `Email: ${employee.email}`,
        `Phone: ${employee.phoneNumber}`,
        `Assigned By: ${order.delivery.assignedBy || "N/A"}`,
        `Assigned At: ${order.delivery.assignedAt ? new Date(order.delivery.assignedAt).toLocaleString() : "N/A"}`,
        `Accepted At: ${order.delivery.acceptedAt ? new Date(order.delivery.acceptedAt).toLocaleString() : "Not accepted yet"}`,
        `Completed At: ${order.delivery.completedAt ? new Date(order.delivery.completedAt).toLocaleString() : "Not completed yet"}`
      ].join("\n"));
    };
  });
}

function populateDeliveryAssignmentSelects() {
  if (!els.deliveryOrderSelect || !els.deliveryAgentSelect) return;

  const assignableOrders = adminOrders.filter((order) => !["DELIVERED", "CANCELED"].includes(order.status) && !order.delivery?.employee);
  const previousOrder = els.deliveryOrderSelect.value;
  const previousAgent = els.deliveryAgentSelect.value;

  els.deliveryOrderSelect.innerHTML = assignableOrders.length
    ? assignableOrders
      .map((order) => `<option value="${escapeHtml(order.id)}">#${order.id.slice(-6).toUpperCase()} | ${escapeHtml(order.customerName)} | ${escapeHtml(statusLabel(order.status))}</option>`)
      .join("")
    : '<option value="">No assignable orders</option>';

  els.deliveryAgentSelect.innerHTML = deliveryAgents.length
    ? deliveryAgents
      .map((agent) => `<option value="${escapeHtml(agent.id)}">${escapeHtml(agent.name)} (${escapeHtml(agent.role)}) - ${escapeHtml(agent.activeDeliveries || 0)} active</option>`)
      .join("")
    : '<option value="">No delivery agents</option>';

  if (assignableOrders.some((order) => order.id === previousOrder)) els.deliveryOrderSelect.value = previousOrder;
  if (deliveryAgents.some((agent) => agent.id === previousAgent)) els.deliveryAgentSelect.value = previousAgent;
}

function renderUnassignedDeliveries() {
  if (!els.unassignedDeliveryList) return;
  const unassigned = adminOrders.filter((order) => !["DELIVERED", "CANCELED"].includes(order.status) && !order.delivery?.employee);
  if (!unassigned.length) {
    els.unassignedDeliveryList.innerHTML = '<div class="meta">No unassigned deliveries right now.</div>';
    return;
  }

  els.unassignedDeliveryList.innerHTML = unassigned
    .map(
      (order) => `
        <article class="item compact-order">
          <div class="row" style="justify-content:space-between;">
            <strong>#${order.id.slice(-6).toUpperCase()}</strong>
            <span class="tag">${escapeHtml(statusLabel(order.status))}</span>
          </div>
          <div class="meta">${escapeHtml(order.customerName)} | ${escapeHtml(order.customerPhone)}</div>
          <div class="meta">Total: Rs.${Number(order.totalAmount || 0).toFixed(2)} | ${new Date(order.createdAt).toLocaleString()}</div>
          <button type="button" data-select-unassigned="${escapeHtml(order.id)}">Select for Assignment</button>
        </article>
      `
    )
    .join("");

  els.unassignedDeliveryList.querySelectorAll("button[data-select-unassigned]").forEach((btn) => {
    btn.onclick = () => {
      els.deliveryOrderSelect.value = btn.dataset.selectUnassigned;
    };
  });
}

async function refreshDeliveryAgents() {
  if (!hasPermission("delivery_assign")) return;
  const data = await api("/api/admin/delivery/agents");
  deliveryAgents = data.agents || [];
  if (els.deliveryAgentsList) {
    els.deliveryAgentsList.innerHTML = deliveryAgents.length
      ? deliveryAgents
        .map(
          (agent) => `
          <div class="item">
            <div class="delivery-agent-card">
              ${agent.employeePhotoPath ? `<img class="employee-photo" src="${escapeHtml(resolveAssetUrl(agent.employeePhotoPath))}" alt="${escapeHtml(agent.name)}" />` : ""}
              <div>
                <strong>${escapeHtml(agent.name)}</strong>
                <div class="meta">${escapeHtml(agent.phoneNumber)}</div>
                <div class="meta">Active deliveries: ${escapeHtml(agent.activeDeliveries || 0)}</div>
                <span class="tag">${agent.active ? "Active" : "Inactive"}</span>
              </div>
            </div>
          </div>
        `
        )
        .join("")
      : '<div class="meta">No active delivery agents. Grant Delivery Agent Portal access to delivery employees.</div>';
  }
  populateDeliveryAssignmentSelects();
}

async function renderMyDeliveries() {
  if (!hasPermission("delivery_agent") || !els.myDeliveriesWrap) return;
  const data = await api("/api/admin/deliveries/my");
  myDeliveries = data.deliveries || [];

  if (!myDeliveries.length) {
    els.myDeliveriesWrap.innerHTML = '<p class="meta">No active deliveries assigned to you.</p>';
    return;
  }

  els.myDeliveriesWrap.innerHTML = myDeliveries
    .map(
      (delivery) => {
        const isClosed = ["DELIVERED", "CANCELED"].includes(delivery.status);
        return `
      <article class="order">
        <div class="row" style="justify-content:space-between;">
          <strong>Order #${delivery.id.slice(-6).toUpperCase()}</strong>
          <span class="tag">${escapeHtml(statusLabel(delivery.status))}</span>
        </div>
        <div class="meta">Assigned By: ${escapeHtml(delivery.deliveryAssignedBy || "Admin")} | ${delivery.deliveryAssignedAt ? new Date(delivery.deliveryAssignedAt).toLocaleString() : "N/A"}</div>
        <div class="meta">Customer: ${escapeHtml(delivery.customerName)} | ${escapeHtml(delivery.customerPhone)}</div>
        <div class="meta">Payment: ${escapeHtml(delivery.paymentMethod)} | Total: Rs.${Number(delivery.totalAmount || 0).toFixed(2)}</div>
        <div class="meta">Address: ${escapeHtml(delivery.deliveryAddress)}</div>
        <div class="meta">Items: ${(delivery.items || [])
          .map((item) => `${escapeHtml(item.productName)}${item.variantName ? ` (${escapeHtml(item.variantName)})` : ""} x ${escapeHtml(item.quantity)}`)
          .join(", ")}</div>
        <div class="row" style="margin-top:0.5rem;">
          ${!delivery.deliveryAcceptedAt && !isClosed ? `<button type="button" data-action="accept-delivery" data-id="${escapeHtml(delivery.id)}">Accept Delivery</button>` : ""}
          ${delivery.deliveryAcceptedAt && !isClosed ? `
            <button type="button" data-action="delivery-out" data-id="${escapeHtml(delivery.id)}">Out for Delivery</button>
            <button type="button" data-action="delivery-cancel" data-id="${escapeHtml(delivery.id)}">Cancel Delivery</button>
            <button type="button" data-action="delivery-delivered" data-id="${escapeHtml(delivery.id)}">Delivered</button>
          ` : ""}
        </div>
      </article>
    `;
      }
    )
    .join("");

  els.myDeliveriesWrap.querySelectorAll("button[data-action]").forEach((btn) => {
    btn.onclick = async () => {
      setButtonLoading(btn, true, "Updating...");
      try {
        if (btn.dataset.action === "accept-delivery") {
          await api(`/api/admin/deliveries/${btn.dataset.id}/accept`, { method: "POST" });
          toast("Delivery accepted");
        } else {
          const status =
            btn.dataset.action === "delivery-out"
              ? "OUT_FOR_DELIVERY"
              : btn.dataset.action === "delivery-delivered"
                ? "DELIVERED"
                : "CANCELED";
          const payload = { status };
          if (status === "CANCELED") {
            const note = window.prompt("Enter cancellation reason for customer notification:");
            if (!note || note.trim().length < 3) {
              toast("Cancel reason is required");
              return;
            }
            payload.cancelNote = note.trim();
          }
          await api(`/api/admin/deliveries/${btn.dataset.id}/status`, {
            method: "POST",
            body: JSON.stringify(payload)
          });
          toast(`Delivery updated: ${statusLabel(status)}`);
        }
        await Promise.all([renderMyDeliveries(), refreshOrdersIfAllowed(), refreshDeliveryAgents(), renderDeliverySupervisorDashboard()]);
      } catch (err) {
        toast(err.message);
      } finally {
        setButtonLoading(btn, false);
      }
    };
  });
}

function startOrderPolling() {
  if (!hasAnyPermission(["orders", "alerts"])) return;
  if (orderPollTimer) clearInterval(orderPollTimer);

  const poll = async () => {
    try {
      const data = await api("/api/admin/orders");
      const latestIds = new Set((data.orders || []).map((o) => o.id));

      if (!orderPollInitialized) {
        knownOrderIds = latestIds;
        orderPollInitialized = true;
        return;
      }

      const newOrders = (data.orders || []).filter((o) => !knownOrderIds.has(o.id));
      const hasNewOrder = newOrders.length > 0;
      knownOrderIds = latestIds;

      if (hasNewOrder) {
        addOrderAlerts(newOrders);
        openPanelSectionByContentId("newOrderAlerts");
        toast(`New order received (${newOrders.length})`, { persistent: true, type: "success" });
        if ("Notification" in window) {
          if (Notification.permission === "granted") {
            new Notification("My Farms Admin", { body: "New order received." });
          } else if (Notification.permission === "default") {
            Notification.requestPermission();
          }
        }
        await Promise.all([refreshOrdersIfAllowed(), refreshDashboardIfAllowed()]);
      }
    } catch {
      // Ignore polling errors
    }
  };

  poll();
  orderPollTimer = setInterval(poll, 20000);
}

async function renderComplaints() {
  const data = await api(`/api/admin/complaints${buildComplaintsQuery()}`);
  if (!data.complaints.length) {
    els.complaintsWrap.innerHTML = '<p class="meta">No complaints found.</p>';
    return;
  }

  els.complaintsWrap.innerHTML = data.complaints
    .map(
      (c) => `
      <article class="order">
        <div class="row" style="justify-content:space-between;">
          <strong>Ticket #${escapeHtml(c.ticketNumber)}</strong>
          <span class="tag">${escapeHtml(c.status)}</span>
        </div>
        <div class="meta">${new Date(c.createdAt).toLocaleString()} | Order ${escapeHtml(c.orderNumber)}</div>
        <div class="meta">Customer: ${escapeHtml(c.customerName)} | ${escapeHtml(c.customerEmail)}</div>
        <div class="meta"><strong>Issue:</strong> ${escapeHtml(c.issue)}</div>
        ${c.proofImagePath ? `<div class="meta"><a href="${escapeHtml(resolveAssetUrl(c.proofImagePath))}" target="_blank" rel="noreferrer">View Proof Photo</a></div>` : ""}
        <div class="meta"><strong>Timeline:</strong> ${(c.timeline || [])
          .map((t) => `${escapeHtml(t.label)} (${new Date(t.at).toLocaleString()})`)
          .join(" -> ")}</div>
        ${c.adminReply ? `<div class="meta"><strong>Last Reply:</strong> ${escapeHtml(c.adminReply)}</div>` : ""}
        ${c.closedAt ? `<div class="meta"><strong>Closed:</strong> ${new Date(c.closedAt).toLocaleString()}</div>` : ""}
        <div class="field" style="margin-top:0.5rem;">
          <label>Reply Message</label>
          <textarea id="reply-${escapeHtml(c.id)}" rows="3" placeholder="Type support reply to customer..."></textarea>
        </div>
        <div class="row">
          <button type="button" data-action="send-reply" data-id="${escapeHtml(c.id)}">Send Reply</button>
          <button type="button" data-action="send-reply-close" data-id="${escapeHtml(c.id)}">Reply + Close</button>
          ${c.status === "OPEN" ? `<button type="button" data-action="close-only" data-id="${escapeHtml(c.id)}">Close Ticket</button>` : ""}
        </div>
      </article>
    `
    )
    .join("");

  els.complaintsWrap.querySelectorAll("button[data-action]").forEach((btn) => {
    btn.onclick = async () => {
      const complaintId = btn.dataset.id;
      const action = btn.dataset.action;
      const replyEl = document.getElementById(`reply-${complaintId}`);
      const replyMessage = replyEl ? replyEl.value.trim() : "";

      if ((action === "send-reply" || action === "send-reply-close") && replyMessage.length < 3) {
        toast("Reply should be at least 3 characters");
        return;
      }

      setButtonLoading(btn, true, "Updating...");
      try {
        await api(`/api/admin/complaints/${complaintId}/reply`, {
          method: "POST",
          body: JSON.stringify({
            replyMessage: action === "close-only" ? "" : replyMessage,
            closeTicket: action === "send-reply-close" || action === "close-only"
          })
        });
        toast("Complaint updated");
        await renderComplaints();
      } catch (err) {
        toast(err.message);
      } finally {
        setButtonLoading(btn, false);
      }
    };
  });
}

async function renderPromos() {
  const data = await api("/api/admin/promos");
  if (!data.promos.length) {
    els.promoList.innerHTML = '<div class="meta">No promo codes yet.</div>';
    return;
  }

  els.promoList.innerHTML = data.promos
    .map(
      (p) => `
      <div class="item">
        <div>
          <strong>${escapeHtml(p.code)}</strong>
          <div class="meta">${escapeHtml(p.discountPercent)}% off | Min Rs.${escapeHtml(p.minOrderValue)} | Uses ${escapeHtml(p.usedCount)}/${escapeHtml(p.maxUses)} | Expires ${new Date(
            p.expiresAt
          ).toLocaleDateString()} | ${p.showOnHomepage ? "Live on homepage" : "Hidden from homepage"}</div>
        </div>
        <div class="row">
          <button type="button" data-action="toggle-promo" data-id="${escapeHtml(p.id)}" data-active="${escapeHtml(p.active)}">
            ${p.active ? "Deactivate" : "Activate"}
          </button>
          <button type="button" data-action="toggle-promo-live" data-id="${escapeHtml(p.id)}" data-live="${escapeHtml(p.showOnHomepage)}">
            ${p.showOnHomepage ? "Hide From Live" : "Show Live"}
          </button>
          <button type="button" data-action="delete-promo" data-id="${escapeHtml(p.id)}">Delete</button>
        </div>
      </div>
    `
    )
    .join("");

  els.promoList.querySelectorAll("button[data-action='toggle-promo']").forEach((btn) => {
    btn.onclick = async () => {
      await api(`/api/admin/promos/${btn.dataset.id}`, {
        method: "PATCH",
        body: JSON.stringify({ active: btn.dataset.active !== "true" })
      });
      toast("Promo updated");
      renderPromos();
    };
  });

  els.promoList.querySelectorAll("button[data-action='toggle-promo-live']").forEach((btn) => {
    btn.onclick = async () => {
      await api(`/api/admin/promos/${btn.dataset.id}`, {
        method: "PATCH",
        body: JSON.stringify({ showOnHomepage: btn.dataset.live !== "true" })
      });
      toast("Homepage promo visibility updated");
      renderPromos();
    };
  });

  els.promoList.querySelectorAll("button[data-action='delete-promo']").forEach((btn) => {
    btn.onclick = async () => {
      await api(`/api/admin/promos/${btn.dataset.id}`, { method: "DELETE" });
      toast("Promo deleted");
      renderPromos();
    };
  });
}

function getSelectedProduct() {
  const id = els.manageProductSelect.value;
  return adminProducts.find((p) => p.id === id) || null;
}

function getSelectedStockProduct() {
  const id = els.stockProductSelect.value;
  return adminProducts.find((p) => p.id === id) || null;
}

function populateProductSelects() {
  const prevManage = els.manageProductSelect.value;
  const prevStock = els.stockProductSelect.value;
  const options = adminProducts.map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)} (${escapeHtml(p.category)})</option>`).join("");
  els.manageProductSelect.innerHTML = options;
  els.stockProductSelect.innerHTML = options;

  if (!adminProducts.length) return;

  const hasPrevManage = adminProducts.some((p) => p.id === prevManage);
  const hasPrevStock = adminProducts.some((p) => p.id === prevStock);
  els.manageProductSelect.value = hasPrevManage ? prevManage : adminProducts[0].id;
  els.stockProductSelect.value = hasPrevStock ? prevStock : adminProducts[0].id;
}

function renderSelectedProduct() {
  const p = getSelectedProduct();
  if (!p) return;
  els.manageName.value = p.name;
  els.manageCategory.value = p.category;
  els.managePrice.value = p.price;
  els.manageUnit.value = p.unit;
  els.manageDescription.value = p.description || "";
  els.manageStock.value = p.stock;
  els.manageFeatured.value = String(Boolean(p.featured));
  els.manageSignatureShowcase.value = String(Boolean(p.signatureShowcase));

  els.variantList.innerHTML = (p.variants || []).length
    ? p.variants
      .map(
        (v) => `
          <div class="variant-row">
            <input type="text" value="${escapeHtml(v.name)}" data-field="name" data-variant-id="${escapeHtml(v.id)}" />
            <input type="number" min="1" step="0.01" value="${Number(v.price)}" data-field="price" data-variant-id="${escapeHtml(v.id)}" />
            <input type="number" min="0" step="1" value="${Number(v.stock || 0)}" data-field="stock" data-variant-id="${escapeHtml(v.id)}" />
            <button type="button" data-action="save-variant" data-variant-id="${escapeHtml(v.id)}">Save</button>
            <button type="button" data-action="remove-variant" data-variant-id="${escapeHtml(v.id)}">Remove</button>
          </div>
        `
      )
      .join("")
    : '<div class="meta">No variants</div>';

  els.variantList.querySelectorAll("button[data-action='remove-variant']").forEach((btn) => {
    btn.onclick = async () => {
      await api(`/api/admin/products/${p.id}/variants/${btn.dataset.variantId}`, { method: "DELETE" });
      toast("Variant removed");
      await refreshProducts();
    };
  });

  els.variantList.querySelectorAll("button[data-action='save-variant']").forEach((btn) => {
    btn.onclick = async () => {
      const variantId = btn.dataset.variantId;
      const nameInput = els.variantList.querySelector(`input[data-field='name'][data-variant-id='${variantId}']`);
      const priceInput = els.variantList.querySelector(`input[data-field='price'][data-variant-id='${variantId}']`);
      const stockInput = els.variantList.querySelector(`input[data-field='stock'][data-variant-id='${variantId}']`);
      if (!nameInput || !priceInput || !stockInput) return;

      const name = nameInput.value.trim();
      const price = Number(priceInput.value);
      const stock = Number(stockInput.value);

      if (!name || !Number.isFinite(price) || price <= 0) {
        toast("Please enter valid variant name and price");
        return;
      }
      if (!Number.isInteger(stock) || stock < 0) {
        toast("Variant stock must be a non-negative integer");
        return;
      }

      setButtonLoading(btn, true, "Saving...");
      try {
        await api(`/api/admin/products/${p.id}/variants/${variantId}`, {
          method: "PUT",
          body: JSON.stringify({ name, price, stock })
        });
        toast("Variant updated");
        await Promise.all([refreshProducts(), refreshDashboardIfAllowed()]);
      } catch (err) {
        toast(err.message);
      } finally {
        setButtonLoading(btn, false);
      }
    };
  });
}

function renderStockControl() {
  const p = getSelectedStockProduct();
  if (!p) return;

  els.stockFlag.value = String(Boolean(p.forceOutOfStock));
  els.restockQuantity.value = String(Number(p.stock || 100) > 0 ? Number(p.stock) : 100);
  const hasVariants = Array.isArray(p.variants) && p.variants.length > 0;

  if (hasVariants) {
    els.stockVariantWrap.classList.remove("hidden");
    els.stockVariantList.innerHTML = p.variants
      .map(
        (v) => `
        <div class="row">
          <label style="min-width: 170px;">${escapeHtml(v.name)}</label>
          <input type="number" min="0" step="1" data-variant-id="${escapeHtml(v.id)}" value="${Number(v.stock || 0)}" />
        </div>
      `
      )
      .join("");
  } else {
    els.stockVariantWrap.classList.add("hidden");
    els.stockVariantList.innerHTML = "";
  }

  els.restockQuantity.disabled = els.stockFlag.value === "true" || hasVariants;
}

function renderOutOfStockList() {
  const outItems = adminProducts.filter((p) => p.outOfStock || p.forceOutOfStock);
  if (!outItems.length) {
    els.outOfStockList.innerHTML = '<div class="meta">No products are marked out of stock.</div>';
    return;
  }

  els.outOfStockList.innerHTML = outItems
    .map(
      (p) => `
      <div class="item">
        <strong>${escapeHtml(p.name)}</strong>
        <div class="meta">${escapeHtml(p.category)} | Stock: ${escapeHtml(p.stock)} | Flag: ${p.forceOutOfStock ? "Manual" : "Auto by stock"}</div>
      </div>
    `
    )
    .join("");
}

async function renderInventoryAlerts() {
  if (!hasPermission("inventory_alerts") || !els.inventoryAlertsWrap) return;
  const threshold = Math.max(0, Number.parseInt(String(els.inventoryAlertThreshold?.value || "5"), 10) || 0);
  const data = await api(`/api/admin/inventory-alerts?threshold=${encodeURIComponent(threshold)}`);
  const alerts = data.alerts || [];
  if (!alerts.length) {
    els.inventoryAlertsWrap.innerHTML = '<p class="meta">No inventory alerts for the selected threshold.</p>';
    return;
  }

  els.inventoryAlertsWrap.innerHTML = alerts
    .map(
      (alert) => `
        <article class="order">
          <div class="row" style="justify-content:space-between;">
            <strong>${escapeHtml(alert.productName)}${alert.variantName ? ` (${escapeHtml(alert.variantName)})` : ""}</strong>
            <span class="tag">${escapeHtml(alert.reason)}</span>
          </div>
          <div class="meta">${escapeHtml(alert.category)} | Stock: ${escapeHtml(alert.stock)} ${escapeHtml(alert.unit || "")} | Threshold: ${escapeHtml(alert.threshold)}</div>
        </article>
      `
    )
    .join("");
}

async function renderDeliverySupervisorDashboard() {
  if (!hasPermission("delivery_supervisor")) return;
  const data = await api("/api/admin/delivery/supervisor");
  const kpis = data.kpis || {};
  if (els.deliverySupervisorKpis) {
    els.deliverySupervisorKpis.innerHTML = `
      <div class="kpi"><div class="meta">Unassigned</div><strong>${escapeHtml(kpis.unassigned || 0)}</strong></div>
      <div class="kpi"><div class="meta">Active Deliveries</div><strong>${escapeHtml(kpis.activeDeliveries || 0)}</strong></div>
      <div class="kpi"><div class="meta">Late Deliveries</div><strong>${escapeHtml(kpis.lateDeliveries || 0)}</strong></div>
      <div class="kpi"><div class="meta">Delivered Today</div><strong>${escapeHtml(kpis.deliveredToday || 0)}</strong></div>
    `;
  }

  if (els.supervisorAgentsWrap) {
    const agents = data.agents || [];
    els.supervisorAgentsWrap.innerHTML = agents.length
      ? agents
        .map(
          (agent) => `
            <div class="item">
              <div class="delivery-agent-card">
                ${agent.employeePhotoPath ? `<img class="employee-photo" src="${escapeHtml(resolveAssetUrl(agent.employeePhotoPath))}" alt="${escapeHtml(agent.name)}" />` : ""}
                <div>
                  <strong>${escapeHtml(agent.name)}</strong>
                  <div class="meta">${escapeHtml(agent.phoneNumber)}</div>
                  <div class="meta">Active: ${escapeHtml(agent.activeDeliveries || 0)} | Waiting: ${escapeHtml(agent.waitingAcceptance || 0)}</div>
                  <div class="meta">Out: ${escapeHtml(agent.outForDelivery || 0)} | Late: ${escapeHtml(agent.lateDeliveries || 0)} | Delivered Today: ${escapeHtml(agent.deliveredToday || 0)}</div>
                </div>
              </div>
            </div>
          `
        )
        .join("")
      : '<div class="meta">No active delivery agents.</div>';
  }

  if (els.supervisorUnassignedWrap) {
    const unassigned = data.unassigned || [];
    els.supervisorUnassignedWrap.innerHTML = unassigned.length
      ? unassigned
        .map(
          (order) => `
            <article class="item compact-order">
              <strong>#${order.id.slice(-6).toUpperCase()} | ${escapeHtml(order.customerName)}</strong>
              <div class="meta">${escapeHtml(order.customerPhone)} | ${escapeHtml(statusLabel(order.status))} | Rs.${Number(order.totalAmount || 0).toFixed(2)}</div>
              <div class="meta">${escapeHtml(order.deliveryAddress)}</div>
            </article>
          `
        )
        .join("")
      : '<div class="meta">No unassigned deliveries.</div>';
  }

  if (els.supervisorPendingWrap) {
    const pending = data.pending || [];
    els.supervisorPendingWrap.innerHTML = pending.length
      ? pending
        .map(
          (order) => `
            <article class="item compact-order">
              <div class="row" style="justify-content:space-between;">
                <strong>#${order.id.slice(-6).toUpperCase()} | ${escapeHtml(order.customerName)}</strong>
                <span class="tag">${order.isLate ? "Late" : statusLabel(order.status)}</span>
              </div>
              <div class="meta">Agent: ${escapeHtml(order.agent?.name || "N/A")} | ${escapeHtml(order.agent?.phoneNumber || "N/A")}</div>
              <div class="meta">Assigned: ${order.assignedAt ? new Date(order.assignedAt).toLocaleString() : "N/A"} | Accepted: ${order.acceptedAt ? new Date(order.acceptedAt).toLocaleString() : "No"}</div>
            </article>
          `
        )
        .join("")
      : '<div class="meta">No pending assigned deliveries.</div>';
  }

  if (els.supervisorCanceledWrap) {
    const canceled = data.canceledRecent || [];
    els.supervisorCanceledWrap.innerHTML = canceled.length
      ? canceled
        .map(
          (order) => `
            <article class="item compact-order">
              <strong>#${order.id.slice(-6).toUpperCase()} | ${escapeHtml(order.customerName)}</strong>
              <div class="meta">Agent: ${escapeHtml(order.agent?.name || "N/A")} | ${order.canceledAt ? new Date(order.canceledAt).toLocaleString() : "N/A"}</div>
              <div class="meta">Reason: ${escapeHtml(order.cancelNote)}</div>
            </article>
          `
        )
        .join("")
      : '<div class="meta">No recent canceled delivery records.</div>';
  }
}

function getSelectedEmployee() {
  const id = els.manageEmployeeSelect.value;
  return adminEmployees.find((employee) => employee.id === id) || null;
}

function populateEmployeeSelect() {
  if (!els.manageEmployeeSelect) return;
  const previous = els.manageEmployeeSelect.value;
  els.manageEmployeeSelect.innerHTML = adminEmployees
    .map((employee) => `<option value="${escapeHtml(employee.id)}">${escapeHtml(employee.name)} (${escapeHtml(employee.role)})</option>`)
    .join("");
  if (!adminEmployees.length) return;
  els.manageEmployeeSelect.value = adminEmployees.some((employee) => employee.id === previous)
    ? previous
    : adminEmployees[0].id;
}

function renderSelectedEmployee() {
  const employee = getSelectedEmployee();
  if (!employee || !els.manageEmployeeForm) return;

  els.manageEmployeeName.value = employee.name || "";
  els.manageEmployeeEmail.value = employee.email || "";
  els.manageEmployeePhone.value = employee.phoneNumber || "";
  els.manageEmployeeDob.value = employee.dateOfBirth || "";
  els.manageEmployeeRole.value = employee.role || "Delivery Associate";
  els.manageEmployeeActive.value = String(employee.active !== false);
  els.manageEmployeeAadhaar.value = "";
  els.manageEmployeeAadhaar.placeholder = employee.aadhaarLast4 ? `Current Aadhaar ends with ${employee.aadhaarLast4}` : "Leave blank to keep current";
  els.manageEmployeePassword.value = "";
  els.manageEmployeePhoto.value = "";
  renderPermissionCheckboxes(els.manageEmployeePermissions, employee.permissions || [], "manage-employee-perm");
}

function renderEmployees() {
  if (!els.employeeList) return;
  if (!adminEmployees.length) {
    els.employeeList.innerHTML = '<div class="meta">No administrative employees yet.</div>';
    if (els.manageEmployeeSelect) els.manageEmployeeSelect.innerHTML = "";
    return;
  }

  els.employeeList.innerHTML = adminEmployees
    .map(
      (employee) => `
      <div class="item">
        <div class="row" style="justify-content:space-between;">
          <div class="row">
            ${employee.employeePhotoPath ? `<img class="employee-photo" src="${escapeHtml(resolveAssetUrl(employee.employeePhotoPath))}" alt="${escapeHtml(employee.name)}" />` : ""}
            <div>
              <strong>${escapeHtml(employee.name)}</strong>
              <div class="meta">${escapeHtml(employee.role)} | ${escapeHtml(employee.email)} | ${escapeHtml(employee.phoneNumber)}</div>
              <div class="meta">Aadhaar: **** **** ${escapeHtml(employee.aadhaarLast4 || "----")} | ${employee.active ? "Active" : "Inactive"}</div>
              <div class="meta">Access: ${(employee.permissions || []).join(", ") || "None"}</div>
            </div>
          </div>
          <span class="tag">${employee.active ? "Active" : "Inactive"}</span>
        </div>
      </div>
    `
    )
    .join("");
}

async function refreshEmployees() {
  if (!hasPermission("administration")) return;
  const data = await api("/api/admin/employees");
  adminEmployees = data.employees || [];
  permissionsCatalog = data.permissions || permissionsCatalog;
  renderPermissionCheckboxes(els.employeePermissions, [], "new-employee-perm");
  populateEmployeeSelect();
  renderEmployees();
  renderSelectedEmployee();
}

async function refreshProducts() {
  const data = await api("/api/admin/products");
  adminProducts = data.products || [];
  populateProductSelects();
  renderSelectedProduct();
  renderStockControl();
  renderOutOfStockList();
}

async function refreshAll() {
  const tasks = [];
  if (hasPermission("alerts")) tasks.push(refreshNewOrderAlerts());
  if (hasPermission("dashboard")) tasks.push(renderDashboard());
  if (hasPermission("inventory_alerts")) tasks.push(renderInventoryAlerts());
  if (hasAnyPermission(["orders", "alerts", "delivery_assign"])) tasks.push(renderOrders());
  if (hasPermission("delivery_assign")) tasks.push(refreshDeliveryAgents());
  if (hasPermission("delivery_supervisor")) tasks.push(renderDeliverySupervisorDashboard());
  if (hasPermission("delivery_agent")) tasks.push(renderMyDeliveries());
  if (hasPermission("promos")) tasks.push(renderPromos());
  if (hasAnyPermission(["products", "stock"])) tasks.push(refreshProducts());
  if (hasPermission("complaints")) tasks.push(renderComplaints());
  if (hasPermission("administration")) tasks.push(refreshEmployees());
  await Promise.all(tasks);
}

function refreshDashboardIfAllowed() {
  return hasPermission("dashboard") ? renderDashboard() : Promise.resolve();
}

function refreshOrdersIfAllowed() {
  return hasAnyPermission(["orders", "alerts", "delivery_assign"]) ? renderOrders() : Promise.resolve();
}

if (els.inventoryAlertForm) {
  els.inventoryAlertForm.onsubmit = async (e) => {
    e.preventDefault();
    await renderInventoryAlerts();
  };
}

els.dashboardFilterForm.onsubmit = async (e) => {
  e.preventDefault();
  await renderDashboard();
};

els.orderFilterForm.onsubmit = async (e) => {
  e.preventDefault();
  await renderOrders();
};

if (els.deliveryAssignForm) {
  els.deliveryAssignForm.onsubmit = async (e) => {
    e.preventDefault();
    if (isDeliveryAssignSubmitting) return;
    const orderId = els.deliveryOrderSelect.value;
    const employeeId = els.deliveryAgentSelect.value;
    if (!orderId || !employeeId) {
      toast("Select an order and delivery agent");
      return;
    }

    isDeliveryAssignSubmitting = true;
    const submitBtn = e.submitter || els.deliveryAssignForm.querySelector("button[type='submit']");
    setButtonLoading(submitBtn, true, "Assigning...");
    try {
      await api(`/api/admin/orders/${orderId}/assign-delivery`, {
        method: "POST",
        body: JSON.stringify({ employeeId })
      });
      toast("Delivery assigned and agent notified");
      await Promise.all([renderOrders(), refreshDeliveryAgents(), refreshNewOrderAlerts(), renderDeliverySupervisorDashboard()]);
    } catch (err) {
      toast(err.message);
    } finally {
      setButtonLoading(submitBtn, false);
      isDeliveryAssignSubmitting = false;
    }
  };
}

if (els.employeeRole) {
  els.employeeRole.onchange = () =>
    renderPermissionCheckboxes(els.employeePermissions, getCheckedPermissions(els.employeePermissions), "new-employee-perm");
}

if (els.manageEmployeeRole) {
  els.manageEmployeeRole.onchange = () =>
    renderPermissionCheckboxes(els.manageEmployeePermissions, getCheckedPermissions(els.manageEmployeePermissions), "manage-employee-perm");
}

els.complaintFilterForm.onsubmit = async (e) => {
  e.preventDefault();
  await renderComplaints();
};

if (els.adminPasswordForm) {
  els.adminPasswordForm.onsubmit = async (e) => {
    e.preventDefault();
    if (isAdminPasswordSubmitting) return;
    if (els.adminNewPassword.value !== els.adminConfirmPassword.value) {
      toast("New passwords do not match");
      return;
    }

    isAdminPasswordSubmitting = true;
    const submitBtn = e.submitter || els.adminPasswordForm.querySelector("button[type='submit']");
    setButtonLoading(submitBtn, true, "Updating...");
    try {
      await api("/api/admin/change-password", {
        method: "POST",
        body: JSON.stringify({
          currentPassword: els.adminCurrentPassword.value,
          newPassword: els.adminNewPassword.value
        })
      });
      els.adminPasswordForm.reset();
      toast("Password updated. Use the new password for your next login.");
    } catch (err) {
      toast(err.message);
    } finally {
      setButtonLoading(submitBtn, false);
      isAdminPasswordSubmitting = false;
    }
  };
}

if (els.manageEmployeeSelect) {
  els.manageEmployeeSelect.onchange = renderSelectedEmployee;
}

if (els.employeeForm) {
  els.employeeForm.onsubmit = async (e) => {
    e.preventDefault();
    if (isEmployeeSubmitting) return;
    isEmployeeSubmitting = true;
    const submitBtn = e.submitter || els.employeeForm.querySelector("button[type='submit']");
    setButtonLoading(submitBtn, true, "Creating...");
    try {
      const permissions = getCheckedPermissions(els.employeePermissions);
      if (!permissions.length) {
        toast("Select at least one tool access");
        return;
      }

      const formData = new FormData();
      formData.append("name", els.employeeName.value.trim());
      formData.append("email", els.employeeEmail.value.trim());
      formData.append("phoneNumber", els.employeePhone.value.trim());
      formData.append("dateOfBirth", els.employeeDob.value);
      formData.append("aadhaarNumber", els.employeeAadhaar.value.trim());
      formData.append("role", els.employeeRole.value);
      formData.append("password", els.employeePassword.value);
      formData.append("permissionsJson", JSON.stringify(permissions));
      const photo = els.employeePhoto.files && els.employeePhoto.files[0];
      if (!photo) throw new Error("Employee photo is required");
      formData.append("employeePhoto", photo);

      await api("/api/admin/employees", { method: "POST", body: formData });
      els.employeeForm.reset();
      els.employeeRole.value = "Delivery Associate";
      renderPermissionCheckboxes(els.employeePermissions, [], "new-employee-perm");
      toast("Administrative account created");
      await refreshEmployees();
    } catch (err) {
      toast(err.message);
    } finally {
      setButtonLoading(submitBtn, false);
      isEmployeeSubmitting = false;
    }
  };
}

if (els.manageEmployeeForm) {
  els.manageEmployeeForm.onsubmit = async (e) => {
    e.preventDefault();
    if (isManageEmployeeSubmitting) return;
    isManageEmployeeSubmitting = true;
    const submitBtn = e.submitter || els.manageEmployeeForm.querySelector("button[type='submit']");
    setButtonLoading(submitBtn, true, "Saving...");
    try {
      const employee = getSelectedEmployee();
      if (!employee) return;
      const permissions = getCheckedPermissions(els.manageEmployeePermissions);
      if (!permissions.length) {
        toast("Select at least one tool access");
        return;
      }

      const formData = new FormData();
      formData.append("name", els.manageEmployeeName.value.trim());
      formData.append("email", els.manageEmployeeEmail.value.trim());
      formData.append("phoneNumber", els.manageEmployeePhone.value.trim());
      formData.append("dateOfBirth", els.manageEmployeeDob.value);
      formData.append("role", els.manageEmployeeRole.value);
      formData.append("active", els.manageEmployeeActive.value);
      formData.append("permissionsJson", JSON.stringify(permissions));
      if (els.manageEmployeeAadhaar.value.trim()) formData.append("aadhaarNumber", els.manageEmployeeAadhaar.value.trim());
      if (els.manageEmployeePassword.value) formData.append("password", els.manageEmployeePassword.value);
      const photo = els.manageEmployeePhoto.files && els.manageEmployeePhoto.files[0];
      if (photo) formData.append("employeePhoto", photo);

      await api(`/api/admin/employees/${employee.id}`, { method: "PUT", body: formData });
      toast("Administrative account updated");
      await refreshEmployees();
    } catch (err) {
      toast(err.message);
    } finally {
      setButtonLoading(submitBtn, false);
      isManageEmployeeSubmitting = false;
    }
  };
}

if (els.deleteEmployeeBtn) {
  els.deleteEmployeeBtn.onclick = async () => {
    const employee = getSelectedEmployee();
    if (!employee) return;
    const confirmed = window.confirm(`Delete administrative account for ${employee.name}?`);
    if (!confirmed) return;
    await api(`/api/admin/employees/${employee.id}`, { method: "DELETE" });
    toast("Administrative account deleted");
    await refreshEmployees();
  };
}

els.promoForm.onsubmit = async (e) => {
  e.preventDefault();
  if (isPromoSubmitting) return;
  isPromoSubmitting = true;
  const submitBtn = e.submitter || els.promoForm.querySelector("button[type='submit']");
  setButtonLoading(submitBtn, true, "Creating...");
  try {
    await api("/api/admin/promos", {
      method: "POST",
      body: JSON.stringify({
        code: els.promoCode.value.trim(),
        discountPercent: Number(els.promoDiscount.value),
        minOrderValue: Number(els.promoMinOrder.value || 0),
        maxUses: Number(els.promoMaxUses.value),
        expiresAt: els.promoExpiry.value,
        showOnHomepage: Boolean(els.promoLive.checked)
      })
    });
    els.promoForm.reset();
    toast("Promo created");
    renderPromos();
  } catch (err) {
    toast(err.message);
  } finally {
    setButtonLoading(submitBtn, false);
    isPromoSubmitting = false;
  }
};

els.productForm.onsubmit = async (e) => {
  e.preventDefault();
  if (isProductSubmitting) return;
  isProductSubmitting = true;
  const submitBtn = e.submitter || els.productForm.querySelector("button[type='submit']");
  setButtonLoading(submitBtn, true, "Adding...");
  try {
    const formData = new FormData();
    formData.append("name", els.productName.value.trim());
    formData.append("category", els.productCategory.value.trim());
    formData.append("price", els.productPrice.value.trim());
    formData.append("unit", els.productUnit.value.trim() || "kg");
    formData.append("description", els.productDescription.value.trim());
    formData.append("stock", els.productStock.value.trim());
    formData.append("featured", els.productFeatured.value);
    formData.append("signatureShowcase", els.productSignatureShowcase.value);
    formData.append("variantsJson", els.productVariants.value.trim() || "[]");
    const imageFile = els.productImage.files && els.productImage.files[0];
    if (!imageFile) throw new Error("Please select product image");
    formData.append("image", imageFile);
    await api("/api/admin/products", { method: "POST", body: formData });
    els.productForm.reset();
    els.productUnit.value = "kg";
    els.productDescription.value = "";
    els.productStock.value = "100";
    els.productFeatured.value = "false";
    els.productSignatureShowcase.value = "false";
    toast("Product added");
    await Promise.all([refreshProducts(), refreshDashboardIfAllowed()]);
  } catch (err) {
    toast(err.message);
  } finally {
    setButtonLoading(submitBtn, false);
    isProductSubmitting = false;
  }
};

els.manageProductSelect.onchange = renderSelectedProduct;

els.manageProductForm.onsubmit = async (e) => {
  e.preventDefault();
  if (isManageProductSubmitting) return;
  isManageProductSubmitting = true;
  const submitBtn = e.submitter || els.manageProductForm.querySelector("button[type='submit']");
  setButtonLoading(submitBtn, true, "Saving...");
  const p = getSelectedProduct();
  try {
    if (!p) return;
    const formData = new FormData();
    formData.append("name", els.manageName.value.trim());
    formData.append("category", els.manageCategory.value.trim());
    formData.append("price", els.managePrice.value.trim());
    formData.append("unit", els.manageUnit.value.trim());
    formData.append("description", els.manageDescription.value.trim());
    formData.append("stock", els.manageStock.value.trim());
    formData.append("featured", els.manageFeatured.value);
    formData.append("signatureShowcase", els.manageSignatureShowcase.value);
    await api(`/api/admin/products/${p.id}`, { method: "PUT", body: formData });
    toast("Product updated");
    await Promise.all([refreshProducts(), refreshDashboardIfAllowed()]);
  } catch (err) {
    toast(err.message);
  } finally {
    setButtonLoading(submitBtn, false);
    isManageProductSubmitting = false;
  }
};

els.deleteProductBtn.onclick = async () => {
  const p = getSelectedProduct();
  if (!p) return;
  await api(`/api/admin/products/${p.id}`, { method: "DELETE" });
  toast("Product deleted");
  await Promise.all([refreshProducts(), refreshDashboardIfAllowed()]);
};

els.variantForm.onsubmit = async (e) => {
  e.preventDefault();
  if (isVariantSubmitting) return;
  isVariantSubmitting = true;
  const submitBtn = e.submitter || els.variantForm.querySelector("button[type='submit']");
  setButtonLoading(submitBtn, true, "Adding...");
  const p = getSelectedProduct();
  try {
    if (!p) return;
    await api(`/api/admin/products/${p.id}/variants`, {
      method: "POST",
      body: JSON.stringify({
        name: els.variantName.value.trim(),
        price: Number(els.variantPrice.value),
        stock: Number(els.variantStock.value)
      })
    });
    els.variantForm.reset();
    els.variantStock.value = "0";
    toast("Variant added");
    await Promise.all([refreshProducts(), refreshDashboardIfAllowed()]);
  } catch (err) {
    toast(err.message);
  } finally {
    setButtonLoading(submitBtn, false);
    isVariantSubmitting = false;
  }
};

els.stockControlForm.onsubmit = async (e) => {
  e.preventDefault();
  if (isStockFlagSubmitting) return;
  isStockFlagSubmitting = true;
  const submitBtn = e.submitter || els.stockControlForm.querySelector("button[type='submit']");
  setButtonLoading(submitBtn, true, "Updating...");
  try {
    const forceOutOfStock = els.stockFlag.value === "true";
    const restockQuantity = Number(els.restockQuantity.value);
    const selectedProduct = adminProducts.find((p) => p.id === els.stockProductSelect.value);
    const hasVariants = selectedProduct && selectedProduct.variants && selectedProduct.variants.length > 0;
    let variantQuantities = [];

    if (hasVariants) {
      variantQuantities = Array.from(els.stockVariantList.querySelectorAll("input[data-variant-id]")).map((input) => ({
        variantId: input.dataset.variantId,
        stock: Number(input.value)
      }));

      if (
        variantQuantities.length !== selectedProduct.variants.length ||
        variantQuantities.some((v) => !Number.isInteger(v.stock) || v.stock < 0)
      ) {
        toast("Please enter valid quantity for all variants");
        return;
      }

      if (forceOutOfStock && variantQuantities.some((v) => v.stock !== 0)) {
        toast("Set all variant quantities to 0 before marking product as Out Of Stock");
        return;
      }

      if (!forceOutOfStock && variantQuantities.every((v) => v.stock === 0)) {
        toast("At least one variant quantity should be greater than 0");
        return;
      }
    } else if (!forceOutOfStock && (!Number.isInteger(restockQuantity) || restockQuantity <= 0)) {
      toast("Please enter valid restock quantity");
      return;
    }

    await api(`/api/admin/products/${els.stockProductSelect.value}/stock-flag`, {
      method: "PATCH",
      body: JSON.stringify({ forceOutOfStock, restockQuantity, variantQuantities })
    });
    toast(forceOutOfStock ? "Product marked out of stock" : "Product restocked successfully");
    await refreshProducts();
  } catch (err) {
    toast(err.message);
  } finally {
    setButtonLoading(submitBtn, false);
    isStockFlagSubmitting = false;
  }
};

els.stockProductSelect.onchange = renderStockControl;

els.stockFlag.onchange = () => {
  const p = getSelectedStockProduct();
  const hasVariants = p && p.variants && p.variants.length > 0;
  els.restockQuantity.disabled = els.stockFlag.value === "true" || hasVariants;
};

els.adminLoginForm.onsubmit = async (e) => {
  e.preventDefault();
  if (isAdminLoginSubmitting) return;
  isAdminLoginSubmitting = true;
  const submitBtn = e.submitter || els.adminLoginForm.querySelector("button[type='submit']");
  setButtonLoading(submitBtn, true, "Logging in...");
  try {
    const data = await api("/api/admin/login", {
      method: "POST",
      body: JSON.stringify({ email: els.adminEmail.value, password: els.adminPassword.value })
    });
    currentAdmin = data.admin || null;
    permissionsCatalog = data.permissionsCatalog || permissionsCatalog;
    setAdminUI(true);
    resetAdminIdleTimer();
    await refreshAll();
    orderPollInitialized = false;
    startOrderPolling();
    const roleLabel = currentAdmin?.isOwner ? "Owner admin" : currentAdmin?.role || "Administrative employee";
    toast(`${roleLabel} login successful`);
    els.adminLoginForm.reset();
  } catch (err) {
    toast(err.message);
  } finally {
    setButtonLoading(submitBtn, false);
    isAdminLoginSubmitting = false;
  }
};

(async function init() {
  try {
    const data = await api("/api/admin/me");
    currentAdmin = data.admin || null;
    permissionsCatalog = data.permissionsCatalog || permissionsCatalog;
    const isAdmin = Boolean(data.admin);
    setAdminUI(isAdmin);
    if (isAdmin) {
      resetAdminIdleTimer();
      await refreshAll();
      orderPollInitialized = false;
      startOrderPolling();
    }
  } catch {
    setAdminUI(false);
  }
})();
