expertPages.home = () => `${profileHeader(demo.expert, "account")}
  <div class="app-body home-flow">
    <section class="card points-card expert-summary" aria-label="포인트 및 상담 요약">
      <div class="points-pair"><div><small>내 포인트</small><strong>200,000 P</strong></div><div><small>상담 예치 포인트</small><strong>100,000 P</strong></div></div>
      <div class="metrics">
        ${[
          ["예약 처리 중", state.status === "accepted" ? "2건" : "1건"],
          ["예약 확정", ["reserved", "inprogress", "pending_confirm"].includes(state.status) ? "2건" : "1건"],
          ["상담 완료", state.status === "completed" ? "2건" : "1건"],
          ["상담 완료율", state.status === "completed" ? "40%" : "25%"],
        ].map(([label, value]) => `<div><small>${label}</small><strong>${value}</strong></div>`).join("")}
      </div>
    </section>
    <section><div class="section-heading"><h4>예정된 상담</h4>${button("open-scheduled", "전체보기", "secondary")}</div>
      ${meetingExampleCard("scheduled")}
    </section>
    <section>
      <div class="section-heading"><h4>신규 고객</h4>${button("open-leads", "고객 전체보기", "app-link")}</div>
      ${newCustomerList(true)}
    </section>
  </div>${appTabs("expert", "home")}`;
