const memberCampaigns = [
  ["100세 시대 보험 리모델링", "30,000P", "40~60대", "보험 보유자"],
  ["새로운 부동산 세법 따라잡기", "10,000P", "주택 보유자", "절세 관심자"],
  ["은퇴후 연금 준비 점검", "50,000P", "중장년층", "노후 준비자"],
];
memberPages.search = () => `${memberTop("상담 찾기")}
  <div class="app-body home-flow">
    <input type="search" data-member-campaign-search placeholder="관심있는 상담을 검색해보세요" aria-label="상담 검색">
    <small data-campaign-count>3개의 상담을 찾았어요.</small>
    ${memberCampaigns.map(([title, points, ...tags], index) => `<article class="card member-campaign" data-campaign-title="${title}">
      <div class="member-inline"><strong>${title}</strong><strong class="member-unread">${points}</strong></div>
      <small>상담 · ${demo.minimumMinutes}분</small>
      <div class="member-inline"><span>${tags.map(tag => `<span class="badge">${tag}</span>`).join(" ")}</span>
      <button type="button" data-action="member-select-campaign" data-index="${index}">신청하기</button></div>
    </article>`).join("")}
  </div>${appTabs("member", "search")}`;
