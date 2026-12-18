// The customer app lists expert conversations under its 연락하기 tab.
memberPages.chat = () => `${appHeader("채팅")}
  <div class="app-body home-flow member-chat-list">
    <div class="member-chat-filter"><strong>전체</strong></div>
    <button type="button" class="member-chat-row" data-action="member-chat-room">
      <span class="avatar member-avatar" aria-hidden="true">${demo.expert[0]}</span>
      <span><strong>${demo.expert}</strong><small>상담 일정을 조율해 주세요.</small></span>
    </button>
  </div>${appTabs("member", "chat")}`;


memberPages["chat-room"] = () => `<div class="member-manual">
  <img class="member-manual-image" src="${memberManualImages.image14}" alt="${demo.expert} 전문가와의 상담 일정 채팅 예시">
  <nav class="member-manual-controls" aria-label="채팅 이동">
    ${button("member-chat", "채팅 목록", "secondary")}
  </nav>
</div>`;
