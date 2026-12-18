const sampleChatRooms = [
  { id: "butterfly", name: demo.member, title: "외화저축설계", message: "네, 그럼 금요일 오후 2시에 뵙겠습니다.", time: "방금 전", unread: true },
  { id: "trip", name: "신나는여행", title: "자산 포트폴리오", message: "상담 전에 준비할 게 있을까요?", time: "1시간 전", unread: false },
];

expertPages.chat = () => {
  const room = sampleChatRooms.find(item => item.id === state.chatRoom);
  if (room) {
    return `${appHeader(room.name)}<div class="app-body home-flow">
      ${button("open-chat", "← 채팅 목록", "app-link")}
      <article class="card"><h4>${room.title}</h4><p>${room.message}</p><small>${room.time}</small></article>
      ${(state.expertChatMessages[room.id] || []).map(message => `<p class="card">${memberText(message)}</p>`).join("")}
      <form id="expert-chat-message">
        <input name="message" aria-label="메시지" placeholder="메시지 보내기" required>
        <button type="submit">보내기</button>
      </form>
    </div>${appTabs("expert", "chat")}`;
  }
  const rooms = state.chatFilter === "unread" ? sampleChatRooms.filter(item => item.unread) : sampleChatRooms;
  const filter = (id, label) => `<button type="button" data-action="chat-filter" data-filter="${id}"
    ${state.chatFilter === id ? 'aria-current="page"' : ""}>${label}</button>`;
  return `${appHeader("채팅")}<div class="app-body home-flow">
    <nav class="meeting-tabs chat-tabs" aria-label="채팅 목록 필터">${filter("all", "전체")}${filter("unread", "읽지 않음")}</nav>
    <input type="search" placeholder="고객 이름 또는 상담 제목으로 검색" aria-label="고객 이름 또는 상담 제목으로 검색" data-chat-search>
    <ul class="lead-list" aria-label="채팅 목록">${rooms.map(item => `<li class="card chat-item" data-chat-search-text="${item.name} ${item.title}">
      <button type="button" class="chat-row" data-action="open-chat-room" data-room="${item.id}">
        <span class="chat-avatar" aria-hidden="true">${item.name[0]}</span>
        <span class="chat-copy"><strong>${item.name}</strong><span>${item.title}</span><small>${item.message}</small></span>
        <small>${item.time}</small>
      </button>
    </li>`).join("")}</ul>
  </div>${appTabs("expert", "chat")}`;
};
