import { useState } from "react";

export default function ReplyBox({ comment, setReply, addReply }) {
  const [text, setText] = useState("");

  const handleSubmit = () => {
    if (text) {
      addReply(comment.id, text);
    }
    setReply(false);
  };

  const cancelReply = () => {
    setReply(false);
  };

  return (
    <div className="reply-box">
      <textarea value={text} onChange={(e) => setText(e.target.value)} />
      <div className="reply-actions">
        <button onClick={handleSubmit}>submit</button>
        <button onClick={cancelReply}>cancel</button>
      </div>
    </div>
  );
}
