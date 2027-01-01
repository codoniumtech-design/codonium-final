const api = (path, opts) => fetch(path, { credentials: "include", headers: { "Content-Type": "application/json" }, ...opts });

const loginForm = document.getElementById("login");
const dashboard = document.getElementById("dashboard");
const errorEl = document.getElementById("error");

function escapeHtml(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
}

function debounce(fn, ms) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}

function qs(params) {
  const usp = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") usp.set(k, v);
  });
  const s = usp.toString();
  return s ? `?${s}` : "";
}

async function checkSession() {
  const res = await api("/api/admin/me");
  if (res.ok) {
    loginForm.hidden = true;
    dashboard.hidden = false;
    leads.load();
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
    leads.load();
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
    document.getElementById("blog-panel").hidden = tab !== "blog";
    document.getElementById("emailtrack-panel").hidden = tab !== "emailtrack";
    if (tab === "leads") leads.load();
    else if (tab === "subscribers") subs.load();
    else if (tab === "blog") blog.load();
    else emailTrack.load();
  });
});

// ---------------- Leads ----------------
const leads = {
  page: 1,
  async load() {
    const res = await api(`/api/leads${qs({
      page: this.page,
      search: document.getElementById("leads-search").value,
      status: document.getElementById("leads-status").value,
      source: document.getElementById("leads-source").value,
      sort: document.getElementById("leads-sort").value,
    })}`);
    if (!res.ok) return;
    const { items, page, pages } = await res.json();
    document.getElementById("leads-body").innerHTML = items.map((l) => `
      <tr>
        <td>${new Date(l.createdAt).toLocaleString()}</td>
        <td>${escapeHtml(l.name)}</td>
        <td>${escapeHtml(l.email)}</td>
        <td>${escapeHtml(l.phone)}</td>
        <td>
          <span class="badge ${l.source === 'email-campaign' ? 'source-email-campaign' : 'source-other'}">
            ${l.source === 'email-campaign' ? '📧 Interested (email)' : escapeHtml(l.source)}
          </span>
        </td>
        <td>${escapeHtml(l.message)}</td>
        <td>
          <select data-id="${l._id}">
            ${["new","contacted","closed"].map((s) => `<option value="${s}" ${s===l.status?"selected":""}>${s}</option>`).join("")}
          </select>
        </td>
      </tr>
    `).join("") || `<tr><td colspan="7" class="muted">No leads found.</td></tr>`;

    document.querySelectorAll("#leads-body select").forEach((sel) => {
      sel.addEventListener("change", async () => {
        await api(`/api/leads/${sel.dataset.id}`, { method: "PATCH", body: JSON.stringify({ status: sel.value }) });
      });
    });

    document.getElementById("leads-pageinfo").textContent = `Page ${page} of ${pages}`;
    document.getElementById("leads-prev").disabled = page <= 1;
    document.getElementById("leads-next").disabled = page >= pages;
    this.page = page;
  },
};
document.getElementById("leads-search").addEventListener("input", debounce(() => { leads.page = 1; leads.load(); }, 350));
document.getElementById("leads-status").addEventListener("change", () => { leads.page = 1; leads.load(); });
document.getElementById("leads-source").addEventListener("change", () => { leads.page = 1; leads.load(); });
document.getElementById("leads-sort").addEventListener("change", () => { leads.page = 1; leads.load(); });
document.getElementById("leads-prev").addEventListener("click", () => { leads.page = Math.max(1, leads.page - 1); leads.load(); });
document.getElementById("leads-next").addEventListener("click", () => { leads.page += 1; leads.load(); });

// ---------------- Subscribers ----------------
const subs = {
  page: 1,
  async load() {
    const res = await api(`/api/newsletter${qs({
      page: this.page,
      search: document.getElementById("subs-search").value,
      sort: document.getElementById("subs-sort").value,
    })}`);
    if (!res.ok) return;
    const { items, page, pages } = await res.json();
    document.getElementById("subscribers-body").innerHTML = items.map((s) => `
      <tr><td>${new Date(s.createdAt).toLocaleString()}</td><td>${escapeHtml(s.email)}</td></tr>
    `).join("") || `<tr><td colspan="2" class="muted">No subscribers found.</td></tr>`;

    document.getElementById("subs-pageinfo").textContent = `Page ${page} of ${pages}`;
    document.getElementById("subs-prev").disabled = page <= 1;
    document.getElementById("subs-next").disabled = page >= pages;
    this.page = page;
  },
};
document.getElementById("subs-search").addEventListener("input", debounce(() => { subs.page = 1; subs.load(); }, 350));
document.getElementById("subs-sort").addEventListener("change", () => { subs.page = 1; subs.load(); });
document.getElementById("subs-prev").addEventListener("click", () => { subs.page = Math.max(1, subs.page - 1); subs.load(); });
document.getElementById("subs-next").addEventListener("click", () => { subs.page += 1; subs.load(); });

// ---------------- Blog ----------------
const blog = {
  page: 1,
  posts: [],
  editingId: null,

  async load() {
    const res = await api(`/api/blog/admin/all${qs({
      page: this.page,
      search: document.getElementById("blog-search").value,
      status: document.getElementById("blog-status").value,
      sort: document.getElementById("blog-sort").value,
    })}`);
    if (!res.ok) return;
    const { items, page, pages } = await res.json();
    this.posts = items;
    document.getElementById("blog-body").innerHTML = items.map((p) => `
      <tr>
        <td>${escapeHtml(p.title)}</td>
        <td><span class="badge ${p.status}">${p.status}</span></td>
        <td>${new Date(p.updatedAt).toLocaleDateString()}</td>
        <td><button class="secondary" data-edit="${p._id}">Edit</button></td>
      </tr>
    `).join("") || `<tr><td colspan="4" class="muted">No posts yet.</td></tr>`;

    document.querySelectorAll("#blog-body [data-edit]").forEach((btn) => {
      btn.addEventListener("click", () => this.openEditor(btn.dataset.edit));
    });

    document.getElementById("blog-pageinfo").textContent = `Page ${page} of ${pages}`;
    document.getElementById("blog-prev").disabled = page <= 1;
    document.getElementById("blog-next").disabled = page >= pages;
    this.page = page;
  },

  openEditor(id) {
    const editor = document.getElementById("blog-editor");
    editor.hidden = false;
    document.getElementById("editor-error").textContent = "";
    const deleteBtn = document.getElementById("editor-delete");

    if (id) {
      const post = this.posts.find((p) => p._id === id);
      this.editingId = id;
      document.getElementById("editor-title").value = post.title;
      document.getElementById("editor-slug").value = post.slug;
      document.getElementById("editor-excerpt").value = post.excerpt;
      document.getElementById("editor-content").value = post.content || "";
      document.getElementById("editor-keywords").value = (post.keywords || []).join(", ");
      document.getElementById("editor-status").value = post.status;
      deleteBtn.hidden = false;
    } else {
      this.editingId = null;
      ["title", "slug", "excerpt", "content", "keywords"].forEach((f) => {
        document.getElementById(`editor-${f}`).value = "";
      });
      document.getElementById("editor-status").value = "draft";
      deleteBtn.hidden = true;
    }
    editor.scrollIntoView({ behavior: "smooth", block: "start" });
  },

  closeEditor() {
    document.getElementById("blog-editor").hidden = true;
    this.editingId = null;
  },

  async save() {
    const payload = {
      title: document.getElementById("editor-title").value.trim(),
      slug: document.getElementById("editor-slug").value.trim(),
      excerpt: document.getElementById("editor-excerpt").value.trim(),
      content: document.getElementById("editor-content").value,
      keywords: document.getElementById("editor-keywords").value
        .split(",").map((k) => k.trim()).filter(Boolean),
      status: document.getElementById("editor-status").value,
    };

    const res = this.editingId
      ? await api(`/api/blog/admin/${this.editingId}`, { method: "PATCH", body: JSON.stringify(payload) })
      : await api("/api/blog/admin", { method: "POST", body: JSON.stringify(payload) });

    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      document.getElementById("editor-error").textContent = body.error || "Could not save post.";
      return;
    }
    this.closeEditor();
    this.load();
  },

  async remove() {
    if (!this.editingId) return;
    if (!confirm("Delete this post? This cannot be undone.")) return;
    await api(`/api/blog/admin/${this.editingId}`, { method: "DELETE" });
    this.closeEditor();
    this.load();
  },
};
document.getElementById("blog-search").addEventListener("input", debounce(() => { blog.page = 1; blog.load(); }, 350));
document.getElementById("blog-status").addEventListener("change", () => { blog.page = 1; blog.load(); });
document.getElementById("blog-sort").addEventListener("change", () => { blog.page = 1; blog.load(); });
document.getElementById("blog-prev").addEventListener("click", () => { blog.page = Math.max(1, blog.page - 1); blog.load(); });
document.getElementById("blog-next").addEventListener("click", () => { blog.page += 1; blog.load(); });
document.getElementById("blog-new").addEventListener("click", () => blog.openEditor(null));
document.getElementById("editor-save").addEventListener("click", () => blog.save());
document.getElementById("editor-cancel").addEventListener("click", () => blog.closeEditor());
document.getElementById("editor-delete").addEventListener("click", () => blog.remove());

// ---------------- Email Tracking ----------------
const emailTrack = {
  page: 1,
  async load() {
    const res = await api(`/api/email-track${qs({
      page: this.page,
      search: document.getElementById("et-search").value,
      opened: document.getElementById("et-opened").value,
      sort: document.getElementById("et-sort").value,
    })}`);
    if (!res.ok) return;
    const { items, page, pages } = await res.json();
    document.getElementById("et-body").innerHTML = items.map((r) => `
      <tr>
        <td>${escapeHtml(r.businessName)}</td>
        <td>${escapeHtml(r.email)}</td>
        <td>${escapeHtml(r.campaign || "—")}</td>
        <td>${new Date(r.sentAt).toLocaleDateString()}</td>
        <td><span class="badge ${r.opened ? "opened-yes" : "opened-no"}">${r.opened ? "Opened" : "Not yet"}</span></td>
        <td>${r.openCount || 0}</td>
        <td>${r.lastOpenedAt ? new Date(r.lastOpenedAt).toLocaleString() : "—"}</td>
        <td><button class="secondary" data-delete="${r._id}">Delete</button></td>
      </tr>
    `).join("") || `<tr><td colspan="8" class="muted">No tracked emails yet.</td></tr>`;

    document.querySelectorAll("#et-body [data-delete]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!confirm("Delete this tracked recipient?")) return;
        await api(`/api/email-track/${btn.dataset.delete}`, { method: "DELETE" });
        this.load();
      });
    });

    document.getElementById("et-pageinfo").textContent = `Page ${page} of ${pages}`;
    document.getElementById("et-prev").disabled = page <= 1;
    document.getElementById("et-next").disabled = page >= pages;
    this.page = page;
  },

  async add() {
    const errorEl = document.getElementById("et-error");
    errorEl.textContent = "";
    const payload = {
      businessName: document.getElementById("et-business").value.trim(),
      email: document.getElementById("et-email").value.trim(),
      campaign: document.getElementById("et-campaign").value.trim(),
    };
    const res = await api("/api/email-track", { method: "POST", body: JSON.stringify(payload) });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      errorEl.textContent = body.error || "Could not create tracking link.";
      return;
    }
    document.getElementById("et-result").hidden = false;
    document.getElementById("et-snippet").textContent = body.snippet;
    document.getElementById("et-business").value = "";
    document.getElementById("et-email").value = "";
    document.getElementById("et-campaign").value = "";
    this.page = 1;
    this.load();
  },
};
document.getElementById("et-search").addEventListener("input", debounce(() => { emailTrack.page = 1; emailTrack.load(); }, 350));
document.getElementById("et-opened").addEventListener("change", () => { emailTrack.page = 1; emailTrack.load(); });
document.getElementById("et-sort").addEventListener("change", () => { emailTrack.page = 1; emailTrack.load(); });
document.getElementById("et-prev").addEventListener("click", () => { emailTrack.page = Math.max(1, emailTrack.page - 1); emailTrack.load(); });
document.getElementById("et-next").addEventListener("click", () => { emailTrack.page += 1; emailTrack.load(); });
document.getElementById("et-add").addEventListener("click", () => emailTrack.add());

checkSession();
