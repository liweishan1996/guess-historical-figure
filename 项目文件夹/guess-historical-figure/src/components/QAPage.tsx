"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useGameStore, useUserStore, QAEntry, saveToSupabase } from "@/stores/gameStore";
import GuessResultModal from "./GuessResultModal";

const answerColors: Record<string, string> = {
  "是": "text-[var(--color-success)]",
  "不是": "text-[var(--color-error)]",
  "不确定": "text-[var(--color-gray)]",
  "无关": "text-[var(--color-warning)]",
  "猜对了": "text-[var(--color-gold)]",
};

function TimelineEntry({ entry, index }: { entry: QAEntry; index: number }) {
  return (
    <div className="flex flex-col gap-1 pb-4 border-l-2 border-[var(--color-accent)]/30 pl-4 relative">
      <div className="absolute -left-[9px] top-0 w-4 h-4 bg-[var(--color-accent)] rounded-full border-2 border-white flex items-center justify-center text-[10px] text-white font-bold">
        {index + 1}
      </div>

      <div className="flex items-center gap-2 text-xs opacity-60 justify-end">
        <span>{entry.asker.emoji}</span>
        <span>{entry.asker.nickname}</span>
      </div>

      <div className="text-sm font-medium bg-white/60 rounded-lg p-2">
        {entry.question}
      </div>

      <div className={`text-lg font-bold ${answerColors[entry.answer] || ""}`}>
        {entry.answer}
      </div>
    </div>
  );
}

export default function QAPage() {
  const router = useRouter();
  const {
    currentFigure,
    qaHistory,
    isWaitingForAI,
    processQuestion,
    resetGame,
  } = useGameStore();
  const { emoji, nickname } = useUserStore();
  const [input, setInput] = useState("");
  const [showResult, setShowResult] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (timelineRef.current) {
      timelineRef.current.scrollTop = timelineRef.current.scrollHeight;
    }
  }, [qaHistory]);

  useEffect(() => {
    const lastEntry = qaHistory[qaHistory.length - 1];
    if (lastEntry?.answer === "猜对了") {
      setShowResult(true);
    }
  }, [qaHistory]);

  const handleSend = () => {
    if (!input.trim() || isWaitingForAI) return;
    processQuestion(input.trim(), { emoji, nickname });
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!currentFigure) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>加载中...</p>
      </div>
    );
  }

  const handlePlayAgain = () => {
    setShowResult(false);
    resetGame();
  };

  const handleGoHome = () => {
    const currentGuessed = {
      figure: currentFigure,
      questionCount: qaHistory.length,
      qaHistory: [...qaHistory],
      guessedAt: Date.now(),
    };

    useGameStore.setState((state) => ({
      totalGuessed: state.totalGuessed + 1,
      guessedFigures: [...state.guessedFigures, currentGuessed],
      currentFigure: null,
      questionCount: 0,
      qaHistory: [],
    }));

    // 保存到 Supabase
    saveToSupabase(nickname, currentFigure, qaHistory, qaHistory.length);

    router.push("/");
  };

  return (
    <div className="min-h-screen flex flex-col relative z-10">
      <div className="bg-white/60 backdrop-blur-sm border-b border-[var(--color-accent)]/20">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center gap-3">
          <button
            onClick={() => router.push("/")}
            className="text-2xl opacity-70 hover:opacity-100 transition-opacity"
          >
            ←
          </button>
          <h1 className="text-lg font-bold flex-1 text-center pr-8">问答中</h1>
          <button
            onClick={() => {
              // 保存当前游戏到历史
              const currentGuessed = {
                figure: currentFigure,
                questionCount: qaHistory.length,
                qaHistory: [...qaHistory],
                guessedAt: Date.now(),
              };
              useGameStore.setState((state) => ({
                totalGuessed: state.totalGuessed + 1,
                guessedFigures: [...state.guessedFigures, currentGuessed],
              }));
              // 重开游戏
              resetGame();
            }}
            className="text-sm px-3 py-1 bg-[var(--color-warning)] text-white rounded-lg hover:bg-[var(--color-warning)]/80 transition-colors"
          >
            重开
          </button>
        </div>
      </div>

      <div ref={timelineRef} className="flex-1 max-w-lg mx-auto w-full p-4 overflow-y-auto">
        {qaHistory.length === 0 ? (
          <div className="text-center py-12 opacity-60">
            <p>还没有问答记录</p>
            <p className="text-sm mt-2">输入问题开始吧！</p>
          </div>
        ) : (
          <div className="pt-4">
            {qaHistory.map((entry, index) => (
              <TimelineEntry key={entry.id} entry={entry} index={index} />
            ))}
          </div>
        )}

        {isWaitingForAI && (
          <div className="flex flex-col gap-1 pb-4 border-l-2 border-[var(--color-accent)]/30 pl-4 relative">
            <div className="absolute -left-[9px] top-0 w-4 h-4 bg-[var(--color-gray)] rounded-full border-2 border-white animate-pulse" />
            <div className="text-sm opacity-60 italic">AI 判定中...</div>
          </div>
        )}
      </div>

      <div className="bg-white/60 backdrop-blur-sm border-t border-[var(--color-accent)]/20 p-4">
        <div className="max-w-lg mx-auto">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="是某个朝代/身份/性别/功绩...吗？"
              disabled={isWaitingForAI}
              className="input-ancient flex-1"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isWaitingForAI}
              className="btn-ancient px-6"
            >
              发送
            </button>
          </div>
        </div>
      </div>

      {showResult && (
        <GuessResultModal
          figureName={currentFigure.name}
          onPlayAgain={handlePlayAgain}
          onGoHome={handleGoHome}
        />
      )}
    </div>
  );
}
