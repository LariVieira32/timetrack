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
  const today = activities.filter(a => a.status !== 'Concluída').slice(0, 4);
  const done = activities.filter(a => a.status === 'Concluída').slice(0, 2);
  renderCardList('home-today-cards', today);
  renderCardList('home-done-cards', done);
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
