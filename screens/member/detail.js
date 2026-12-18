memberPages.detail = () => {
  const [title, points, ...tags] = memberCampaigns[state.memberCampaignIndex];
  return `${memberHeader("상담 안내", "search")}<div class="app-body home-flow">
  <div class="member-consultation-title"><h4>${title}</h4>${memberLink("invitation", "추천")}</div>
  <article class="card points-card"><small>예상 적립 와플 포인트</small><strong>${points}</strong></article>
  <article class="card"><h4>이런 분께 추천해요</h4><p>${tags.map(tag => `<span class="badge">${tag}</span>`).join(" ")}</p></article>
  <details class="card" open><summary><strong>상담 주제</strong></summary><ul><li>내가 가진 보험이 몇 세까지 보장되는지 확인합니다.</li><li>현재 보장과 준비할 항목을 안내해 드립니다.</li></ul></details>
  <article class="card"><h4>상담 정보</h4><p>상담 방식 · ${demo.location} / 최소 ${demo.minimumMinutes}분</p></article>
</div><footer class="member-footer">${button("open-application", "상담 신청하기")}</footer>`;
};
