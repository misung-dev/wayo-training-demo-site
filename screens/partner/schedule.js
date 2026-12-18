expertPages["schedule"] = () => `${appHeader("일정 등록")}<div class="app-body">
  <article class="card"><strong>${demo.member}</strong><p>${demo.title} · ${demo.location}</p>
  <label>상담 시각<select form="schedule-form" name="slot">${Object.keys(demo.slots).map(slot => `<option${slot === state.slot ? " selected" : ""}>${slot}</option>`).join("")}</select></label></article>
  <form id="schedule-form"><button>일정 등록</button>${button("open-meetings", "돌아가기", "secondary")}</form>
</div>`;
