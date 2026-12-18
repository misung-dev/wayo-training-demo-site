expertPages.home = () => `${profileHeader(demo.expert, "account")}
  <div class="app-body home-flow expert-home">
    <section class="card points-card expert-summary" aria-label="포인트 및 상담 요약">
      <div class="points-pair"><div><small>개인 보유 포인트</small><strong>200,000<small> P</small></strong></div><div><small>상담 예치 포인트</small><strong>100,000 P</strong></div></div>
      <div class="metrics">
        ${[
          ["예약 처리 중", state.status === "accepted" ? 2 : 1, "건"],
          ["예약 확정", ["reserved", "inprogress", "pending_confirm"].includes(state.status) ? 2 : 1, "건"],
          ["상담 완료", state.status === "completed" ? 2 : 1, "건"],
          ["상담 완료율", state.status === "completed" ? 40 : 25, "%"],
        ].map(([label, value, unit]) => `<div><small>${label}</small><strong>${value}<small> ${unit}</small></strong></div>`).join("")}
      </div>
    </section>
    <section><div class="section-heading"><h4>예정된 상담</h4>${button("open-scheduled", "전체보기", "secondary home-inline")}</div>
      ${button("open-scheduled", `<span class="upcoming-customer"><strong>${meetingExamples.scheduled.name}</strong> · ${meetingExamples.scheduled.title}</span><span class="upcoming-time">${meetingExamples.scheduled.time}</span>`, "card upcoming-meeting")}
    </section>
    <section>
      <div class="section-heading"><h4>신규 고객</h4>${button("open-leads", "고객 전체보기", "secondary home-inline")}</div>
      ${newCustomerList(true)}
    </section>
  </div>${appTabs("expert", "home")}`;
