"use client";

import { useState } from "react";
import { useUserStore } from "@/stores/gameStore";

const EMOJI_OPTIONS = [
  "😀", "😃", "😄", "😁", "😆", "😅", "🤣", "😂",
  "🙂", "😊", "😇", "🥰", "😍", "🤩", "😘", "😗",
  "😚", "😋", "😛", "😜", "🤪", "😝", "🤑", "🤗",
  "🤭", "🤫", "🤔", "🤐", "🤨", "😐", "😑", "😶",
  "😏", "😒", "🙄", "😬", "😮", "🥺", "😢", "😭",
];

export default function EntryModal() {
  const [selectedEmoji, setSelectedEmoji] = useState("");
  const [nickname, setNickname] = useState("");
  const setUser = useUserStore((state) => state.setUser);

  const isValid = selectedEmoji && nickname.length >= 2 && nickname.length <= 8;

  const handleConfirm = () => {
    if (isValid) {
      setUser(selectedEmoji, nickname);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content w-full max-w-md border-ancient">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold mb-2" style={{ color: 'var(--color-accent)' }}>
            猜历史人物
          </h1>
          <p className="text-sm opacity-70">选择一个头像和昵称开始游戏</p>
        </div>

        {/* Emoji 选择 */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">选择头像</label>
          <div
            className="grid grid-cols-8 gap-1 p-3 bg-white/50 rounded-lg border border-[var(--color-accent)]/30 max-h-48 overflow-y-auto"
            role="listbox"
            aria-label="选择头像"
          >
            {EMOJI_OPTIONS.map((emoji) => (
              <button
                key={emoji}
                role="option"
                aria-selected={selectedEmoji === emoji}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedEmoji(emoji);
                }}
                onPointerDown={(e) => e.preventDefault()}
                className={`text-2xl p-2 h-12 w-12 flex items-center justify-center rounded-lg transition-all cursor-pointer ${
                  selectedEmoji === emoji
                    ? "bg-[var(--color-accent)] scale-125 shadow-lg ring-2 ring-[#9B8BB4]"
                    : "hover:bg-[var(--color-primary)] active:bg-[var(--color-secondary)] hover:scale-110"
                }`}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>

        {/* 昵称输入 */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">输入昵称（2-8字）</label>
          <input
            type="text"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder="请输入昵称"
            maxLength={8}
            className="input-ancient w-full"
          />
          <p className="text-xs text-right mt-1 opacity-60">
            {nickname.length}/8
          </p>
        </div>

        {/* 确认按钮 */}
        <button
          onClick={handleConfirm}
          disabled={!isValid}
          className="btn-ancient w-full"
        >
          开始游戏
        </button>

        {/* 装饰 */}
        <div className="mt-4 text-center text-xs opacity-40">
          古香古色 · 淡紫淡蓝
        </div>
      </div>
    </div>
  );
}
