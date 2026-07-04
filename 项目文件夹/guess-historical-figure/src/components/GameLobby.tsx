"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useGameStore, useUserStore, GuessedFigure } from "@/stores/gameStore";
import HistoryModal from "./HistoryModal";
import { useState } from "react";
import { historicalFigures } from "@/data/historicalFigures";

export default function GameLobby() {
  const router = useRouter();
  const { currentFigure, totalGuessed, totalQuestions, guessedFigures, resetGame, questionCount } = useGameStore();
  const { emoji, nickname, onlineCount, updateOnlineCount } = useUserStore();
  const [selectedHistory, setSelectedHistory] = useState<GuessedFigure | null>(null);

  // 初始化：如果没有当前人物，随机选一个
  useEffect(() => {
    if (!currentFigure) {
      const randomFigure = historicalFigures[Math.floor(Math.random() * historicalFigures.length)];
      useGameStore.getState().setCurrentFigure(randomFigure);
    }
  }, [currentFigure]);

  // 更新在线人数
  useEffect(() => {
    const interval = setInterval(updateOnlineCount, 5000);
    return () => clearInterval(interval);
  }, [updateOnlineCount]);

  const handleStartGame = () => {
    router.push("/game");
  };

  return (
    <div className="min-h-screen flex flex-col relative z-10">
      {/* 顶部统计栏 */}
      <div className="bg-white/60 backdrop-blur-sm border-b border-[var(--color-accent)]/20">
        <div className="max-w-lg mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="text-xl">{emoji}</span>
              <span className="font-medium">{nickname}</span>
            </div>
            <div className="flex gap-4 text-sm">
              <span className="opacity-70">当前 {onlineCount} 人在线</span>
            </div>
          </div>
        </div>
      </div>

      {/* 统计栏 */}
      <div className="bg-white/40 backdrop-blur-sm border-b border-[var(--color-accent)]/20">
        <div className="max-w-lg mx-auto px-4 py-2 flex justify-around text-sm">
          <div className="flex items-center gap-2">
            <span className="opacity-70">累计猜对</span>
            <span className="font-bold text-[var(--color-success)]">{totalGuessed}</span>
            <span className="opacity-70">个</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="opacity-70">累计提问</span>
            <span className="font-bold text-[var(--color-accent)]">{totalQuestions}</span>
            <span className="opacity-70">次</span>
          </div>
        </div>
      </div>

      {/* 主内容区 */}
      <div className="flex-1 flex flex-col items-center justify-center p-4 max-w-lg mx-auto w-full">
        {/* 当前谜题卡片 */}
        <button
          onClick={handleStartGame}
          className="w-64 h-64 relative group cursor-pointer"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)] to-[#9B8BB4] rounded-3xl transform rotate-3 group-hover:rotate-6 transition-transform" />
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] rounded-3xl transform -rotate-3 group-hover:-rotate-6 transition-transform" />
          <div className="relative w-full h-full bg-gradient-to-br from-[#FDF8F5] to-white rounded-3xl shadow-xl flex flex-col items-center justify-center border-2 border-[var(--color-accent)]/30">
            <span className="text-8xl font-bold text-[var(--color-accent)] mb-4">?</span>
            <span className="text-sm opacity-60">
              {questionCount > 0 ? `已提问 ${questionCount} 次` : "点击开始"}
            </span>
          </div>
        </button>

        <p className="mt-6 text-sm opacity-60">点击卡片进入问答</p>
      </div>

      {/* 历史列表 */}
      {guessedFigures.length > 0 && (
        <div className="bg-white/40 backdrop-blur-sm border-t border-[var(--color-accent)]/20">
          <div className="max-w-lg mx-auto px-4 py-3">
            <h3 className="text-sm font-medium mb-2 opacity-70">已猜人物</h3>
            <div className="flex flex-wrap gap-2">
              {guessedFigures.map((item) => (
                <button
                  key={item.figure.id}
                  onClick={() => setSelectedHistory(item)}
                  className="px-3 py-1 bg-white/60 rounded-full text-sm border border-[var(--color-accent)]/30 hover:bg-[var(--color-primary)] transition-colors"
                >
                  {item.figure.name}（{item.questionCount}问）
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 历史弹窗 */}
      {selectedHistory && (
        <HistoryModal
          figure={selectedHistory}
          onClose={() => setSelectedHistory(null)}
        />
      )}
    </div>
  );
}
