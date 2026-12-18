memberPages.apply = () => `${memberHeader("상담 신청하기", "detail")}
  <div class="app-body home-flow">
    <form class="member-form card" id="application">
      <h4>상담 가능 일정 <span class="member-unread">*</span></h4>
      <small>가능한 날짜와 시작 시간을 우선순위대로 입력해 주세요.</small>
      ${[1, 2, 3].map(order => `<label class="member-schedule-option">${order}순위
        <select name="${order === 1 ? "slot" : `slot-${order}`}" ${order === 1 ? "required" : ""}>
          <option value="">일정을 입력해 주세요</option>
          ${Object.keys(demo.slots).map(slot => `<option>${slot}</option>`).join("")}
        </select>
      </label>`).join("")}
      <p class="member-schedule-note">입력한 일정으로 바로 확정되지 않아요. 전문가와 실제 상담 일정을 함께 정합니다.</p>
    </form>
    <article class="card"><h4>상담 정보 보호</h4><p>입력한 정보는 상담 진행에 사용됩니다.</p></article>
  </div>
  <footer class="member-footer"><button type="submit" form="application">상담 신청하기</button></footer>`;
