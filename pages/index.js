import { useEffect, useState } from "react";
import io from "socket.io-client";

const socket = io(process.env.NEXT_PUBLIC_SOCKET_URL);

export default function Home() {
  const [bidderId, setBidderId] = useState("");
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  useEffect(() => {
    socket.on("update-comments", (data) => {
      setComments((prev) => [...prev, data]);
    });
    socket.on("error-msg", (msg) => alert(msg));
    return () => socket.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!bidderId || !comment) return;
    socket.emit("new-comment", { bidderId, comment });
    setComment("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>📺 Live Comments Dashboard</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Bidder ID (e.g. B101)"
          value={bidderId}
          onChange={(e) => setBidderId(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Your Comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
        />
        <button type="submit">Send Comment</button>
      </form>
      <hr />
      <ul>
        {comments.map((c, i) => (
          <li key={i}>
            <strong>{c.bidderId} ({c.name}):</strong> {c.comment}
          </li>
        ))}
      </ul>
    </div>
  );
}