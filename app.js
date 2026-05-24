// ── AUTH ─────────────────────────────────────────────────────────
const MOCK_USERS = [
  { email: 'joao.silva@empresa.com.br', password: '123456', name: 'João Silva', initials: 'JS' },
  { email: 'ana.lima@empresa.com.br',   password: '123456', name: 'Ana Lima',   initials: 'AL' },
];

let currentUser = null;

function doLogin() {
  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const password = document.getElementById('login-password').value;
  const errEl = document.getElementById('login-error');

  const user = MOCK_USERS.find(u => u.email === email && u.password === password);
  if (!user) {
    errEl.textContent = 'E-mail ou senha incorretos. Tente novamente.';
    errEl.classList.add('visible');
    return;
  }

  errEl.classList.remove('visible');
  currentUser = user;
  document.querySelector('.avatar').textContent = user.initials;
  document.getElementById('login-screen').classList.add('hidden');
}

function loginSSO() {
  currentUser = MOCK_USERS[0];
  document.querySelector('.avatar').textContent = currentUser.initials;
  document.getElementById('login-screen').classList.add('hidden');
}

function doLogout() {
  currentUser = null;
  document.getElementById('login-email').value = '';
  document.getElementById('login-password').value = '';
  document.getElementById('login-screen').classList.remove('hidden');
  navTo('home');
}

// ── DATA ────────────────────────────────────────────────────────
const ACTIVITIES = [
  {
    id: 1,
    title: 'Reunião de alinhamento sprint',
    status: 'Em andamento',
    origin: 'Calendar',
    originIcon: 'ti-calendar',
    gestor: 'Marcos Alves',
    priority: 'Alta',
    due: 'Hoje, 23/05',
    hours: '1.0h',
    desc: 'Reunião semanal de alinhamento do sprint com a equipe de produto. Revisar backlog, atualizar status das tasks e definir prioridades da próxima semana.',
    tags: ['Sprint #12', 'Produto', 'Recorrente'],
    badgeClass: 'badge-progress',
    suggestedHours: 1.0,
    apontado: 1.0,
  },
  {
    id: 2,
    title: 'Corrigir bug #2341 — login OAuth',
    status: 'Pendente',
    origin: 'DevOps',
    originIcon: 'ti-brand-azure',
    gestor: 'Marcos Alves',
    priority: 'Alta',
    due: 'Hoje, 23/05',
    hours: '2.0h',
    desc: 'Usuários relatam falha intermitente no fluxo de autenticação OAuth com Azure AD. Investigar tokens expirados e redirecionar corretamente após refresh.',
    tags: ['Bug', 'P1', 'Sprint #12', 'DevOps #2341'],
    badgeClass: 'badge-pending',
    suggestedHours: 2.0,
    apontado: 2.5,
  },
  {
    id: 3,
    title: 'Revisar documentação da API de integração',
    status: 'Pendente',
    origin: 'Planner',
    originIcon: 'ti-checklist',
    gestor: 'Marcos Alves',
    priority: 'Média',
    due: '25/05/2025',
    hours: '1.5h',
    desc: 'Revisar e atualizar a documentação dos endpoints da API de integração com os sistemas externos. Incluir exemplos de payload e erros esperados.',
    tags: ['Docs', 'API', 'Planner'],
    badgeClass: 'badge-pending',
    suggestedHours: 1.5,
    apontado: 1.5,
  },
  {
    id: 4,
    title: 'Mensagem Teams: definir escopo fase 2',
    status: 'Pendente',
    origin: 'Teams',
    originIcon: 'ti-brand-teams',
    gestor: 'Marcos Alves',
    priority: 'Baixa',
    due: 'Sem prazo',
    hours: '0.5h',
    desc: 'Mensagem sinalizada no canal #projetos solicitando contribuição para definição do escopo da fase 2 do portal do cliente.',
    tags: ['Teams', 'Fase 2', 'Portal'],
    badgeClass: 'badge-pending',
    suggestedHours: 0.5,
    apontado: 0.5,
  },
  {
    id: 5,
    title: 'Deploy produção v2.4',
    status: 'Bloqueada',
    origin: 'DevOps',
    originIcon: 'ti-brand-azure',
    gestor: 'Marcos Alves',
    priority: 'Alta',
    due: '24/05/2025',
    hours: '1.0h',
    desc: 'Deploy da versão 2.4 em produção. Aguardando aprovação da equipe de QA e liberação do change management.',
    tags: ['Deploy', 'v2.4', 'Bloqueado'],
    badgeClass: 'badge-blocked',
    suggestedHours: 1.0,
    apontado: 0,
  },
  {
    id: 6,
    title: 'Setup ambiente de staging',
    status: 'Concluída',
    origin: 'Manual',
    originIcon: 'ti-edit',
    gestor: 'Marcos Alves',
    priority: 'Média',
    due: '22/05/2025',
    hours: '3.0h',
    desc: 'Configurar novo ambiente de staging com Docker Compose, variáveis de ambiente e seed de banco de dados.',
    tags: ['Infra', 'Staging', 'Docker'],
    badgeClass: 'badge-done',
    suggestedHours: 3.0,
    apontado: 3.0,
  },
  {
    id: 7,
    title: 'Revisão de código PR #88',
    status: 'Concluída',
    origin: 'DevOps',
    originIcon: 'ti-brand-azure',
    gestor: 'Marcos Alves',
    priority: 'Média',
    due: '23/05/2025',
    hours: '0.5h',
    desc: 'Code review do pull request #88 com refatoração do módulo de autenticação.',
    tags: ['Code Review', 'PR #88'],
    badgeClass: 'badge-done',
    suggestedHours: 0.5,
    apontado: 0.5,
  },
];

const APPROVALS = [
  {
    id: 'aprov-1',
    pessoa: 'Ana Lima',
    data: '23/05/2025',
    total: '5.5h',
    itens: [
      { name: 'Reunião sprint', hours: '1.0h' },
      { name: 'Bug #2198', hours: '3.5h' },
      { name: 'Code review', hours: '1.0h' },
    ],
  },
  {
    id: 'aprov-2',
    pessoa: 'Carlos Mota',
    data: '23/05/2025',
    total: '7.0h',
    itens: [
      { name: 'Reunião sprint', hours: '1.0h' },
      { name: 'Documentação API', hours: '4.0h' },
      { name: 'Deploy staging', hours: '2.0h' },
    ],
  },
];

// ── STATE ───────────────────────────────────────────────────────
let currentScreen = 'home';
let selectedActivityId = null;
let approvalStates = {}; // id -> 'approved' | 'rejected' | 'adjusted'
let toastTimer = null;
let activities = [...ACTIVITIES];
let hourInputValues = {};
let atividadesView = 'lista';
let qlOpen = false;
let calendarWeekOffset = 0;

// ── NAVIGATION ──────────────────────────────────────────────────
function goTo(screenId, skipNavHighlight = false) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById('screen-' + screenId);
  if (el) {
    el.classList.add('active');
    el.scrollTop = 0;
  }
  currentScreen = screenId;

  const titles = {
    home: 'TimeTrack',
    atividades: 'Atividades',
    apontar: 'Apontar horas',
    aprovacoes: 'Aprovações',
    nova: 'Nova atividade',
    detail: 'Detalhe',
    perfil: 'Meu perfil',
  };
  document.getElementById('topbar-title').textContent = titles[screenId] || 'TimeTrack';

  if (!skipNavHighlight) {
    document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
    const navMap = { home: 'nav-home', atividades: 'nav-atividades', apontar: 'nav-apontar', aprovacoes: 'nav-aprovacoes', perfil: 'nav-perfil' };
    if (navMap[screenId]) document.getElementById(navMap[screenId])?.classList.add('active');
  }

  if (screenId === 'atividades') {
    renderAllCards();
    populateQLSelect();
    const qlDate = document.getElementById('ql-date');
    if (qlDate && !qlDate.value) qlDate.value = new Date().toISOString().slice(0, 10);
    if (atividadesView === 'calendario') renderWeekCalendar();
  }
  if (screenId === 'apontar') initHourInputs();
}

function navTo(name) {
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  document.getElementById('nav-' + name)?.classList.add('active');
  if (name === 'nova') { goTo('nova', true); return; }
  goTo(name, true);
}

// ── DETAIL SCREEN ───────────────────────────────────────────────
function openDetail(id) {
  const a = activities.find(x => x.id === id);
  if (!a) return;
  selectedActivityId = id;

  document.getElementById('detail-title').textContent = a.title;

  const badge = document.getElementById('detail-badge');
  badge.textContent = a.status;
  badge.className = 'badge ' + a.badgeClass;

  document.getElementById('detail-origin').innerHTML =
    `<span class="origin-pill"><i class="ti ${a.originIcon}"></i> ${a.origin}</span>`;

  document.getElementById('detail-gestor').textContent = a.gestor;
  document.getElementById('detail-priority').textContent = a.priority;
  document.getElementById('detail-due').textContent = a.due;
  document.getElementById('detail-hours').textContent = a.hours;
  document.getElementById('detail-desc').textContent = a.desc;

  const tagsEl = document.getElementById('detail-tags');
  tagsEl.innerHTML = a.tags.map(t => `<span class="tag"><i class="ti ti-tag"></i>${t}</span>`).join('');

  const sel = document.getElementById('detail-status-sel');
  for (const opt of sel.options) opt.selected = (opt.value === a.status);

  goTo('detail', true);
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
}

function saveDetail() {
  if (!selectedActivityId) return;
  const a = activities.find(x => x.id === selectedActivityId);
  if (!a) return;
  const sel = document.getElementById('detail-status-sel');
  const newStatus = sel.value;
  a.status = newStatus;
  const map = { 'Pendente': 'badge-pending', 'Em andamento': 'badge-progress', 'Concluída': 'badge-done', 'Bloqueada': 'badge-blocked' };
  a.badgeClass = map[newStatus] || 'badge-pending';
  showToast('Atividade atualizada com sucesso!');
  setTimeout(() => { renderHomeCards(); goTo('home'); }, 1200);
}

// ── HOME SCREEN ─────────────────────────────────────────────────
function renderHomeCards() {
  renderDashboard();
  const today = activities.filter(a => a.status !== 'Concluída').slice(0, 4);
  const done  = activities.filter(a => a.status === 'Concluída').slice(0, 2);
  renderCardList('home-today-cards', today);
  renderCardList('home-done-cards', done);
}

// ── DASHBOARD ───────────────────────────────────────────────────
function renderDashboard() {
  renderKPIs();
  renderWeekChart();
  renderBreakdown();
  renderRisk();
}

function renderKPIs() {
  const open = activities.filter(a => a.status !== 'Concluída').length;
  const todayISO = new Date().toISOString().slice(0, 10);
  const dueToday = activities.filter(a => a.dueISO === todayISO && a.status !== 'Concluída').length;
  const done = activities.filter(a => a.status === 'Concluída').length;
  const rate = activities.length ? Math.round(done / activities.length * 100) : 0;

  const openEl = document.getElementById('kpi-open');
  if (openEl) openEl.textContent = open;

  const openSub = document.getElementById('kpi-open-sub');
  if (openSub) openSub.textContent = dueToday ? `${dueToday} vencem hoje` : 'Sem vencimentos hoje';

  const rateEl = document.getElementById('kpi-rate');
  if (rateEl) rateEl.textContent = rate + '%';

  const rateTrend = document.getElementById('kpi-rate-trend');
  if (rateTrend) {
    if (rate >= 70) {
      rateTrend.className = 'kpi-trend kpi-trend-up';
      rateTrend.innerHTML = '<i class="ti ti-trending-up"></i>';
    } else if (rate < 50) {
      rateTrend.className = 'kpi-trend kpi-trend-down';
      rateTrend.innerHTML = '<i class="ti ti-trending-down"></i>';
    } else {
      rateTrend.className = 'kpi-trend kpi-trend-neutral';
      rateTrend.innerHTML = '<i class="ti ti-minus"></i>';
    }
  }
}

function renderWeekChart() {
  const wrap = document.getElementById('dash-week-chart-wrap');
  if (!wrap) return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayISO = today.toISOString().slice(0, 10);
  const dow = today.getDay();
  const monday = new Date(today);
  monday.setDate(today.getDate() - (dow === 0 ? 6 : dow - 1));

  const mockPast = [7.5, 8.0, 6.5, 7.0, 8.0, 4.5, 2.0];
  const dayNames = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
  const MAX_H = 8;

  const bars = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    const iso = d.toISOString().slice(0, 10);
    const isToday = iso === todayISO;
    const isFuture = iso > todayISO;

    let hours = 0;
    if (isToday) {
      hours = activities.filter(a => a.dueISO === todayISO).reduce((s, a) => s + (a.apontado || 0), 0);
      if (hours === 0) hours = 5.5;
    } else if (!isFuture) {
      hours = mockPast[i] || 0;
    }

    return { day: dayNames[i], hours, pct: Math.min(100, Math.round(hours / MAX_H * 100)), isToday, isFuture };
  });

  const totalWeek = bars.reduce((s, b) => s + b.hours, 0).toFixed(1);
  const weekEl = document.getElementById('kpi-week');
  if (weekEl) weekEl.textContent = totalWeek + 'h';

  const barsHTML = bars.map(b => {
    const fillCls = b.isToday ? ' is-today' : b.isFuture ? ' is-future' : '';
    const fill = !b.isFuture && b.hours > 0
      ? `<div class="wbar-fill${fillCls}" style="height:${b.pct}%"></div>` : '';
    const val = b.hours > 0
      ? `<div class="wbar-val${b.isToday ? ' is-today' : ''}">${b.hours.toFixed(1)}h</div>` : `<div class="wbar-val">—</div>`;
    return `<div class="wbar-wrap">
      <div class="wbar-track">${fill}</div>
      <div class="wbar-day${b.isToday ? ' is-today' : ''}">${b.day}</div>
      ${val}
    </div>`;
  }).join('');

  wrap.innerHTML = `
    <div class="section-label" style="padding-top:12px">Horas por dia — semana atual</div>
    <div class="dash-panel"><div class="week-bars">${barsHTML}</div></div>`;
}

function renderBreakdown() {
  const wrap = document.getElementById('dash-breakdown-wrap');
  if (!wrap) return;

  const total = activities.length;
  const statuses = [
    { key: 'Pendente',     label: 'Pendente',     color: '#F7630C' },
    { key: 'Em andamento', label: 'Em andamento', color: '#0078D4' },
    { key: 'Concluída',    label: 'Concluída',    color: '#107C10' },
    { key: 'Bloqueada',    label: 'Bloqueada',    color: '#D13438' },
  ];

  const itemsHTML = statuses.map(s => {
    const count = activities.filter(a => a.status === s.key).length;
    const pct = total ? Math.round(count / total * 100) : 0;
    return `<div class="bkd-item">
      <div class="bkd-label-row">
        <div class="bkd-name"><div class="bkd-dot" style="background:${s.color}"></div>${s.label}</div>
        <div class="bkd-count">${count}</div>
      </div>
      <div class="bkd-bar"><div class="bkd-fill" style="width:${pct}%;background:${s.color}"></div></div>
    </div>`;
  }).join('');

  wrap.innerHTML = `
    <div class="section-label">Distribuição por status</div>
    <div class="dash-panel"><div class="breakdown-grid">${itemsHTML}</div></div>`;
}

function renderRisk() {
  const wrap = document.getElementById('dash-risk-wrap');
  if (!wrap) return;

  const risk = activities.filter(a =>
    a.status !== 'Concluída' &&
    (a.status === 'Bloqueada' || a.priority === 'Crítica' || a.priority === 'Alta')
  );

  if (!risk.length) { wrap.innerHTML = ''; return; }

  const cardsHTML = risk.map(a => {
    const cls = a.status === 'Bloqueada' ? 'priority-blocked' : a.priority === 'Crítica' ? 'priority-critica' : 'priority-alta';
    return `<div class="dash-risk-card ${cls}" onclick="openDetail(${a.id})">
      <div class="dash-risk-info">
        <div class="dash-risk-title">${a.title}</div>
        <div class="dash-risk-meta">
          <span class="origin-pill"><i class="ti ${a.originIcon}"></i> ${a.origin}</span>
          <span>${a.due}</span>
        </div>
      </div>
      <span class="badge ${a.badgeClass}">${a.status}</span>
    </div>`;
  }).join('');

  wrap.innerHTML = `<div class="section-label">Atenção necessária</div>${cardsHTML}`;
}

function renderCardList(containerId, list) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = list.length ? list.map(cardHTML).join('') : '<div class="empty-state"><i class="ti ti-check"></i><p>Nenhuma atividade</p></div>';
  el.querySelectorAll('.card[data-id]').forEach(c => {
    c.addEventListener('click', () => openDetail(+c.dataset.id));
  });
}

function cardHTML(a) {
  return `<div class="card" data-id="${a.id}">
    <div class="card-top">
      <span class="card-title">${a.title}</span>
      <span class="badge ${a.badgeClass}">${a.status}</span>
    </div>
    <div class="card-meta">
      <span class="origin-pill"><i class="ti ${a.originIcon}"></i> ${a.origin}</span>
      <span class="meta-text">${a.due}</span>
      <span class="meta-text">${a.priority}</span>
    </div>
  </div>`;
}

// ── ATIVIDADES SCREEN ───────────────────────────────────────────
let filterQuery = '';
let filterStatus = '';

function renderAllCards() {
  const list = activities.filter(a => {
    const matchQ = a.title.toLowerCase().includes(filterQuery.toLowerCase()) ||
                   a.origin.toLowerCase().includes(filterQuery.toLowerCase());
    const matchS = !filterStatus || a.status === filterStatus;
    return matchQ && matchS;
  });
  const el = document.getElementById('all-cards');
  if (!el) return;
  if (!list.length) {
    el.innerHTML = '<div class="empty-state"><i class="ti ti-search"></i><p>Nenhuma atividade encontrada</p></div>';
    return;
  }
  el.innerHTML = list.map(cardHTML).join('');
  el.querySelectorAll('.card[data-id]').forEach(c => {
    c.addEventListener('click', () => openDetail(+c.dataset.id));
  });
}

function onSearchInput(val) { filterQuery = val; renderAllCards(); }
function onStatusFilter(val) { filterStatus = val; renderAllCards(); }

// ── HOUR INPUT SCREEN ───────────────────────────────────────────
function initHourInputs() {
  const container = document.getElementById('hour-rows');
  if (!container) return;
  const list = activities.filter(a => a.status !== 'Concluída' && a.status !== 'Bloqueada');
  container.innerHTML = list.map(a => `
    <div class="hour-row">
      <div class="hour-info">
        <div class="hour-name">${a.title}</div>
        <div class="hour-suggest">Sugerido: ${a.suggestedHours.toFixed(1)}h (${a.origin})</div>
      </div>
      <input class="hour-input" type="number"
        value="${(hourInputValues[a.id] ?? a.apontado).toFixed(1)}"
        min="0" max="12" step="0.5"
        data-id="${a.id}"
        onchange="onHourChange(${a.id}, this.value)">
    </div>
  `).join('');
  recalcTotal();
}

function onHourChange(id, val) {
  hourInputValues[id] = parseFloat(val) || 0;
  recalcTotal();
}

function recalcTotal() {
  let t = 0;
  document.querySelectorAll('.hour-input[data-id]').forEach(inp => {
    t += parseFloat(inp.value) || 0;
  });
  const rounded = Math.round(t * 10) / 10;
  document.getElementById('total-hoje').textContent = rounded.toFixed(1) + 'h';
  document.getElementById('kpi-hours').textContent = rounded.toFixed(1) + 'h';
  const pct = Math.min(100, Math.round(rounded / 8 * 100));
  const fill = document.querySelector('.progress-fill');
  if (fill) fill.style.width = pct + '%';
}

function submitFechamento() {
  showToast('Fechamento enviado! Gestor notificado via Teams.');
  setTimeout(() => { navTo('home'); }, 1800);
}

// ── APPROVALS SCREEN ────────────────────────────────────────────
function renderApprovals() {
  const container = document.getElementById('approval-list');
  if (!container) return;
  const pending = APPROVALS.filter(a => !approvalStates[a.id]);
  const decided = APPROVALS.filter(a => approvalStates[a.id]);

  let html = '';

  if (pending.length) {
    html += `<div class="section-label">Pendentes de aprovação</div>`;
    html += pending.map(approvalCardHTML).join('');
  } else {
    html += `<div class="notif notif-ok" style="margin:10px 12px 2px"><i class="ti ti-check"></i>Todos os apontamentos foram analisados!</div>`;
  }

  if (decided.length) {
    html += `<div class="section-label">Histórico recente</div>`;
    decided.forEach(a => {
      const state = approvalStates[a.id];
      const cls = state === 'approved' ? 'notif-ok' : state === 'rejected' ? 'notif-error' : 'notif-warn';
      const icon = state === 'approved' ? 'ti-check' : state === 'rejected' ? 'ti-x' : 'ti-edit';
      const label = state === 'approved' ? 'Aprovado' : state === 'rejected' ? 'Reprovado' : 'Ajuste solicitado';
      html += `<div class="notif ${cls}" style="margin:0 12px 8px"><i class="ti ${icon}"></i><span>${a.pessoa} — ${a.data} — ${a.total} — <strong>${label}</strong></span></div>`;
    });
  }

  container.innerHTML = html;
  container.querySelectorAll('[data-aprov-approve]').forEach(btn => {
    btn.addEventListener('click', () => decideApproval(btn.dataset.aprovApprove, 'approved'));
  });
  container.querySelectorAll('[data-aprov-reject]').forEach(btn => {
    btn.addEventListener('click', () => decideApproval(btn.dataset.aprovReject, 'rejected'));
  });
  container.querySelectorAll('[data-aprov-adjust]').forEach(btn => {
    btn.addEventListener('click', () => decideApproval(btn.dataset.aprovAdjust, 'adjusted'));
  });

  // update badge
  const badge = document.getElementById('aprov-badge');
  if (badge) badge.textContent = pending.length || '';
  if (badge) badge.style.display = pending.length ? 'flex' : 'none';
}

function approvalCardHTML(a) {
  return `<div class="approval-card">
    <div class="approval-header">
      <div>
        <div class="approval-person">${a.pessoa}</div>
        <div class="approval-date">${a.data}</div>
      </div>
      <span class="badge badge-pending">Aguardando</span>
    </div>
    <div class="approval-body">
      ${a.itens.map(i => `<div class="approval-row"><span>${i.name}</span><span>${i.hours}</span></div>`).join('')}
      <div class="approval-row approval-total"><span>Total</span><span>${a.total}</span></div>
    </div>
    <div class="approval-actions">
      <button class="btn-approve" data-aprov-approve="${a.id}">Aprovar</button>
      <button class="btn-adjust"  data-aprov-adjust="${a.id}">Ajuste</button>
      <button class="btn-reject"  data-aprov-reject="${a.id}">Reprovar</button>
    </div>
  </div>`;
}

function decideApproval(id, decision) {
  approvalStates[id] = decision;
  const labels = { approved: 'Aprovado e notificado!', rejected: 'Reprovado — colaborador notificado.', adjusted: 'Ajuste solicitado!' };
  showToast(labels[decision]);
  renderApprovals();
}

// ── NEW ACTIVITY ─────────────────────────────────────────────────
function createActivity() {
  const title = document.getElementById('nova-titulo').value.trim();
  if (!title) { showToast('Informe o título da atividade.'); return; }

  const priority = document.getElementById('nova-priority').value;
  const due = document.getElementById('nova-due').value;
  const estHours = parseFloat(document.getElementById('nova-hours').value) || 1;
  const origin = document.getElementById('nova-origin').value;
  const assignee = document.getElementById('nova-assignee').value;

  const iconMap = { Manual: 'ti-edit', 'Azure DevOps': 'ti-brand-azure', Planner: 'ti-checklist', Teams: 'ti-brand-teams', Calendar: 'ti-calendar' };
  const newAct = {
    id: Date.now(),
    title,
    status: 'Pendente',
    origin,
    originIcon: iconMap[origin] || 'ti-edit',
    gestor: 'Marcos Alves',
    priority,
    due: due ? due : 'Sem prazo',
    hours: estHours.toFixed(1) + 'h',
    desc: document.getElementById('nova-desc').value || 'Sem descrição.',
    tags: [origin, priority],
    badgeClass: 'badge-pending',
    suggestedHours: estHours,
    apontado: 0,
  };

  activities.unshift(newAct);
  document.getElementById('nova-form').reset();
  showToast(`Atividade criada e atribuída para ${assignee}!`);
  renderHomeCards();
  renderAllCards();
  setTimeout(() => navTo('home'), 1500);
}

// ── ATIVIDADES VIEW ──────────────────────────────────────────────
function setAtividadesView(view) {
  atividadesView = view;
  document.getElementById('view-lista').style.display = view === 'lista' ? 'block' : 'none';
  document.getElementById('view-calendario').style.display = view === 'calendario' ? 'block' : 'none';
  document.getElementById('view-btn-lista').classList.toggle('active', view === 'lista');
  document.getElementById('view-btn-calendario').classList.toggle('active', view === 'calendario');
  if (view === 'calendario') renderWeekCalendar();
}

// ── QUICK LAUNCH ─────────────────────────────────────────────────
function toggleQuickLaunch() {
  qlOpen = !qlOpen;
  document.getElementById('ql-body').classList.toggle('open', qlOpen);
  document.getElementById('ql-arrow').classList.toggle('open', qlOpen);
  if (qlOpen) populateQLSelect();
}

function populateQLSelect() {
  const sel = document.getElementById('ql-activity');
  if (!sel) return;
  const list = activities.filter(a => a.status !== 'Concluída' && a.status !== 'Bloqueada');
  sel.innerHTML = list.map(a => `<option value="${a.id}">${a.title}</option>`).join('');
}

function submitQuickLaunch() {
  const actId = parseInt(document.getElementById('ql-activity').value);
  const hours = parseFloat(document.getElementById('ql-hours').value);

  if (!actId || isNaN(hours) || hours <= 0) {
    showToast('Selecione uma atividade e informe as horas.');
    return;
  }

  const a = activities.find(x => x.id === actId);
  if (!a) return;

  a.apontado = (a.apontado || 0) + hours;
  hourInputValues[actId] = a.apontado;

  const domInput = document.querySelector(`.hour-input[data-id="${actId}"]`);
  if (domInput) {
    domInput.value = a.apontado.toFixed(1);
    recalcTotal();
  }

  document.getElementById('ql-hours').value = '';
  document.getElementById('ql-note').value = '';
  showToast(`${hours.toFixed(1)}h lançadas — "${a.title}"`);
}

// ── WEEK CALENDAR ─────────────────────────────────────────────────
function initActivityDates() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const off = n => {
    const d = new Date(today);
    d.setDate(d.getDate() + n);
    return d.toISOString().slice(0, 10);
  };
  const dateMap = { 1: off(0), 2: off(0), 3: off(2), 4: null, 5: off(1), 6: off(-2), 7: off(0) };
  activities.forEach(a => { a.dueISO = dateMap[a.id] ?? null; });
}

function getWeekDates(offset) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dow = today.getDay();
  const monday = new Date(today);
  monday.setDate(today.getDate() - (dow === 0 ? 6 : dow - 1) + offset * 7);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
}

function renderWeekCalendar() {
  const container = document.getElementById('week-calendar');
  if (!container) return;

  const todayISO = new Date().toISOString().slice(0, 10);
  const days = getWeekDates(calendarWeekOffset);
  const dayNames = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
  const months = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];

  const first = days[0], last = days[6];
  const weekLabel = first.getMonth() === last.getMonth()
    ? `${first.getDate()} a ${last.getDate()} de ${months[first.getMonth()]}`
    : `${first.getDate()} ${months[first.getMonth()]} — ${last.getDate()} ${months[last.getMonth()]}`;

  const dayMap = {};
  days.forEach(d => { dayMap[d.toISOString().slice(0, 10)] = []; });
  activities.forEach(a => {
    if (a.dueISO && dayMap[a.dueISO] !== undefined) dayMap[a.dueISO].push(a);
  });

  const gridHTML = days.map((day, i) => {
    const iso = day.toISOString().slice(0, 10);
    const isToday = iso === todayISO;
    const acts = dayMap[iso] || [];
    const actsHTML = acts.length
      ? acts.map(a => `<div class="week-act ${a.badgeClass}" onclick="openDetail(${a.id})" title="${a.title}">${a.title}</div>`).join('')
      : `<div class="week-no-acts">—</div>`;
    return `<div class="week-day${isToday ? ' today' : ''}">
      <div class="week-day-header">
        <div class="week-day-name">${dayNames[i]}</div>
        <div class="week-day-num">${day.getDate()}</div>
      </div>
      <div class="week-day-body">${actsHTML}</div>
    </div>`;
  }).join('');

  container.innerHTML = `
    <div class="week-nav">
      <button class="week-nav-btn" onclick="changeCalendarWeek(-1)"><i class="ti ti-chevron-left"></i></button>
      <span class="week-label">${weekLabel}</span>
      <button class="week-nav-btn" onclick="changeCalendarWeek(1)"><i class="ti ti-chevron-right"></i></button>
    </div>
    <div class="week-grid-wrap">
      <div class="week-grid">${gridHTML}</div>
    </div>`;
}

function changeCalendarWeek(dir) {
  calendarWeekOffset += dir;
  renderWeekCalendar();
}

// ── SYNC SIMULATION ──────────────────────────────────────────────
function syncAll() {
  const btn = document.querySelector('.sync-btn i');
  btn.style.animation = 'spin 1s linear infinite';
  showToast('Sincronizando Planner, Calendar e DevOps...');
  setTimeout(() => {
    btn.style.animation = '';
    showToast('Sincronização concluída! 2 novas tarefas encontradas.');
  }, 2000);
}

// ── TOAST ────────────────────────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

// ── INIT ─────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initActivityDates();
  renderHomeCards();
  renderAllCards();
  initHourInputs();
  renderApprovals();

  // Wire search and filter
  const searchEl = document.getElementById('search-input');
  if (searchEl) searchEl.addEventListener('input', e => onSearchInput(e.target.value));
  const filterEl = document.getElementById('status-filter');
  if (filterEl) filterEl.addEventListener('change', e => onStatusFilter(e.target.value));
});
