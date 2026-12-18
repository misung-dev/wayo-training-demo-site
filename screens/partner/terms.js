expertPages["terms"] = () => `<h3>서비스 이용에 동의해주세요</h3>
      <form id="signup-agreements" class="agreements">
        <label><input type="checkbox" id="all-agreements">전체 동의하기</label>
        <div class="card">
          ${["만 14세 이상입니다", "서비스 이용약관", "개인정보 처리방침", "개인정보 수집·이용 동의", "개인정보 제3자 제공 동의"].map(label => `<label><input type="checkbox" required>[필수] ${label}</label>`).join("")}
          <label><input type="checkbox">[선택] 마케팅 정보 수신 동의</label>
        </div>
        <p>선택 항목에 동의하지 않아도 가입할 수 있습니다.</p>
        <button>동의하고 계속하기</button>
      </form>`;
