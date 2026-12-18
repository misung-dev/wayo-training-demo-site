const demoInquiries = [
  { category: "상담", title: "상담 장소 변경 문의", message: "12월 1일 오후 7시에 예정된 상담 장소를 변경하고 싶습니다.", date: "2026-11-30", answer: "" },
  { category: "포인트", title: "와플 포인트 적립 확인", message: "상담을 완료했는데 포인트 적립 내역을 어디서 확인할 수 있나요?", date: "2026-11-28", answer: "안녕하세요, 와요+ 고객지원입니다. 상담 현황의 완료된 상담에서 적립 내역을 확인할 수 있습니다." },
];

function inquiryHeader(current) {
  return `${memberHeader("1:1 문의하기", "account")}<nav class="member-subtabs" aria-label="문의 메뉴">
    ${memberLink("inquiry-form", "문의 등록", current === "form" ? "selected" : "secondary")}
    ${memberLink("inquiries", "문의 내역", current === "list" ? "selected" : "secondary")}
  </nav>`;
}

memberPages["inquiry-form"] = () => `${inquiryHeader("form")}<div class="app-body home-flow">
  <article class="card">ⓘ 상담시간 평일 09:00 - 18:00<br><small>주말 및 공휴일 휴무</small></article>
  ${memberForm("member-inquiry", `
    <label>서비스 영역 <select name="category" required><option value="">서비스 영역을 선택해주세요</option><option>상담</option><option>포인트</option><option>기타</option></select></label>
    <label>제목 <input name="title" required maxlength="20" placeholder="제목을 입력해주세요"></label>
    <label>문의 내용 <textarea name="message" required rows="7" placeholder="문의 내용을 상세히 입력해주세요"></textarea></label>
  `, "문의 등록하기")}
</div>`;

memberPages.inquiries = () => `${inquiryHeader("list")}<div class="app-body home-flow">
  ${state.memberInquiries.map((item, index) => `<button type="button" class="secondary member-inquiry-row" data-action="member-inquiry-detail" data-index="${index}">
    <small>${memberText(item.category)} · ${item.answer ? "답변완료" : "답변대기"}</small>
    <strong>${memberText(item.title)}</strong><small>${item.date}</small></button>`).join("")}
</div>`;

memberPages["inquiry-detail"] = () => {
  const item = state.memberInquiries[state.memberInquiryIndex];
  return `${inquiryHeader("list")}<div class="app-body home-flow"><article class="card">
    ${memberLink("inquiries", "← 목록으로")}
    <p><small>${memberText(item.category)} · ${item.answer ? "답변완료" : "답변대기"} · ${item.date}</small></p>
    <h4>${memberText(item.title)}</h4><p class="member-message">${memberText(item.message)}</p>
    <section class="member-answer"><strong>${item.answer ? "답변 내용" : "답변을 기다리고 있어요"}</strong>
      <p>${item.answer || "빠른 시일 내에 답변해 드리겠습니다."}</p></section>
  </article></div>`;
};

const notificationExamples = [
  ["상담 일정 확정", "김상담 전문가와의 상담 일정이 확정되었어요."],
  ["김상담 전문가", "상담 관련 궁금한 점을 편하게 남겨 주세요."],
  ["상담 완료", "상담이 완료되었어요. 상담은 어떠셨나요?"],
  ["와플 포인트 적립", "상담 참여로 30,000P가 적립되었습니다."],
  ["상담 일정 변경", "상담 일정이 변경되었습니다."],
];
memberPages.notifications = () => `${memberHeader("알림", "home")}<div class="app-body home-flow">
  <div class="member-inline"><small>읽지 않은 알림 ${state.memberNotificationsRead ? 0 : 3}개</small>
    ${button("member-read-notifications", "모두 읽음", "secondary", state.memberNotificationsRead)}</div>
  ${notificationExamples.map(([title, description], index) => `<article class="card">
    <strong>${title}${index < 3 && !state.memberNotificationsRead ? ' <span class="member-unread" aria-label="읽지 않음">●</span>' : ""}</strong>
    <p>${description}</p></article>`).join("")}
</div>`;
