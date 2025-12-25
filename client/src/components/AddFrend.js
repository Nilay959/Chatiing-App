import { useEffect, useState } from "react";

const AddFriend = ({ onFriendAdded, friendIds }) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [addingId, setAddingId] = useState(null);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const controller = new AbortController();

    const fetchUsers = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("token");

        const res = await fetch(
          `https://chatiing-app.onrender.com/api/search?q=${query}`,
          {
            headers: {
              Authorization: `${token}`,
            },
            signal: controller.signal,
          }
        );

        const data = await res.json();

        // 🚫 remove already-added friends
        const filtered = Array.isArray(data)
          ? data.filter((u) => !friendIds.includes(u._id))
          : [];

        setResults(filtered);
      } catch (err) {
        if (err.name !== "AbortError") console.error(err);
      } finally {
        setLoading(false);
      }
    };

    const debounce = setTimeout(fetchUsers, 300);

    return () => {
      clearTimeout(debounce);
      controller.abort();
    };
  }, [query, friendIds]);

  const handleAddFriend = async (friend) => {
    try {
      setAddingId(friend._id);
      const token = localStorage.getItem("token");

      const res = await fetch(
        "https://chatiing-app.onrender.com/api/add-friend",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `${token}`,
          },
          body: JSON.stringify({ friendId: friend._id }),
        }
      );

      if (!res.ok) {
        const err = await res.json();
        alert(err.message);
        return;
      }

      // 🔥 update sidebar instantly
      onFriendAdded(friend);

      // remove from search list
      setResults((prev) =>
        prev.filter((u) => u._id !== friend._id)
      );
    } catch (err) {
      console.error(err);
    } finally {
      setAddingId(null);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-6">
      <h2 className="text-xl font-semibold mb-4 text-mongoGreen">
        Add Friend
      </h2>

      <input
        type="search"
        placeholder="Search by username..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full px-4 py-2 rounded-lg border bg-white dark:bg-[#111b21]"
      />

      {loading && (
        <p className="text-sm text-zinc-400 mt-2">Searching...</p>
      )}

      <ul className="mt-4 space-y-2">
        {results.map((user) => (
          <li
            key={user._id}
            className="flex items-center justify-between p-3 rounded-lg bg-zinc-100 dark:bg-[#202c33]"
          >
            <span className="font-medium">{user.username}</span>

            <button
              disabled={addingId === user._id}
              onClick={() => handleAddFriend(user)}
              className="px-3 py-1 text-sm rounded bg-mongoGreen text-black disabled:opacity-50"
            >
              {addingId === user._id ? "Adding..." : "Add"}
            </button>
          </li>
        ))}

        {!loading && query && results.length === 0 && (
          <p className="text-sm text-zinc-400">No users found</p>
        )}
      </ul>
    </div>
  );
};

export default AddFriend;
