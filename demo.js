(function(){
  const S = window.STRINGS;
  const L = window.ORSUS_LINKS;
  const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  // Build shortcuts
  const shortcuts = [
    { name: "HRworks", desc: "Absences, travel expenses, HR files", href: L.hrworks },
    { name: "SharePoint", desc: "Company docs & policies", href: L.sharepoint },
    { name: "Microsoft Teams", desc: "Chat, meetings & channels", href: L.teams },
    { name: "DATEV Upload", desc: "Payroll & accounting exports", href: L.datev },
    { name: "Project Tracker", desc: "Budgets, phases, time", href: L.project },
    { name: "Admin Console", desc: "User management & SSO", href: L.admin }
  ];

  const sg = $("#shortcutGrid");
  shortcuts.forEach(it => {
    sg.appendChild(el(`
      <a href="${it.href}" target="_blank" rel="noopener" class="block">
        <div class="card p-5 hover:shadow-md transition">
          <div class="font-medium">${it.name}</div>
          <div class="text-sm text-slate-600">${it.desc}</div>
        </div>
      </a>
    `));
  });

  // KPIs
  const kpis = [
    { label: "Hours (month)", value: "1,284", hint: "+6% vs last month" },
    { label: "Billable %", value: "78%", hint: "Target 80%" },
    { label: "Budget used", value: "62%", hint: "Across active projects" },
    { label: "Active projects", value: "14", hint: "3 at risk" },
  ];
  const kpiGrid = $("#kpiGrid");
  kpis.forEach(k => {
    kpiGrid.appendChild(el(`
      <div class="card p-5">
        <div class="text-sm text-slate-600">${k.label}</div>
        <div class="text-3xl font-semibold mt-2">${k.value}</div>
        <div class="text-xs text-slate-500 mt-1">${k.hint}</div>
      </div>
    `));
  });

  // Projects table
  const head = ["Project","Phase","Budget","Spent","ETC","Owner"];
  const rows = [
    ["Gherkin – Roof","Detailing","€220k","€138k","€62k","H. Hristov"],
    ["OCMA Facade","Fabrication","€410k","€265k","€95k","I. Dimitrova"],
    ["Lucas Museum","Coordination","€180k","€121k","€22k","D. Shishkov"],
    ["Microsoft Campus","Design Dev.","€300k","€204k","€51k","Y. Todorov"]
  ];
  const table = $("#projectTable");
  table.innerHTML = `
    <thead><tr class="text-left text-slate-600">${head.map(h=>`<th class="py-2 pr-6 font-medium">${h}</th>`).join("")}</tr></thead>
    <tbody class="divide-y">
      ${rows.map(r=>`<tr class="hover:bg-slate-50">${r.map(c=>`<td class="py-3 pr-6">${c}</td>`).join("")}</tr>`).join("")}
    </tbody>`;

  // Policies
  const policies = [
    { name: "Travel Policy (DE/EN)", href: L.policies.travel },
    { name: "Expenses Guideline (DE/EN)", href: L.policies.expenses },
    { name: "IT Security Policy", href: L.policies.it },
    { name: "Employee Handbook", href: L.policies.hr }
  ];
  const policyGrid = $("#policyGrid");
  policies.forEach(doc => {
    policyGrid.appendChild(el(`
      <a href="${doc.href}" target="_blank" rel="noopener" class="block">
        <div class="card p-5 hover:shadow-md transition">
          <div class="font-medium">${doc.name}</div>
          <div class="text-xs text-slate-500 mt-1">SharePoint</div>
        </div>
      </a>
    `));
  });

  // Integrations
  const integrations = ["Microsoft 365 / Entra ID (SSO)","SharePoint & OneDrive","HRworks","DATEV / Unternehmen online","Sage","Microsoft Teams"];
  const ig = $("#integrationsGrid");
  integrations.forEach(name => {
    ig.appendChild(el(`<div class="card p-5">${name}</div>`));
  });

  // FAQs
  const faqs = [
    ["How do I sign in?","Use your Orsus email via Entra ID (SSO). If you can’t sign in, contact IT."],
    ["Where are my documents stored?","HR documents in HRworks; project docs in SharePoint project spaces; time & expenses in the portal DB (EU)."],
    ["Do we support German per-diems?","Yes. Built-in Pauschalen (DE/EU), mileage, and multi-currency expenses."],
    ["Exports for payroll?","Yes. CSV/Excel and DATEV/Sage formats are available from Reports."]
  ];
  const faqGrid = $("#faqGrid");
  faqs.forEach(([q,a]) => {
    faqGrid.appendChild(el(`
      <div class="card p-5">
        <div class="text-lg font-medium">${q}</div>
        <div class="text-slate-600 mt-2">${a}</div>
      </div>
    `));
  });

  // Contacts
  const contacts = [
    ["IT Support","it@orsus-facades.example"],
    ["HR","hr@orsus-facades.example"],
    ["Finance","finance@orsus-facades.example"],
    ["Office (Augsburg)","Areal Deuter Park, Augsburg"]
  ];
  const cg = $("#contactsGrid");
  contacts.forEach(([label,val]) => {
    cg.appendChild(el(`
      <div class="card p-5">
        <div class="font-medium">${label}</div>
        <div class="text-slate-600 mt-1">${val}</div>
      </div>
    `));
  });

  // Footer + buttons
  $("#year").textContent = new Date().getFullYear();
  $("#openPortal").href = L.ssoUrl;
  $("#openPortalTop").href = L.ssoUrl;
  $("#viewDocs").href = L.sharepoint;
  $("#privacyLink").href = L.sharepoint;
  $("#securityLink").href = L.policiesSite;
  $("#imprintLink").href = L.sharepoint;

  // Language toggle
  let current = "en";
  function applyLang(lang) {
    current = lang;
    const str = S[lang];
    const map = {
      "nav.modules": str.nav.modules,
      "nav.shortcuts": str.nav.shortcuts,
      "nav.integrations": str.nav.integrations,
      "nav.projects": str.nav.projects,
      "nav.policies": str.nav.policies,
      "nav.help": str.nav.help,
      "nav.contacts": str.nav.contacts,
      "hero.title": str.hero.title,
      "hero.subtitle": str.hero.subtitle,
      "hero.ctaPrimary": str.hero.ctaPrimary,
      "hero.ctaSecondary": str.hero.ctaSecondary,
      "badges.0": str.badges[0],
      "badges.1": str.badges[1],
      "badges.2": str.badges[2],
      "modules.title": str.modules.title,
      "shortcuts.title": str.shortcuts.title,
      "shortcuts.subtitle": str.shortcuts.subtitle,
      "roles.title": str.roles.title,
      "projects.title": str.projects.title,
      "policies.title": str.policies.title,
      "policies.intro": str.policies.intro,
      "integrations.title": str.integrations.title,
      "integrations.subtitle": str.integrations.subtitle,
      "help.title": str.help.title,
      "contacts.title": str.contacts.title,
      "contacts.subtitle": str.contacts.subtitle
    };
    Object.entries(map).forEach(([key, val]) => {
      const node = document.querySelector(`[data-i18n="${key}"]`);
      if (node) node.textContent = val;
    });
    document.getElementById("langToggle").textContent = lang === "en" ? "DE" : "EN";
    document.documentElement.lang = lang;
  }
  document.getElementById("langToggle").addEventListener("click", () => applyLang(current === "en" ? "de" : "en"));
  applyLang("en");
})();