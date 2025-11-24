import Comment from "./Comment";
import data from "../commentsData.json";
import { useState } from "react";

export default function NestedComments() {
  const [commentData, setCommentData] = useState(data.comments);
  const addReply = (targetId, reply) => {
    const newId = Date.now();
    setCommentData((prev) => {
      const cloneDeep = JSON.parse(JSON.stringify(prev));
      cloneDeep[newId] = {
        id: newId,
        value: reply,
        parentId: targetId,
        children: [],
      };
      cloneDeep[targetId].children?.push(newId);
      return cloneDeep;
    });
  };

  const deleteComment = (targetId) => {
    setCommentData((prev) => {
      const cloneDeepCopy = JSON.parse(JSON.stringify(prev));
      cloneDeepCopy[cloneDeepCopy[targetId].parentId]?.children?.filter(
        (child) => child != targetId
      );
      delete cloneDeepCopy[targetId];
      return cloneDeepCopy;
    });
  };

  return (
    <Comment
      comment={commentData[1]}
      allComments={commentData}
      addReply={addReply}
      deleteComment={deleteComment}
    />
  );
}
