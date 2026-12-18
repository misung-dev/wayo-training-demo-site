function memberActivityTabs(current) {
  return `<nav class="member-subtabs" aria-label="상담 현황 구분">${[
    ["activity", "상담 신청 현황", "requested"],
    ["active-consultation", "진행 중 상담", "active"],
    ["recommendations", "완료된 상담", "completed"],
  ].map(([page, label, type]) => memberLink(page, label, type === current ? "selected" : "secondary")).join("")}</nav>`;
}

memberPages.activity = () => memberActivity("requested");
memberPages["active-consultation"] = () => memberActivity("active");

function memberActivity(current) {
  const active = ["reserved", "inprogress", "pending_confirm"].includes(state.status);
  const requested = ["requested", "accepted"].includes(state.status);
  const inStartWindow = Math.abs(state.now - demo.slots[state.slot]) <= 30;
  const minimumPassed = state.startedAt !== null && state.now >= state.startedAt + demo.minimumMinutes;
  const controls = {
    requested: memberLink("chat", "상담 일정 조율하기"),
    accepted: memberLink("chat", "상담 일정 조율하기"),
    reserved: button("start", "상담 시작", "", !inStartWindow) + "<p>예약 시각 30분 전부터 30분 후까지 시작할 수 있어요.</p>",
    inprogress: button("open-end", "상담 종료", "", !minimumPassed),
    pending_confirm: "<p>전문가의 완료 확인을 기다리고 있어요.</p>",
  };
  const showConsultation = current === "requested" ? requested : active;
  return `${memberTop("상담 현황")}${memberActivityTabs(current)}<div class="app-body home-flow">
    ${showConsultation ? consultationCard(current === "requested" ? "신청한 상담" : demo.expert, controls[state.status]) : ""}
    ${current === "requested" && !requested ? `<article class="card"><h4>100세 시대 보험 리모델링</h4>
      <p class="member-unread">전문가 수락 · 일정 조율 중</p>${memberLink("chat", "상담 가능 일정 조율")}</article>` : ""}
    ${current === "active" && !active ? `<article class="card"><h4>100세 시대 보험 리모델링</h4>
      <p>예약 시각 30분 전부터 상담을 시작할 수 있습니다.</p>
      <p>11월 30일 (월) 오후 6:33</p>${memberLink("consultation-example", "상담 시작", "")}</article>` : ""}
  </div>${appTabs("member", "activity")}`;
}

memberPages["consultation-example"] = () => `${memberTop("상담 현황")}${memberActivityTabs("active")}
  <div class="app-body home-flow"><article class="card"><h4>100세 시대 보험 리모델링</h4>
    <p>상담 진행 중</p><p>상담 시작 · 오후 6:33</p>${memberLink("consultation-example-end", "상담 종료", "")}</article>
  </div>${appTabs("member", "activity")}`;
memberPages["consultation-example-end"] = () => `${memberHeader("상담 종료", "consultation-example")}
  <div class="app-body home-flow"><article class="card"><p>상담을 종료하시겠어요?</p>${memberLink("recommendations", "상담 종료 요청", "")}</article></div>`;
