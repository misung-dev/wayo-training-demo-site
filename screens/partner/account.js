expertPages["account"] = () => state.approval === "approved"
  ? `${appHeader("내 계정")}<div class="app-body home-flow">
    <section class="card approval-card">
      <img src="${manualImages.approved}" alt="">
      <small>✓ 기본 가입 완료</small>
      <h4>${demo.expert}님, 반갑습니다</h4>
      <p>계정 등록과 상담 활동 승인이 완료되었습니다.</p>
    </section>
    <section class="card"><h4>로그인 방법</h4><p>${state.provider || "네이버"} <span class="badge">연결됨</span></p></section>
    <section class="card"><span class="badge">승인 완료</span><h4>상담 활동 승인이 완료되었어요</h4>
      <p>상담 활동을 시작할 수 있습니다.</p>${button("enter-expert", "상담 활동 시작하기")}</section>
  </div>`
  : `<h3>내 계정</h3>
      <article class="card"><strong>기본 가입 완료</strong><p>${demo.expert}님, 반갑습니다</p><p>${state.provider} 연결됨</p></article>
      <article class="card"><strong>상담 활동 승인</strong>
        ${state.approval === "approved"
          ? `<p>상담 활동 승인이 완료되었어요</p><p>${demo.company}</p>${button("enter-expert", "상담 활동 시작하기")}`
          : state.approval === "pending"
            ? `<p>심사 중 · 관리자가 신청을 확인하고 있어요</p><p>${demo.company}</p>`
            : `<p>파트너사 초대 링크로 소속을 신청하고 관리자 승인을 받으세요.</p>${button("open-company", "상담 활동 승인 신청")}`}
      </article>`;
