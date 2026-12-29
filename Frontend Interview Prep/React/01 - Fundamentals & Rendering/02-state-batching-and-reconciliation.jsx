import React, { useState } from "react";

/**
 * Topic: Functional State Updaters, Batching & Resetting State via `key`
 */
function ProfileEditor({ userId }) {
  const [draft, setDraft] = useState("");
  return (
    <input
      aria-label={`Draft for ${userId}`}
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
    />
  );
}

export function BatchingAndKeyDemo() {
  const [count, setCount] = useState(0);
  const [userId, setUserId] = useState("u1");

  const incrementThreeTimes = () => {
    // Functional updaters queue safely even under React 18 automatic batching
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1);
  };

  return (
    <div>
      <button type="button" onClick={incrementThreeTimes}>
        Count: {count}
      </button>
      <button type="button" onClick={() => setUserId((id) => (id === "u1" ? "u2" : "u1"))}>
        Switch User
      </button>
      {/* Passing key={userId} resets ProfileEditor state without useEffect */}
      <ProfileEditor key={userId} userId={userId} />
    </div>
  );
}
