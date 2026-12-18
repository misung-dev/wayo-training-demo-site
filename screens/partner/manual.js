// Images follow the order of the phone captures on each PowerPoint slide.
const manualImages = <!-- manual-images -->;
const manualChapters = [
  ["로그인", [5, 8, 7]],
  ["고객 목록 확인 및 확보", [12, 11, 10]],
  ["고객 상세 정보 확인", [13]],
  ["채팅", [13, 14, 15]],
  ["연락하기", [13, 16]],
  ["상담 일정 예약", [13, 18, 17]],
  ["상담 진행", [19]],
  ["상담 완료", [21, 22, 23]],
  ["후기 작성", [25, 24]],
  ["알림", [27, 26]],
  ["설정", [27, 28]],
  ["1:1 문의 등록", [29, 30]],
  ["1:1 문의 내역 확인", [33, 32, 31]],
];

function loginHotspots() {
  return `<button class="capture-hotspot naver-hit" type="button" data-action="expert-login" data-provider="네이버" aria-label="네이버로 계속하기"></button>
    <button class="capture-hotspot kakao-hit" type="button" data-action="expert-login" data-provider="카카오" aria-label="카카오로 계속하기"></button>`;
}

function bizLogin() {
  return `<div class="manual-capture biz-login">
    <img src="${manualImages.image5}" alt="WAYO+ Biz 로그인 화면">
    ${loginHotspots()}
  </div>`;
}

expertPages.manual = () => {
  const [title, frames] = manualChapters[state.manualChapter];
  const number = state.manualFrame;
  const loginFrame = frames[number] === 5;
  return `<div class="manual-capture${loginFrame ? " biz-login" : ""}">
    <img src="${manualImages["image" + frames[number]]}" alt="${title} · 설명서 화면 ${number + 1}">
    ${loginFrame ? loginHotspots() : ""}
    ${frames.length > 1 ? `<nav class="capture-controls" aria-label="설명서 화면 넘기기">
      ${button("manual-previous", "이전", "secondary", number === 0)}
      <span>${number + 1} / ${frames.length}</span>
      ${button("manual-next", "다음", "secondary", number === frames.length - 1)}
    </nav>` : ""}
  </div>`;
};
