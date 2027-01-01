const api = (path, opts) => fetch(path, { credentials: "include", headers: { "Content-Type": "application/json" }, ...opts });

const loginForm = document.getElementById("login");
const dashboard = document.getElementById("dashboard");
const errorEl = document.getElementById("error");

async function checkSession() {
  const res = await api("/api/admin/me");
  if (res.ok) {
    loginForm.hidden = true;
    dashboard.hidden = false;
    loadLeads();
  }
}

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  errorEl.textContent = "";
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const res = await api("/api/admin/login", { method: "POST", body: JSON.stringify({ email, password }) });
  if (res.ok) {
    loginForm.hidden = true;
    dashboard.hidden = false;
    loadLeads();
  } else {
    const body = await res.json().catch(() => ({}));
    errorEl.textContent = body.error || "Login failed";
  }
});

document.getElementById("logout").addEventListener("click", async () => {
  await api("/api/admin/logout", { method: "POST" });
  location.reload();
});

document.querySelectorAll(".tabs button[data-tab]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tabs button[data-tab]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const tab = btn.dataset.tab;
    document.getElementById("leads-panel").hidden = tab !== "leads";
    document.getElementById("subscribers-panel").hidden = tab !== "subscribers";
    if (tab === "leads") loadLeads(); else loadSubscribers();
  });
});

function escapeHtml(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
}

async function loadLeads() {
  const res = await api("/api/leads");
  if (!res.ok) return;
  const { leads } = await res.json();
  document.getElementById("leads-body").innerHTML = leads.map((l) => `
    <tr>
      <td>${new Date(l.createdAt).toLocaleString()}</td>
      <td>${escapeHtml(l.name)}</td>
      <td>${escapeHtml(l.email)}</td>
      <td>${escapeHtml(l.phone)}</td>
      <td>${escapeHtml(l.source)}</td>
      <td>${escapeHtml(l.message)}</td>
      <td>
        <select data-id="${l._id}">
          ${["new","contacted","closed"].map((s) => `<option value="${s}" ${s===l.status?"selected":""}>${s}</option>`).join("")}
        </select>
      </td>
    </tr>
  `).join("");

  document.querySelectorAll("#leads-body select").forEach((sel) => {
    sel.addEventListener("change", async () => {
      await api(`/api/leads/${sel.dataset.id}`, { method: "PATCH", body: JSON.stringify({ status: sel.value }) });
    });
  });
}

async function loadSubscribers() {
  const res = await api("/api/newsletter");
  if (!res.ok) return;
  const { subscribers } = await res.json();
  document.getElementById("subscribers-body").innerHTML = subscribers.map((s) => `
    <tr><td>${new Date(s.createdAt).toLocaleString()}</td><td>${escapeHtml(s.email)}</td></tr>
  `).join("");
}

checkSession();
