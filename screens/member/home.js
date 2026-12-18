memberPages.home = () => `<header class="app-header profile-header">
  <h3>${demo.member} 님</h3>
  <span class="avatar member-avatar" aria-hidden="true">${demo.member[0]}</span>
</header>
  <div class="app-body home-flow">
    <article class="card points-card"><span>내 보유 와플 포인트</span><strong>0 P</strong></article>
    ${state.status === "requested" ? `<section><h4>상담 신청 현황</h4>${consultationPreview()}</section>` : ""}
    <section><h4>예정된 상담</h4>
      ${["accepted", "reserved", "inprogress"].includes(state.status) ? consultationPreview() : `<article class="card home-empty">
        <div><strong>예정된 상담이 없습니다</strong><p>새로운 상담을 신청해보세요</p></div>
        ${button("member-search", "상담 찾기", "secondary")}
      </article>`}
    </section>
    <section><h4>나에게 맞는 상담</h4>${campaignCard()}</section>
  </div>${appTabs("member", "home")}`;
