"use strict";

// Based on Wayo's partner login and publisher consultation-card-states fixtures.
// All people, credentials and times below are local teaching examples.
const demo = {
  member: "용감한나비",
  expert: "김상담",
  company: "와요 교육 파트너사",
  title: "금융 상담",
  location: "온라인",
  minimumMinutes: 30,
  slots: { "14:00": 14 * 60, "15:00": 15 * 60 },
};

const initialState = () => ({
  memberPage: "login",
  expertPage: "login",
  status: "none",
  now: 13 * 60,
  slot: "14:00",
  provider: "",
  approval: "none",
  startedAt: null,
  manualChapter: 0,
  manualFrame: 0,
  memberManualChapter: 0,
  memberManualFrame: 0,
  meetingTab: "contact",
  chatFilter: "all",
  chatRoom: null,
});

let state = initialState();
const business = document.querySelector("#business");
const member = document.querySelector("#member");
const expertLoginMarkup = business.innerHTML;
const memberLoginMarkup = member.innerHTML;
const phoneClocks = document.querySelectorAll(".phone-clock");
const announcement = document.querySelector("#announcement");
const advance = document.querySelector("#advance");

const labels = {
  requested: "상담 신청 완료",
  accepted: "일정 조율 중",
  reserved: "예정 상담",
  inprogress: "상담 진행 중",
  pending_confirm: "완료 승인 대기",
  completed: "상담 완료",
};

function button(action, label, className = "", disabled = false) {
  return `<button type="button" data-action="${action}" class="${className}" ${disabled ? "disabled" : ""}>${label}</button>`;
}

function formatTime(minutes) {
  return [Math.floor(minutes / 60), minutes % 60].map(value => String(value).padStart(2, "0")).join(":");
}

function consultationCard(person, controls = "") {
  const hasSchedule = !["requested", "accepted"].includes(state.status);
  return `<article class="card" data-member-name="${person}">
    <strong>${demo.title}</strong>
    <p>${person} · ${demo.location}</p>
    <p>${hasSchedule ? `예약 시각 ${state.slot} · 최소 ${demo.minimumMinutes}분` : "희망 시각 " + state.slot}</p>
    <p><strong>${labels[state.status]}</strong></p>
    ${controls}
  </article>`;
}

function appHeader(title) {
  return `<header class="app-header"><h3>${title}</h3></header>`;
}

function profileHeader(name, action) {
  return `<header class="app-header profile-header"><h3>${name} 님</h3>
    <button type="button" class="avatar" data-action="${action}" aria-label="프로필">${name[0]}</button>
  </header>`;
}

const tabIcons = {
  clipboardList: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01",
  chat: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
  "home": "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
  "search": "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
  "calendar": "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  "userGroup": "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
};

function appTabs(role, current) {
  const tabs = role === "expert"
    ? [["home", "expert-home", "홈", "home"], ["leads", "open-leads", "신규 고객", "userGroup"], ["meetings", "open-meetings", "상담관리", "calendar"], ["chat", "open-chat", "연락하기", "chat"]]
    : [["home", "back", "홈", "home"], ["search", "member-search", "상담 찾기", "search"], ["activity", "member-activity", "상담 현황", "clipboardList"], ["chat", "member-chat", "연락하기", "chat"]];
  return `<nav class="app-tabs" aria-label="하단 메뉴">${tabs.map(([page, action, label, icon]) =>
    `<button type="button" data-action="${action}" ${page === current ? 'aria-current="page"' : ""}><span class="tab-icon"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${tabIcons[icon]}"/></svg></span><span class="tab-label">${label}</span></button>`).join("")}</nav>`;
}

function campaignCard() {
  const action = state.status === "none" ? "open-detail" : "member-activity";
  return `<article class="card"><span class="badge">금융 상담</span><p><strong>${demo.title}</strong></p>
    <p>${demo.location} · 최소 ${demo.minimumMinutes}분</p>
    ${button(action, state.status === "none" ? "상담 상세 보기" : "상담 현황", "secondary")}
  </article>`;
}

function consultationPreview() {
  return `<article class="card"><strong>${demo.title}</strong><p>${labels[state.status]}</p>
    ${button("member-activity", "상담 현황", "app-link")}</article>`;
}

const exampleLeads = [
  { name: "신나는여행", title: "외화저축설계", summary: "남성 · 50대 · 서울특별시 강남구 삼성동", slots: ["12/3 14:00", "12/4 언제든 가능"] },
  { name: "고요한천사", title: "새로운 부동산 세법 따라잡기", summary: "여성 · 40대 · 서울특별시 마포구", slots: ["12/4 15:00"] },
];

function newCustomerList(compact = false) {
  const live = { name: demo.member, title: demo.title, summary: "온라인 상담", slots: [`1순위 ${state.slot}`], live: true };
  const leads = state.status === "requested" ? [live, ...exampleLeads] : exampleLeads;
  return `<ul class="lead-list ${compact ? "lead-carousel" : ""}" aria-label="신규 고객">${leads.map(lead => `<li class="card lead-card" data-member-name="${lead.name}">
    <div class="lead-row"><div><span class="badge">신규 고객</span><h4>${lead.name}</h4>
    <strong class="lead-topic">${lead.title}</strong><p>${lead.summary}</p></div>
    ${lead.live ? button("open-accept", "상담 수락") : button("manual-leads", "상담 수락")}</div>
    <div class="availability"><small>상담 가능 일정</small>
    <div>${lead.slots.map(slot => `<span>${slot}</span>`).join("")}</div></div>
  </li>`).join("")}</ul>`;
}

const expertPages = { login: () => bizLogin() };
const memberPages = { login: () => memberLoginMarkup };

<!-- screen-js -->

const renderedScreens = new Map([
  [business, expertLoginMarkup],
  [member, memberLoginMarkup],
]);

function updateScreen(panel, markup) {
  if (renderedScreens.get(panel) === markup) return;
  panel.innerHTML = markup;
  panel.scrollTop = 0;
  renderedScreens.set(panel, markup);
}

const directPages = {
  expert: [["approved", "승인 완료"], ["home", "홈"]],
  member: [
    ...memberManualChapters.map(([label], index) => [index === 0 ? "login" : `manual-${index}`, label]), ["home", "시연 고객 홈"], ["apply", "시연 상담 신청"], ["activity", "시연 상담 현황"],
  ],
};

function renderPagePickers() {
  for (const [role, pages] of Object.entries(directPages)) {
    const picker = document.querySelector(`#${role}-pages`);
    if (!picker.hasChildNodes()) {
      const panelId = role === "expert" ? "business" : "member";
      const links = entries => entries.map(([page, label]) =>
        `<button type="button" data-role="${role}" data-page="${page}" aria-controls="${panelId}">${label}</button>`).join("");
      const entries = role === "expert"
        ? [...pages, ...manualChapters.map(([label], index) => [`manual-${index}`, label])]
        : pages;
      picker.innerHTML = links(entries);
    }
    let current = role === "expert" ? state.expertPage : state.memberPage;
    if (current === "manual") {
      current = `manual-${role === "expert" ? state.manualChapter : state.memberManualChapter}`;
    }
    if (role === "expert" && current === "account" && state.approval !== "none") current = state.approval;
    for (const item of picker.querySelectorAll("button")) {
      if (item.dataset.page === current) item.setAttribute("aria-current", "true");
      else item.removeAttribute("aria-current");
    }
  }
}

function prepareConsultation(status) {
  state.status = status;
  state.startedAt = status === "inprogress" ? demo.slots[state.slot] : null;
  state.now = state.startedAt === null ? initialState().now : state.startedAt + demo.minimumMinutes;
  if (state.expertPage === "accept" && status !== "requested") state.expertPage = "meetings";
  if (state.expertPage === "schedule" && status !== "accepted") state.expertPage = "meetings";
  if (state.expertPage === "confirm" && status !== "pending_confirm") state.expertPage = "meetings";
  if (state.memberPage === "end" && status !== "inprogress") state.memberPage = "activity";
}

function jumpToPage(role, page) {
  if (role === "expert") {
    if (page.startsWith("manual-")) {
      state.manualChapter = Number(page.split("-")[1]);
      state.manualFrame = 0;
      state.expertPage = "manual";
      render();
      return;
    }
    if (page === "accept") prepareConsultation("requested");
    if (page === "schedule") prepareConsultation("accepted");
    if (page === "confirm") prepareConsultation("pending_confirm");
    if (["account", "company", "pending", "approved"].includes(page)) {
      state.provider ||= "카카오";
      state.approval = ["pending", "approved"].includes(page) ? page : "none";
    }
    if (["home", "leads", "accept", "schedule", "meetings", "confirm"].includes(page)) {
      state.approval = "approved";
    }
    state.expertPage = ["pending", "approved"].includes(page) ? "account" : page;
  } else {
    if (["detail", "apply"].includes(page) && state.status !== "none") prepareConsultation("none");
    if (page === "end") prepareConsultation("inprogress");
    if (page.startsWith("manual-")) {
      state.memberManualChapter = Number(page.slice("manual-".length));
      state.memberManualFrame = 0;
      state.memberPage = "manual";
    } else {
      state.memberPage = page;
    }
  }
  render();
}

function render() {
  renderPagePickers();
  business.classList.toggle("capture-view", ["manual", "login"].includes(state.expertPage));
  updateScreen(business, expertPages[state.expertPage]());
  member.classList.toggle("capture-view", ["manual", "chat-room"].includes(state.memberPage));
  updateScreen(member, memberPages[state.memberPage]());
  const time = formatTime(state.now);
  document.querySelector("#clock").textContent = `시연 시각 ${time}`;
  for (const clock of phoneClocks) {
    clock.dateTime = time;
    clock.textContent = time;
  }
  const waitingForStart = state.status === "reserved" && state.now < demo.slots[state.slot];
  const waitingForEnd = state.status === "inprogress" && state.now < state.startedAt + demo.minimumMinutes;
  document.querySelector("#approve").hidden = state.approval !== "pending";
  advance.hidden = !waitingForStart && !waitingForEnd;
  advance.textContent = waitingForStart ? "예약 시각으로 이동" : "최소 상담시간 지난 시점으로 이동";
}

const actions = {
  reset: () => { state = initialState(); },
  "manual-leads": () => {
    state.manualChapter = 1;
    state.manualFrame = 1;
    state.expertPage = "manual";
  },
  "open-scheduled": () => {
    state.meetingTab = "scheduled";
    state.expertPage = "meetings";
  },
  "expert-login": trigger => {
    state.provider = trigger.dataset.provider;
    state.approval = "approved";
    state.expertPage = "account";
  },
  "manual-previous": () => { state.manualFrame -= 1; },
  "manual-next": () => { state.manualFrame += 1; },
  "meeting-tab": trigger => { state.meetingTab = trigger.dataset.stage; },

  verify: () => { state.expertPage = "terms"; },
  register: () => { state.expertPage = "account"; },
  account: () => { state.expertPage = "account"; },
  "open-company": () => { state.expertPage = "company"; },
  "submit-company": () => {
    state.approval = "pending";
    state.expertPage = "account";
  },
  approve: () => { state.approval = "approved"; },
  "enter-expert": () => { state.expertPage = "home"; },
  "member-manual-previous": () => { state.memberManualFrame -= 1; },
  "member-manual-next": () => { state.memberManualFrame += 1; },
  "member-chat": () => { state.memberPage = "chat"; },
  "member-chat-room": () => { state.memberPage = "chat-room"; },
  "member-login": () => { state.memberPage = "home"; },
  "member-search": () => { state.memberPage = "search"; },
  "member-activity": () => { state.memberPage = "activity"; },
  "open-detail": () => { state.memberPage = "detail"; },
  "open-application": () => { state.memberPage = "apply"; },
  back: () => { state.memberPage = "home"; },
  "expert-home": () => { state.expertPage = "home"; },
  "open-chat": () => {
    state.expertPage = "chat";
    state.chatRoom = null;
  },
  "chat-filter": trigger => { state.chatFilter = trigger.dataset.filter; },
  "open-chat-room": trigger => { state.chatRoom = trigger.dataset.room; },
  "open-leads": () => { state.expertPage = "leads"; },
  "open-meetings": () => { state.expertPage = "meetings"; },
  "open-accept": () => { state.expertPage = "accept"; },
  "open-schedule": () => { state.expertPage = "schedule"; },
  "open-confirm": () => { state.expertPage = "confirm"; },
  accept: () => {
    state.status = "accepted";
    state.expertPage = "meetings";
    state.meetingTab = "contact";
  },
  advance: () => {
    state.now = state.status === "reserved" ? demo.slots[state.slot] : state.startedAt + demo.minimumMinutes;
  },
  start: () => {
    state.startedAt = state.now;
    state.status = "inprogress";
  },
  "open-end": () => { state.memberPage = "end"; },
  "cancel-end": () => { state.memberPage = "activity"; },
  "request-end": () => {
    state.memberPage = "activity";
    state.status = "pending_confirm";
    state.meetingTab = "scheduled";
    if (["home", "leads"].includes(state.expertPage)) state.expertPage = "meetings";
  },
  confirm: () => {
    state.status = "completed";
    state.meetingTab = "completed";
    state.expertPage = "meetings";
  },
};

document.addEventListener("click", event => {
  const shortcut = event.target.closest("button[data-page]");
  if (shortcut) {
    jumpToPage(shortcut.dataset.role, shortcut.dataset.page);
    return;
  }
  const policyButton = event.target.closest("button[data-document]");
  if (policyButton) {
    const dialog = document.querySelector("#policy");
    dialog.querySelector("h2").textContent = policyButton.textContent;
    dialog.querySelector("iframe").srcdoc = document.getElementById(policyButton.dataset.document).value;
    dialog.showModal();
    return;
  }
  const trigger = event.target.closest("button[data-action]");
  if (!trigger || trigger.disabled) return;
  const previousStatus = state.status;
  const panel = trigger.closest(".phone-content");
  actions[trigger.dataset.action](trigger);
  render();
  if (previousStatus !== state.status) announcement.textContent = labels[state.status] || "";
  const nextPanel = panel || (["reset", "approve"].includes(trigger.dataset.action) ? business : member);
  const nextControl = nextPanel.querySelector("button:not(:disabled), input");
  nextControl?.focus({ preventScroll: true });
});

document.addEventListener("input", event => {
  if (event.target.matches("[data-chat-search]")) {
    const query = event.target.value.trim();
    for (const row of business.querySelectorAll("[data-chat-search-text]")) {
      row.hidden = !row.dataset.chatSearchText.includes(query);
    }
    return;
  }
  if (!event.target.matches("[data-lead-search]")) return;
  const term = event.target.value.trim();
  for (const card of business.querySelectorAll("[data-member-name]")) {
    card.hidden = !card.dataset.memberName.includes(term);
  }
});

document.addEventListener("change", event => {
  const form = event.target.closest(".agreements");
  if (!form) return;
  const all = form.querySelector("#all-agreements");
  const items = [...form.querySelectorAll('input[type="checkbox"]')].filter(item => item !== all);
  if (event.target === all) {
    items.forEach(item => { item.checked = all.checked; });
  } else {
    const checkedCount = [...items].filter(item => item.checked).length;
    all.checked = checkedCount === items.length;
    all.indeterminate = checkedCount > 0 && !all.checked;
  }
});

document.addEventListener("submit", event => {
  const form = event.target;
  if (form.id === "signup-agreements") {
    event.preventDefault();
    if (!form.checkValidity()) return;
    state.expertPage = "profile";
  } else if (form.id === "application") {
    event.preventDefault();
    const values = new FormData(form);
    state.slot = values.get("slot");
    state.memberPage = "activity";
    state.status = "requested";
    if (state.expertPage === "meetings") state.expertPage = "leads";
    announcement.textContent = labels.requested;
  } else if (form.id === "schedule-form") {
    event.preventDefault();
    state.slot = new FormData(form).get("slot");
    state.status = "reserved";
    state.meetingTab = "scheduled";
    state.expertPage = "meetings";
  } else {
    return;
  }
  render();
});

render();
