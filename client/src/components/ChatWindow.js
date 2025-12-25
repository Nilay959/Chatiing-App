import { useEffect, useState } from "react";
import axios from "../api/axios";
import socket from "../socket";
import MessageBubble from "./MessageBubble";
import { useAuth } from "../context/AuthContext";

const ChatWindow = ({ friend }) => {
  const { user } = useAuth();

  const [conversation, setConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false); // 🔥 default false

  /* ===========================
     REGISTER SOCKET USER
  =========================== */
  useEffect(() => {
    if (user?._id) {
      socket.emit("addUser", user._id);
    }
  }, [user]);

  /* ===========================
     CREATE / GET CONVERSATION
  =========================== */
  useEffect(() => {
    if (!friend) return;

    setLoading(true); // 🔥 start loading

    const fetchConversation = async () => {
      try {
        const res = await axios.post("/conversations", {
          receiverId: friend._id,
        });

        setConversation(res.data);
      } catch (err) {
        console.error("Conversation error:", err);
      }
    };

    fetchConversation();
  }, [friend]);

  /* ===========================
     LOAD MESSAGES
  =========================== */
  useEffect(() => {
    if (!conversation?._id) return;

    const fetchMessages = async () => {
      try {
        const res = await axios.get(
          `/messages/${conversation._id}`
        );

        setMessages(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Fetch messages error:", err);
        setMessages([]);
      } finally {
        setLoading(false); // 🔥 ALWAYS stop loading
      }
    };

    fetchMessages();
  }, [conversation]);

  /* ===========================
     SOCKET RECEIVE
  =========================== */
  useEffect(() => {
    const handleReceive = (data) => {
      if (!data?.senderId || !data?.text) return;

      setMessages((prev) => [
        ...(Array.isArray(prev) ? prev : []),
        { sender: data.senderId, text: data.text },
      ]);
    };

    socket.on("receiveMessage", handleReceive);
    return () => socket.off("receiveMessage", handleReceive);
  }, []);

  /* ===========================
     SEND MESSAGE
  =========================== */
  const sendMessage = async () => {
    if (!text.trim() || !conversation?._id) return;

    try {
      await axios.post("/messages", {
        conversationId: conversation._id,
        text,
      });

      socket.emit("sendMessage", {
        senderId: user._id,
        receiverId: friend._id,
        text,
      });

      setMessages((prev) => [
        ...(Array.isArray(prev) ? prev : []),
        { sender: user._id, text },
      ]);

      setText("");
    } catch (err) {
      console.error("Send message error:", err);
    }
  };

  /* ===========================
     UI
  =========================== */
  if (!friend) {
    return (
      <div className="h-full flex items-center justify-center text-zinc-400">
        Select a friend to start chatting
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-zinc-100 dark:bg-[#0b141a]">

      {/* HEADER */}
      <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
        <h2 className="font-semibold text-lg">
          {friend.username || friend.email}
        </h2>
      </div>

      {/* MESSAGES */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-2">
        {loading && (
          <p className="text-sm text-zinc-400 text-center">
            Loading messages...
          </p>
        )}

        {!loading && messages.length === 0 && (
          <p className="text-sm text-zinc-400 text-center">
            No messages yet
          </p>
        )}

        {messages.map((msg, i) => (
          <MessageBubble
            key={i}
            message={msg}
            isMine={msg.sender === user._id}
          />
        ))}
      </div>

      {/* INPUT */}
      <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 flex gap-3">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 px-4 py-2 rounded bg-white dark:bg-[#202c33] outline-none"
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={sendMessage}
          className="px-5 py-2 bg-mongoGreen text-black rounded font-semibold"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatWindow;
