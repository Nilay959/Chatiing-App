import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import ThemeToggle from "./ThemeToggle";
import AddFriend from "./AddFrend";
import ChatWindow from "./ChatWindow";


const HomePage = () => {
  const { isAuth } = useAuth();

  const [friends, setFriends] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFriend, setSelectedFriend] = useState(null);

  /* 🔥 called when a friend is added */
  const handleFriendAdded = (newFriend) => {
    setFriends((prev) => {
      if (prev.some((f) => f._id === newFriend._id)) return prev;
      return [...prev, newFriend];
    });
  };

  /* FETCH FRIENDS */
  useEffect(() => {
    if (!isAuth) {
      setLoading(false);
      return;
    }

    const fetchFriends = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch("https://chatiing-app.onrender.com/api/friends", {
          headers: {
            Authorization: `${token}`,
          },
        });

        const data = await res.json();
        setFriends(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        setFriends([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFriends();
  }, [isAuth]);

  return (
    <div className="h-screen flex bg-zinc-100 dark:bg-[#0b141a] text-zinc-900 dark:text-white">

      {/* ================= LEFT SIDEBAR ================= */}
      <div className="w-[30%] min-w-[300px] bg-white dark:bg-[#111b21] border-r border-zinc-200 dark:border-zinc-800 flex flex-col p-6">

        {/* HEADER */}
        <div>
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-mongoGreen">
              Messaging App 💬
            </h1>
            <ThemeToggle />
          </div>

          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            Modern. Secure. Beautiful.
          </p>
        </div>

        {/* FRIENDS LIST */}
        <div className="mt-4 flex-1 overflow-y-auto">
          {loading ? (
            <p className="text-sm text-zinc-400">Loading...</p>
          ) : !isAuth ? (
            <p className="text-sm text-zinc-400">Login to see friends</p>
          ) : friends.length === 0 ? (
            <p className="text-sm text-zinc-400">No friends yet</p>
          ) : (
            <ul className="space-y-1">
              {friends.map((friend) => (
                <li
                  key={friend._id}
                  onClick={() => setSelectedFriend(friend)}
                  className={`flex items-center gap-3 px-3 py-3 cursor-pointer rounded-lg
                    hover:bg-zinc-100 dark:hover:bg-[#202c33]
                    ${selectedFriend?._id === friend._id ? "bg-zinc-100 dark:bg-[#202c33]" : ""}
                  `}
                >
                  {/* AVATAR */}
                  <div className="w-12 h-12 rounded-full bg-zinc-300 dark:bg-zinc-700 flex items-center justify-center">
                    <span className="text-lg font-semibold text-zinc-600 dark:text-zinc-300">
                      {friend.username?.[0]?.toUpperCase()}
                    </span>
                  </div>

                  {/* NAME */}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">
                      {friend.username || friend.email.split("@")[0]}
                    </p>
                    <p className="text-sm text-zinc-500 truncate">
                      Tap to start chatting
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* FOOTER */}
        <div className="mt-4">
          {isAuth ? (
            <Link
              to="/dashboard"
              className="w-full block text-center px-5 py-2 rounded bg-mongoGreen text-black font-semibold"
            >
              Go to Dashboard
            </Link>
          ) : (
            <div className="flex flex-col gap-3">
              <Link
                to="/login"
                className="px-5 py-2 bg-mongoGreen text-black text-center rounded"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-5 py-2 border border-mongoGreen text-mongoGreen text-center rounded"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* ================= RIGHT PANEL ================= */}
      <div className="flex-1">
        {!isAuth ? (
          <div className="flex h-full items-center justify-center">
            <p className="text-zinc-400">Login to start chatting</p>
          </div>
        ) : selectedFriend ? (
          <ChatWindow friend={selectedFriend} />
        ) : (
          <AddFriend
            onFriendAdded={handleFriendAdded}
            friendIds={friends.map((f) => f._id)}
          />
        )}
      </div>
    </div>
  );
};

export default HomePage;
