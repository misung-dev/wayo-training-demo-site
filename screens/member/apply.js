memberPages["apply"] = () => `${appHeader("상담 신청하기")}<div class="app-body"><h4>희망 상담 일정</h4>
      <p>${demo.title} · ${demo.location}</p>
      <form id="application">
        <article class="card"><label>1순위 <span class="badge">필수</span><select name="slot">${Object.keys(demo.slots).map(slot => `<option>${slot}</option>`).join("")}</select></label></article><p>입력한 일정으로 바로 확정되지 않아요. 전문가와 실제 상담 일정을 함께 정합니다.</p>
        <button>상담 신청하기</button>
        ${button("back", "돌아가기", "secondary")}
      </form></div>`;
