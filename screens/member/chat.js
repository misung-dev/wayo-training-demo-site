memberPages.chat = () => `${memberTop("채팅")}
  <div class="app-body home-flow member-chat-list">
    <nav class="member-subtabs" aria-label="채팅 필터">${memberLink("chat", "전체", "selected")}${memberLink("unread-chat", "읽지 않음")}</nav>
    <input type="search" data-member-chat-search placeholder="전문가 이름으로 검색" aria-label="전문가 이름으로 검색">
    <small>목록으로 들어가 채팅방을 확인할 수 있습니다.</small>
    ${memberChatRow()}
  </div>${appTabs("member", "chat")}`;

function memberChatRow() {
  return `<button type="button" class="member-chat-row" data-action="member-chat-room">
    <span class="avatar member-avatar" aria-hidden="true">${demo.expert[0]}</span>
    <span><strong>${demo.expert}</strong><small>환율과 저축 기간에 맞춰 차근차근 안내해 드릴게요.</small></span>
  </button>`;
}

memberPages["unread-chat"] = () => `${memberTop("채팅")}<div class="app-body home-flow">
  <nav class="member-subtabs" aria-label="채팅 필터">${memberLink("chat", "전체")}${memberLink("unread-chat", "읽지 않음", "selected")}</nav>
  ${state.memberChatRead ? "<p>읽지 않은 채팅이 없습니다.</p>" : memberChatRow()}
</div>${appTabs("member", "chat")}`;

memberPages["chat-room"] = () => `${memberHeader(demo.expert, "chat")}
  <div class="app-body home-flow member-chat-thread">
    <article class="card"><strong>${demo.title}</strong><p>상담 일정을 채팅으로 조율해 주세요.</p></article>
    <small>2026년 11월 30일</small>
    <p class="member-bubble">안녕하세요, ${memberText(state.memberNickname)}님. 12월 3일 오후 2시에 상담 가능하실까요?</p>
    <p class="member-bubble sent">안녕하세요! 오후 2시 가능합니다.</p>
    <p class="member-bubble">좋습니다. 오후 2시에 뵙겠습니다!</p>
    ${state.memberChatMessages.map(message => `<p class="member-bubble sent">${memberText(message)}</p>`).join("")}
  </div>
  <form class="member-composer" id="member-message"><input name="message" required placeholder="메시지 보내기" aria-label="메시지"><button type="submit">보내기</button></form>`;
