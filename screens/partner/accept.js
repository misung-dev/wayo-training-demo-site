expertPages["accept"] = () => `${appHeader("상담 수락 및 포인트 예치")}<div class="app-body">
  <article class="card"><strong>${memberText(state.memberNickname)}</strong><p>${state.consultationTitle}</p><p>1순위 ${state.slot}</p></article>
  <p>상담 수락 시 3,000 P가 예치됩니다.</p>
  ${button("accept", "개인 포인트 예치 후 상담 수락")}
  ${button("open-leads", "돌아가기", "secondary")}
</div>`;
