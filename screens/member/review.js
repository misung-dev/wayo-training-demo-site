memberPages.invitation = () => `${memberHeader("친구 초대", "home")}<div class="app-body home-flow">
  <article class="card member-highlight"><small>친구 초대</small><h4>${demo.expert} 전문가를 추천받았어요.</h4><p>추천받은 전문가의 상담을 완료하면 와플 포인트 적립 혜택이 있어요.</p></article>
  <article class="card"><small>친구가 참여한 상담</small><h4>100세 시대 보험 리모델링</h4><p>(주)선앤파트너스</p></article>
  <h4>친구가 추천한 전문가가 진행 중인 다른 상담</h4>
  <article class="card"><strong>새로운 부동산 세법 따라잡기</strong></article><article class="card"><strong>은퇴후 연금 준비 점검</strong></article>
  ${memberLink("detail", "상담 보기", "")}${memberLink("search", "추천 받지 않고 다른 상담 찾기")}
</div>`;

function completedMemberTitle() {
  return state.status === "completed" ? state.consultationTitle : memberCampaigns[0][0];
}

function completedMemberPage(share = false, kakao = false) {
  return `${memberTop("상담 현황")}${memberActivityTabs("completed")}<div class="app-body home-flow">
    <small>금액은 보상 와플 포인트 기준입니다.</small>
    <select aria-label="완료된 상담 정렬"><option>최근 종료 순</option><option>포인트 높은 순</option></select>
    <article class="card"><div class="member-inline"><strong>(주)선앤파트너스</strong>
      ${memberLink("recommend-share", '<span aria-hidden="true">↗</span><span class="sr-only">전문가 및 상담 공유</span>')}</div>
      <h4>${completedMemberTitle()}</h4><p>${demo.expert} · 2026년 11월 30일</p>
      <p class="member-unread">+30,000 P</p>
      ${state.memberReview ? "<strong>후기 작성 완료</strong>" : memberLink("review", "☆ 후기 작성", "")}
    </article>
  </div>${appTabs("member", "activity")}
  ${share ? `<section class="member-share-sheet" aria-label="공유">
    <strong>${demo.expert}에게 만족했다면 친구에게 공유해 보세요.</strong>
    ${memberLink("recommend-kakao", "카카오톡")}${button("member-copy-recommendation", "링크 복사", "secondary")}
    ${kakao ? memberLink("invitation", "친구에게 보이는 추천 화면 보기", "") : ""}
    ${memberLink("recommendations", "닫기")}
  </section>` : ""}`;
}
memberPages.recommendations = () => completedMemberPage();
memberPages["review-list"] = () => completedMemberPage();
memberPages["recommend-share"] = () => completedMemberPage(true);
memberPages["recommend-kakao"] = () => completedMemberPage(true, true);

memberPages.review = () => `${memberHeader("후기 작성", "review-list")}<div class="app-body home-flow">
  <article class="card"><small>오늘 만난</small><h4>${demo.expert}님</h4><p>${completedMemberTitle()}</p></article>
  ${memberForm("member-review", `<fieldset><legend>오늘 상담은 어떠셨나요?</legend>
    <div class="member-stars">${[1, 2, 3, 4, 5].map(rating => `<label><input type="radio" name="rating" value="${rating}" required>★<span class="sr-only">${rating}점</span></label>`).join("")}</div>
    </fieldset>
    <label>상담에서 가장 도움이 된 점 <textarea name="review" rows="4" placeholder="상담 후기를 남겨 주세요"></textarea></label>`, "후기 등록하기")}
</div>`;
