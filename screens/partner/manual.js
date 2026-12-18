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

// Button bounds on the 190 × 399 reference previews, in left/top/width/height order.
// A numeric destination opens another capture. A string invokes an existing demo action.
const manualControls = {
  5: [
    ["네이버로 계속하기", 31, 166, 128, 21, "expert-login", 'data-provider="네이버"'],
    ["카카오로 계속하기", 31, 192, 128, 21, "expert-login", 'data-provider="카카오"'],
    ["서비스 이용약관", 44, 224, 44, 18, null, 'data-document="expert-terms"'],
    ["개인정보처리방침", 100, 224, 49, 18, null, 'data-document="expert-privacy"'],
  ],
  8: [["선택한 파트너사에 소속 신청", 12, 140, 166, 24, "manual-approved"], ["나중에 신청하기", 12, 170, 166, 21, "manual-approved"]],
  10: [["상담 수락", 130, 237, 46, 25, 11]],
  11: [["닫기", 148, 57, 24, 27, 12], ["포인트 예치 후 상담 수락", 19, 290, 151, 23, 13], ["다음에 하기", 19, 316, 151, 25, 12]],
  12: [["상담 수락", 130, 140, 46, 24, 11]],
  13: [["뒤로", 0, 0, 32, 32, 12], ["음성 통화", 10, 335, 76, 27, 16], ["채팅하기", 89, 335, 91, 27, 15], ["일정 확정", 71, 365, 110, 27, 18]],
  14: [["용감한나비 채팅", 8, 141, 175, 57, 15], ["신나는여행 채팅", 8, 199, 175, 56, "manual-trip-chat"]],
  15: [["채팅 목록", 0, 0, 28, 30, 14], ["음성 통화", 138, 0, 25, 30, 16], ["일정 등록", 132, 36, 38, 23, 18], ["메시지 보내기", 162, 369, 27, 28, "manual-open-chat"]],
  16: [["통화 종료", 96, 242, 39, 38, 15], ["통화 화면 닫기", 143, 79, 29, 29, 15]],
  17: [["연락하기", 15, 220, 78, 21, 15], ["일정 변경", 98, 220, 77, 21, 18]],
  18: [["닫기", 151, 52, 27, 32, 13], ["일정 확정", 17, 315, 158, 25, 17]],
  21: [["상담 완료 확인", 14, 263, 107, 24, 22], ["상담 이어하기", 124, 263, 52, 24, 15]],
  22: [["취소", 23, 215, 69, 28, 21], ["확인", 96, 215, 70, 28, 23]],
  23: [["상담 기록 보기", 130, 195, 46, 22, 25]],
  24: [["뒤로", 0, 0, 31, 31, 25]],
  25: [["닫기", 153, 190, 31, 31, 23], ["후기 작성", 10, 367, 169, 24, 24]],
  26: [["뒤로", 0, 0, 31, 31, 27], ["새로운 고객", 8, 66, 176, 56, 12], ["상담 일정 확정", 8, 125, 176, 55, 17], ["상담 종료 요청", 8, 180, 176, 55, 21], ["채팅 알림", 8, 235, 176, 56, 15]],
  27: [["알림", 136, 0, 22, 30, 26], ["설정", 159, 0, 29, 30, 29], ["프로필", 156, 30, 32, 30, 28], ["전체보기", 146, 179, 35, 27, "open-scheduled"], ["고객 전체보기", 131, 291, 49, 25, "open-leads"]],
  28: [["뒤로", 0, 0, 31, 31, 29]],
  29: [["뒤로", 0, 0, 31, 31, 27], ["알림 설정", 10, 139, 169, 27, 26], ["1:1 문의하기", 10, 236, 169, 27, 30], ["로그아웃", 10, 304, 169, 29, "manual-logout"]],
  30: [["뒤로", 0, 0, 31, 31, 29], ["문의 내역", 100, 32, 78, 24, 33]],
  31: [["문의 등록", 10, 32, 77, 24, 30], ["문의 내역", 101, 32, 77, 24, 33], ["목록으로", 13, 69, 55, 24, 33]],
  32: [["문의 등록", 10, 32, 77, 24, 30], ["문의 내역", 101, 32, 77, 24, 33], ["목록으로", 13, 69, 55, 24, 33]],
  33: [["뒤로", 0, 0, 31, 31, 29], ["문의 등록", 10, 32, 77, 24, 30], ["상담 장소 변경 문의", 10, 64, 171, 43, 32], ["상담 예치 포인트 확인", 10, 109, 171, 39, 31]],
};

const manualTabs = [
  ["홈", "expert-home"],
  ["신규 고객", "open-leads"],
  ["상담관리", "open-meetings"],
  ["연락하기", "open-chat"],
];

function captureControls(frame) {
  const controls = manualControls[frame] || [];
  const tabs = [10, 12, 14, 17, 19, 21, 23, 27].includes(frame)
    ? manualTabs.map(([label, action], index) => [label, index * 47.5, 371, 47.5, 28, action])
    : [];
  return [...controls, ...tabs].map(([label, x, y, width, height, destination, attributes = ""]) => {
    const action = Number.isInteger(destination)
      ? `data-action="manual-open-frame" data-frame="${destination}"`
      : destination ? `data-action="${destination}"` : "";
    return `<button type="button" class="capture-hotspot" aria-label="${label}" ${action} ${attributes}
      style="left:${x / 1.9}%;top:${y / 3.99}%;width:${width / 1.9}%;height:${height / 3.99}%"></button>`;
  }).join("");
}

expertPages.manual = () => {
  const [title, frames] = manualChapters[state.manualChapter];
  return `<div class="manual-gallery" data-start-frame="${state.manualFrame}" ${frames.length > 1 ? 'tabindex="0" role="region"' : ""} aria-label="${title}">
    ${frames.map((frame, index) => `<div class="manual-capture${frame === 5 ? " biz-login" : ""}">
      <img src="${manualImages["image" + frame]}" alt="${title} · 설명서 화면 ${index + 1}" draggable="false">
      ${captureControls(frame)}
    </div>`).join("")}
  </div>`;
};
