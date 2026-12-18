expertPages["company"] = () => `<h3>소속 신청을 확인해주세요</h3>
      <p class="card">초대한 파트너사<br><strong>${demo.company}</strong></p>
      ${button("submit-company", demo.company + "에 소속 신청")}
      ${button("account", "나중에 신청하기", "secondary")}`;
