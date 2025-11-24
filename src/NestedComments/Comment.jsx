import { useState } from "react";
import ReplyBox from "./ReplyBox";

export default function Comment({
  comment,
  allComments,
  addReply,
  deleteComment,
}) {
  const [reply, setReply] = useState(false);
  if (!comment) {
    return;
  }
  return (
    <div className="comment">
      <div className="comment-content">
        <div className="message">{comment.value}</div>
        <div className="actions">
          <div style={{ color: "blue" }}>edit</div>
          {!reply && (
            <div style={{ color: "green" }} onClick={() => setReply(true)}>
              reply
            </div>
          )}
          <div
            style={{ color: "red" }}
            onClick={() => deleteComment(comment.id)}
          >
            delete
          </div>
        </div>
      </div>
      {reply && (
        <ReplyBox comment={comment} setReply={setReply} addReply={addReply} />
      )}
      {comment?.children.map((child) => {
        return (
          <Comment
            comment={allComments[child]}
            allComments={allComments}
            addReply={addReply}
            deleteComment={deleteComment}
          />
        );
      })}
    </div>
  );
}
