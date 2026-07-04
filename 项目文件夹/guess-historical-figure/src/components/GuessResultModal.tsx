"use client";

import { useUserStore } from "@/stores/gameStore";

interface Props {
  figureName: string;
  onPlayAgain: () => void;
  onGoHome: () => void;
}

export default function GuessResultModal({ figureName, onPlayAgain, onGoHome }: Props) {
  const { emoji, nickname } = useUserStore();

  return (
    <div className="modal-overlay">
      <div className="modal-content w-full max-w-sm text-center border-ancient">
        {/* 装饰 */}
        <div className="text-6xl mb-4">🎉</div>

        {/* 消息 */}
        <h2 className="text-2xl font-bold mb-2 text-[var(--color-gold)]">
          {nickname} 猜对了！
        </h2>
        <p className="text-lg mb-4">
          答案是 <span className="font-bold text-[var(--color-accent)]">{figureName}</span>！
        </p>

        {/* 按钮 */}
        <div className="flex flex-col gap-2">
          <button onClick={onPlayAgain} className="btn-ancient">
            再猜一个
          </button>
          <button onClick={onGoHome} className="btn-ancient bg-[var(--color-success)] border-[#5A7D5A]">
            返回主页
          </button>
        </div>
      </div>
    </div>
  );
}
