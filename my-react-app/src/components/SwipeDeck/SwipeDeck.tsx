import React, { useState, useEffect } from "react";

interface Profile {
  _id: string;
  name: string;
  bio: string;
  tag: string;
}

interface SwipeAction {
  profile: Profile;
  type: "LIKE" | "NOPE" | "SUPER_LIKE";
}

const FALLBACK_PROFILES: Profile[] = [
  {
    _id: "1",
    name: "Minh Anh, 21",
    bio: "Thích đi cà phê nhưng hay seen không rep.",
    tag: "Red-Flag",
  },
  {
    _id: "2",
    name: "Gia Huy, 22",
    bio: "Hẹn hò nhưng không yêu, chỉ muốn tìm tri kỷ.",
    tag: "Situationship",
  },
  {
    _id: "3",
    name: "Khánh Linh, 20",
    bio: "Deadline dí tới cổ nhưng vẫn muốn đi Đà Lạt.",
    tag: "Green-Flag",
  },
  {
    _id: "4",
    name: "Tuấn Kiệt, 23",
    bio: "Code React 19 không dùng useEffect thừa.",
    tag: "Green-Flag",
  },
];

export function SwipeDeck() {
  const [profiles, setProfiles] = useState<Profile[]>(FALLBACK_PROFILES);
  const [history, setHistory] = useState<SwipeAction[]>([]);
  const [startPos, setStartPos] = useState<{ x: number; y: number } | null>(
    null,
  );
  const [statusMsg, setStatusMsg] = useState<string>("");

  // Lấy dữ liệu từ Backend (nếu server đang bật)
  useEffect(() => {
    fetch("http://localhost:5000/api/profiles")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setProfiles(data);
      })
      .catch(() => {
        // Giữ fallback data nếu chưa bật server
      });
  }, []);

  const currentIndex = history.length;
  const currentProfile = profiles[currentIndex];

  // Asymmetric Score Derived State (Tính trực tiếp lúc render, không dùng useEffect)
  const score = history.reduce((acc, action) => {
    if (action.type === "LIKE") return acc + 10;
    if (action.type === "SUPER_LIKE") return acc + 25;
    return acc - 5;
  }, 0);

  const swipe = async (direction: "left" | "right" | "up") => {
    if (!currentProfile) return;
    const type =
      direction === "right"
        ? "LIKE"
        : direction === "up"
          ? "SUPER_LIKE"
          : "NOPE";

    const action: SwipeAction = { profile: currentProfile, type };
    setHistory((prev) => [...prev, action]);
    setStatusMsg(`Đã ${type}: ${currentProfile.name}`);

    // Gửi lên Express + Mongoose 8
    try {
      await fetch("http://localhost:5000/api/swipe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profileId: currentProfile._id,
          profileName: currentProfile.name,
          type,
        }),
      });
    } catch {
      // Bỏ qua nếu đang chạy offline không bật server
    }
  };

  // LIFO Undo Stack Implementation
  const undoLastSwipe = () => {
    if (history.length === 0) return;
    const last = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setStatusMsg(`Đã hoàn tác (Undo): ${last.profile.name}`);
  };

  // Keyboard Navigation Mapping
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") swipe("left");
    if (e.key === "ArrowRight") swipe("right");
    if (e.key === "ArrowUp") swipe("up");
    if (e.key === "Backspace") undoLastSwipe();
  };

  // Pointer Event Gesture Tracking
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setStartPos({ x: e.clientX, y: e.clientY });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!startPos) return;
    const dx = e.clientX - startPos.x;
    const dy = e.clientY - startPos.y;
    if (dx > 50) swipe("right");
    else if (dx < -50) swipe("left");
    else if (dy < -50) swipe("up");
    setStartPos(null);
  };

  return (
    <div
      onKeyDown={handleKeyDown}
      tabIndex={0}
      style={{
        maxWidth: "420px",
        margin: "0 auto",
        padding: "24px",
        borderRadius: "16px",
        background: "#0f172a",
        color: "#f8fafc",
        outline: "none",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "16px",
        }}
      >
        <h2 style={{ margin: 0, fontSize: "18px", color: "#38bdf8" }}>
          💘 Card-Swipe Deck
        </h2>
        <span
          style={{
            fontWeight: "bold",
            color: score >= 0 ? "#4ade80" : "#f87171",
          }}
        >
          Score: {score}
        </span>
      </div>

      {currentProfile ? (
        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          style={{
            padding: "32px 20px",
            borderRadius: "12px",
            background: "#1e293b",
            border: "1px solid #334155",
            textAlign: "center",
            cursor: "grab",
            userSelect: "none",
            marginBottom: "16px",
          }}
        >
          <span
            style={{
              fontSize: "12px",
              padding: "4px 10px",
              borderRadius: "999px",
              background: "#334155",
              color: "#fbbf24",
            }}
          >
            {currentProfile.tag}
          </span>
          <h3 style={{ margin: "16px 0 8px 0", fontSize: "22px" }}>
            {currentProfile.name}
          </h3>
          <p style={{ margin: 0, color: "#94a3b8", fontSize: "14px" }}>
            {currentProfile.bio}
          </p>
        </div>
      ) : (
        <div
          style={{
            padding: "32px",
            textAlign: "center",
            background: "#1e293b",
            borderRadius: "12px",
            marginBottom: "16px",
          }}
        >
          <p style={{ margin: 0, color: "#94a3b8" }}>
            Hết thẻ rồi! Bấm Undo (Backspace) để quẹt lại.
          </p>
        </div>
      )}

      <div
        style={{
          display: "flex",
          gap: "8px",
          justifyContent: "center",
          marginBottom: "12px",
        }}
      >
        <button
          onClick={() => swipe("left")}
          disabled={!currentProfile}
          style={{
            padding: "10px 14px",
            borderRadius: "8px",
            border: "none",
            background: "#ef4444",
            color: "#fff",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          ⬅ Nope (-5)
        </button>
        <button
          onClick={() => swipe("up")}
          disabled={!currentProfile}
          style={{
            padding: "10px 14px",
            borderRadius: "8px",
            border: "none",
            background: "#3b82f6",
            color: "#fff",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          ⬆ Super (+25)
        </button>
        <button
          onClick={() => swipe("right")}
          disabled={!currentProfile}
          style={{
            padding: "10px 14px",
            borderRadius: "8px",
            border: "none",
            background: "#22c55e",
            color: "#fff",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          ➡ Like (+10)
        </button>
      </div>

      <button
        onClick={undoLastSwipe}
        disabled={history.length === 0}
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid #475569",
          background: history.length === 0 ? "#1e293b" : "#334155",
          color: "#e2e8f0",
          cursor: history.length === 0 ? "not-allowed" : "pointer",
        }}
      >
        ↩ Undo Last Swipe (Backspace) — Stack: {history.length}
      </button>

      {statusMsg && (
        <p
          style={{
            marginTop: "12px",
            marginBottom: 0,
            fontSize: "13px",
            color: "#38bdf8",
            textAlign: "center",
          }}
        >
          {statusMsg}
        </p>
      )}
    </div>
  );
}
