const meetingExamples = {
  contact: { name: "친절한바다", title: "자산 포트폴리오", time: "12월 4일 오후 2:00 희망", status: "일정 조율 중" },
  scheduled: { name: "고요한천사", title: "새로운 부동산 세법 따라잡기", time: "12월 4일 (금) 오후 3:00 · 온라인", status: "예약 확정" },
  completed: { name: "신나는여행", title: "외화저축설계", time: "12월 1일 (화) 오후 2:00 · 상담 시간 30분", status: "상담 완료" },
};

function meetingExampleCard(stage) {
  const example = meetingExamples[stage];
  return `<article class="card meeting-example" data-member-name="${example.name}">
    <span class="badge">${example.status}</span>
    <h4>${example.title} <span>· ${example.name}</span></h4>
    <p>${example.time}</p>
  </article>`;
}

expertPages.meetings = () => {
  const stages = [
    ["contact", "수락 고객", ["accepted"]],
    ["scheduled", "예약 확정", ["reserved", "inprogress", "pending_confirm"]],
    ["completed", "상담 완료", ["completed"]],
  ];
  const [active, , liveStatuses] = stages.find(([stage]) => stage === state.meetingTab);
  const controls = {
    accepted: button("open-schedule", "일정 등록"),
    pending_confirm: button("open-confirm", "상담 완료 확인"),
  };
  return `${appHeader("상담관리")}<div class="app-body home-flow">
    <nav class="meeting-tabs" aria-label="상담 단계">${stages.map(([stage, label, statuses]) =>
      `<button type="button" data-action="meeting-tab" data-stage="${stage}" ${stage === active ? 'aria-current="page"' : ""}>
        ${label}<span class="badge">${1 + Number(statuses.includes(state.status))}</span>
      </button>`).join("")}</nav>
    <label class="sr-only" for="meeting-search">닉네임 검색</label><input id="meeting-search" type="search" placeholder="닉네임 검색" data-lead-search>
    ${liveStatuses.includes(state.status) ? consultationCard(memberText(state.memberNickname), controls[state.status]) : ""}
    ${meetingExampleCard(active)}
  </div>${appTabs("expert", "meetings")}`;
};
