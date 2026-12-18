memberPages["end"] = () => `${appHeader("상담 종료")}<div class="app-body"><article class="card">
  <h4>상담을 종료할까요?</h4><p>종료 요청 후 전문가가 상담 완료를 확인합니다.</p>
  ${button("request-end", "종료 요청")}${button("cancel-end", "돌아가기", "secondary")}
</article></div>`;
