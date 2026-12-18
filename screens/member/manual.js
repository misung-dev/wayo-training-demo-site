// Phone captures from the customer manual, ordered by their position on each slide.
const memberManualImages = <!-- member-manual-images -->;
const memberManualChapters = [
  ["로그인", [3]],
  ["회원가입 및 기본 정보 입력", [3, 7, 8]],
  ["나에게 맞는 상담 확인하기", [9]],
  ["상담 찾기 및 신청하기", [12, 10, 11]],
  ["친구에게 상담 추천 받기", [13, 10]],
  ["전문가와 상담 일정 조율을 위한 채팅하기", [15, 14]],
  ["상담 현황", [17, 18, 16, 19]],
  ["전문가 및 상담 추천", [20, 21, 22]],
  ["후기 작성", [20, 23]],
  ["알림", [9, 24]],
  ["MBTI 등록", [25, 26]],
  ["추천인 코드 공유 및 등록", [25, 27]],
  ["1:1 문의 등록", [30, 29, 28]],
  ["1:1 문의 내역 확인", [33, 32, 31]],
];

memberPages.manual = () => {
  const [title, frames] = memberManualChapters[state.memberManualChapter];
  const frame = state.memberManualFrame;
  const image = memberManualImages[`image${frames[frame]}`];
  return `<div class="member-manual">
    <img class="member-manual-image" src="${image}" alt="${title} · 설명서 화면 ${frame + 1}">
    ${frames.length > 1 ? `<nav class="member-manual-controls" aria-label="설명서 화면 넘기기">
      ${button("member-manual-previous", "이전", "secondary", frame === 0)}
      <span>${frame + 1} / ${frames.length}</span>
      ${button("member-manual-next", "다음", "secondary", frame === frames.length - 1)}
    </nav>` : ""}
    ${frames[frame] === 3 ? button("member-login", "고객 홈으로", "member-manual-login") : ""}
  </div>`;
};
