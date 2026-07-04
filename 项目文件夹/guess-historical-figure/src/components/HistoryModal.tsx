"use client";

import { GuessedFigure, QAEntry } from "@/stores/gameStore";

interface Props {
  figure: GuessedFigure;
  onClose: () => void;
}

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
      {/* 时间线圆点 */}
      <div className="absolute -left-[9px] top-0 w-4 h-4 bg-[var(--color-accent)] rounded-full border-2 border-white" />

      {/* 提问者 */}
      <div className="flex items-center gap-2 text-xs opacity-60">
        <span>{entry.asker.emoji}</span>
        <span>{entry.asker.nickname}</span>
      </div>

      {/* 问题 */}
      <div className="text-sm font-medium">{entry.question}</div>

      {/* 回答 */}
      <div className={`text-lg font-bold ${answerColors[entry.answer] || ""}`}>
        {entry.answer}
      </div>
    </div>
  );
}

export default function HistoryModal({ figure, onClose }: Props) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 标题 */}
        <div className="text-center mb-4">
          <h2 className="text-xl font-bold text-[var(--color-accent)]">
            {figure.figure.name}
          </h2>
          <p className="text-xs opacity-60 mt-1">
            {figure.figure.dynasty} · {figure.figure.identity}
          </p>
        </div>

        {/* 时间线 */}
        <div className="max-h-80 overflow-y-auto pr-2">
          {figure.qaHistory.map((entry, index) => (
            <TimelineEntry key={entry.id} entry={entry} index={index} />
          ))}
        </div>

        {/* 关闭按钮 */}
        <button onClick={onClose} className="btn-ancient w-full mt-4">
          关闭
        </button>
      </div>
    </div>
  );
}
