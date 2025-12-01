import React, { useEffect, useState } from 'react';

export default function ChatPage({ userId }) {
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [text, setText] = useState('');

  useEffect(() => {
    fetch(`/api/chat/${userId}`)
      .then(res => res.json())
      .then(setChats);
  }, [userId]);

  const sendMessage = async () => {
    if (!selectedChat) return;
    await fetch(`/api/chat/${selectedChat.id}/message`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, author: 'user' })
    });
    setText('');
  };

  return (
    <div className="d-flex mt-3">
      {/* Сайдбар */}
      <div style={{ width: 200, borderRight: '1px solid gray', paddingRight: 10 }}>
        {chats.map(c => (
          <div key={c.id} onClick={() => setSelectedChat(c)} className="mb-2 p-2 border">
            {c.title}
          </div>
        ))}
      </div>

      {/* Основная область */}
      <div className="flex-grow-1 ps-3">
        {selectedChat && selectedChat.Messages?.map(m => (
          <div key={m.id}><b>{m.author}:</b> {m.text}</div>
        ))}
        <div className="mt-2">
          <input value={text} onChange={e => setText(e.target.value)} className="form-control mb-2"/>
          <button className="btn btn-primary" onClick={sendMessage}>Send</button>
        </div>
      </div>
    </div>
  );
}
