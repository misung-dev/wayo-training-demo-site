memberPages.signup = () => `${memberHeader("멤버십 가입 동의", "login")}
  <div class="app-body home-flow">${memberForm("member-signup", [
    "본인은 만 14세 이상입니다", "서비스 이용약관 동의", "개인정보처리방침",
    "개인정보 수집·이용 동의", "개인정보 제공 동의", "마케팅 정보 수신 동의",
  ].map((label, index) => `<label class="member-check"><input type="checkbox" ${index < 5 ? "required" : ""}> ${label} [${index < 5 ? "필수" : "선택"}]</label>`).join(""), "동의하고 계속하기")}</div>`;

memberPages["profile-setup"] = () => `${memberHeader("멤버십 정보 설정", "signup")}
  <div class="app-body home-flow"><p>서비스 이용을 위해 닉네임을 먼저 설정해 주세요.</p>
    ${memberForm("member-profile", `
      <label>닉네임 <input name="nickname" required maxlength="12" value="${memberText(state.memberNickname)}"></label>
      <label>전화번호 <input type="tel" placeholder="010-1234-5678"></label>
      <label>성별 <select><option>선택</option><option>여성</option><option>남성</option></select></label>
      <label>생년월일 <input inputmode="numeric" maxlength="6" placeholder="199003"></label>
      <label>상담 희망 지역 <select><option>선택</option><option>서울</option><option>경기</option></select></label>
    `, "저장하기")}
  </div>`;

memberPages.account = () => `${memberHeader("내 계정", "home")}<div class="app-body home-flow">
  <article class="card member-profile-card"><span class="avatar member-avatar">${memberText(state.memberNickname[0])}</span><strong>프로필 사진</strong></article>
  <article class="card member-menu"><h4>개인정보</h4>${memberLink("profile-setup", "멤버십 정보 수정")}</article>
  <article class="card member-menu"><h4>MBTI (선택)</h4>${memberLink("mbti", state.memberMbti || "나의 성향 알아보기")}</article>
  <article class="card member-menu"><h4>내 추천인 코드</h4><p>상담·전문가 추천에 공통으로 사용하는 개인 코드입니다.</p>
    ${memberLink("referral-share", "<strong>ABCD2345</strong> · 공유")}
  </article>
  ${memberLink("referral-code", "추천인 코드 입력")}
  ${memberLink("referral-share", "친구 추천하기")}
  ${memberLink("inquiry-form", "1:1 문의하기")}
  ${memberLink("login", "로그아웃")}
</div>${appTabs("member")}`;

const mbtiChoices = [
  ["나는 어떤 편인가요?", ["E", "나는 외향적인 편이다"], ["I", "나는 내향적인 편이다"]],
  ["정보를 어떻게 받아들이나요?", ["S", "구체적인 사실을 먼저 본다"], ["N", "가능성과 의미를 먼저 본다"]],
  ["어떻게 결정하나요?", ["T", "논리와 기준을 중요하게 생각한다"], ["F", "사람과 관계를 중요하게 생각한다"]],
  ["일상을 어떻게 보내나요?", ["J", "계획을 세워 움직인다"], ["P", "상황에 맞춰 움직인다"]],
];

memberPages.mbti = () => {
  const step = state.memberMbtiAnswers.length;
  const [question, ...choices] = mbtiChoices[step];
  return `${memberHeader("MBTI 알아보기", "account")}<div class="app-body home-flow">
    <small>질문 ${step + 1} / 4</small>
    <progress max="4" value="${step + 1}" aria-label="질문 진행률"></progress>
    <h4>${question}</h4><small>나에게 더 가까운 답을 하나 선택해 주세요.</small>
    ${memberForm("member-mbti", choices.map(([value, label]) => `<label class="member-check">
      <input type="radio" name="choice" value="${value}" required> <strong>${value}</strong> ${label}</label>`).join(""), step === 3 ? "저장하기" : "다음")}
    ${memberLink("account", "나중에 할게요")}
  </div>`;
};

memberPages["referral-code"] = () => `${memberHeader("추천인 코드 입력", "account")}<div class="app-body home-flow">
  <h4>추천인 코드가 있나요?</h4><p>와요+ 앱을 추천해 준 분의 코드를 입력해 주세요.</p>
  ${memberForm("member-referral", '<label>추천인 코드 <input name="code" required autocomplete="off" maxlength="12"></label>', "코드 확인")}
  ${state.memberReferral ? `<p>추천인 코드 ${memberText(state.memberReferral)} 등록 완료</p>` : ""}
  ${memberLink("account", "나중에 하기")}
</div>`;

memberPages["referral-share"] = () => `${memberHeader("친구 추천하기", "account")}<div class="app-body home-flow">
  <article class="card"><h4>내 추천인 코드</h4><p><input value="ABCD2345" readonly aria-label="내 추천인 코드"></p>
  ${button("member-copy-code", "추천인 코드 복사")}</article>
</div>`;
