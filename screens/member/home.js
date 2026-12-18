memberPages.home = () => `${memberTop("")}<div class="app-body home-flow">
  <div class="profile-header">
  <h3>${memberText(state.memberNickname)} 님</h3>
  <span class="avatar member-avatar" aria-hidden="true">${memberText(state.memberNickname[0])}</span>
</div>
    <article class="card member-home-banner"><strong>내일을 위한 자산관리, 지금 시작해요</strong><p>믿을 수 있는 전문가와 함께하는 상담</p></article>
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
