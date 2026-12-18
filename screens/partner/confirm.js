expertPages["confirm"] = () => `${appHeader("상담 완료 확인")}<div class="app-body">
  <article class="card"><p>${memberText(state.memberNickname)} 고객님의 상담 완료 요청을 확인할까요?</p>
  <p>확인하면 상담이 완료되며 포인트 정산이 진행됩니다.</p>
  ${button("confirm", "상담 완료 확인")}${button("open-meetings", "돌아가기", "secondary")}</article>
</div>`;
