memberPages["activity"] = () => {
  if (state.status === "none") return `${appHeader("상담 현황")}
    <div class="app-body home-flow"><p>아직 신청한 상담이 없습니다.</p>${button("member-search", "상담 찾기")}</div>
    ${appTabs("member", "activity")}`;
  const inStartWindow = Math.abs(state.now - demo.slots[state.slot]) <= 30;
  const minimumPassed = state.startedAt !== null && state.now >= state.startedAt + demo.minimumMinutes;
  const controls = {
    reserved: button("start", "상담 시작", "", !inStartWindow) + "<p>예약 시각 30분 전부터 30분 후까지 시작할 수 있어요.</p>",
    inprogress: button("open-end", "상담 종료", "", !minimumPassed),
    pending_confirm: "<p>전문가의 완료 확인을 기다리고 있어요.</p>",
  };
  const expert = ["requested", "accepted"].includes(state.status) ? "신청한 상담" : demo.expert;
  return `${appHeader("상담 진행 현황")}<div class="app-body">` + consultationCard(expert, controls[state.status]) + "</div>" + appTabs("member", "activity");
};
