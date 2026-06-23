<div>
<div className="chat-container">
  <div className="chat-box">
    {messages.map((msg, index) => {
      const isOwnMessage = msg.senderId === userId;
      return (
        <div
          key={index}
          className={`chat-message ${
            isOwnMessage ? "own" : "received"
          }`}
        >
          {!isOwnMessage && (
            <img
              src={
                msg?.senderInfo?.profilePicture ||
                "/placeholder.png"
              }
              alt="Avatar"
              className="avatar"
            />
          )}
          <div className="bubble">
            <div className="message-text">{msg.message}</div>
            <div className="message-time">
              {new Date(msg.createdAt).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </div>
          </div>
          {isOwnMessage && (
            <img
              src={
                msg?.senderInfo?.profilePicture ||
                "/placeholder.png"
              }
              alt="Avatar"
              className="avatar avatar-own"
            />
          )}
        </div>
      );
    })}
  </div>
  <div ref={messagesEndRef} />
</div>
<div className="chat-input-container">
  <input
    type="text"
    value={message}
    className="chat-input"
    onChange={(e) => setMessage(e.target.value)}
    placeholder="Type your message..."
  />
  <button className="send-button" onClick={sendMessage}>
    Send
  </button>
</div>
</div>




/* new css  */
.chat-container {
    display: flex;
    flex-direction: column;
    /* height: 400px; */
  
    width: 100%;
    border: 1px solid #ddd;
    border-radius: 10px;
    overflow: hidden;
    background-color: rgb(87, 82, 82);
  }
  
  .chat-box {
    flex: 1;
    padding: 10px;
    overflow-y: auto; /* Enable vertical scrolling */
    display: flex;
    flex-direction: column;
    max-height: 200px; /* Adjust height to leave space for input */
    scrollbar-width: thin;
    scrollbar-color: #ccc transparent;
  }
  
  /* For WebKit Browsers */
  .chat-box::-webkit-scrollbar {
    width: 6px;
  }
  
  .chat-box::-webkit-scrollbar-thumb {
    background: #aaa;
    border-radius: 5px;
  }
  
  .chat-box::-webkit-scrollbar-track {
    background: transparent;
  }
  
  .chat-message {
    display: flex;
    align-items: flex-end;
    margin-bottom: 10px;
  }
  
  .own {
    justify-content: flex-end;
  }
  
  .received {
    justify-content: flex-start;
  }
  
  .avatar {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    margin-right: 8px;
  }
  
  .avatar-own {
    margin-right: 0;
    margin-left: 8px;
  }
  
  .bubble {
    padding: 8px 12px;
    border-radius: 15px;
    background-color: #f1f0f0;
    /* max-width: 60%; */
  }
  
  .own .bubble {
    background-color: #dcf8c6;
  }
  
  .message-text {
    font-size: 14px;
  }
  
  .message-time {
    font-size: 10px;
    text-align: right;
    color: gray;
  }
  
  /* Keep input field fixed */
  .chat-input {
    display: flex;
    padding: 10px;
    border-top: 1px solid #ddd;
    background: white;
    position: relative;
    bottom: 0;
    width: 100%;
  }
  
  .chat-input input {
    flex: 1;
    padding: 8px;
    border: none;
    border-radius: 5px;
    outline: none;
  }
  
  .chat-input button {
    margin-left: 10px;
    padding: 8px 15px;
    border: none;
    border-radius: 5px;
    background-color: #007bff;
    color: white;
    cursor: pointer;
  }
  