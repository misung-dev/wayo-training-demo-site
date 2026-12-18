const memberManualChapters = [
  ["login", "로그인"],
  ["signup", "회원가입 및 기본 정보 입력"],
  ["home", "나에게 맞는 상담 확인하기"],
  ["search", "상담 찾기 및 신청하기"],
  ["invitation", "친구에게 상담 추천 받기"],
  ["chat", "전문가와 상담 일정 조율을 위한 채팅하기"],
  ["activity", "상담 현황"],
  ["recommendations", "전문가 및 상담 추천"],
  ["review-list", "후기 작성"],
  ["notifications", "알림"],
  ["account", "MBTI 등록"],
  ["account", "추천인 코드 공유 및 등록"],
  ["account", "1:1 문의 등록"],
  ["inquiries", "1:1 문의 내역 확인"],
];

function memberLink(page, label, style = "secondary") {
  return `<button type="button" data-action="member-route" data-destination="${page}" class="${style}">${label}</button>`;
}

function memberHeader(title, backPage) {
  return `<header class="app-header member-page-header">
    ${backPage ? memberLink(backPage, '<span aria-hidden="true">‹</span><span class="sr-only">뒤로</span>') : ""}
    <h3>${title}</h3>
  </header>`;
}

function memberTop(title) {
  return `<header class="app-header member-top">
    <div><span class="wayo-mark" aria-hidden="true"></span> <strong>와요+</strong>
      ${memberLink("notifications", '<span aria-hidden="true">♧</span><span class="sr-only">알림</span>')}
      ${memberLink("account", '<span aria-hidden="true">⚙</span><span class="sr-only">내 계정</span>')}
    </div>${title ? `<h3>${title}</h3>` : ""}
  </header>`;
}

function memberForm(id, fields, label) {
  return `<form class="member-form card" id="${id}">${fields}<button type="submit">${label}</button></form>`;
}

function memberText(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}
