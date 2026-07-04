import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { HistoricalFigure, historicalFigures } from '@/data/historicalFigures';
import { matchQuestion, AIResponse, isGuessAttempt } from '@/data/aiResponses';
import { saveGameRecord } from '@/lib/supabase';

export interface QAEntry {
  id: string;
  question: string;
  answer: AIResponse;
  asker: {
    emoji: string;
    nickname: string;
  };
  timestamp: number;
}

export interface GuessedFigure {
  figure: HistoricalFigure;
  questionCount: number;
  qaHistory: QAEntry[];
  guessedAt: number;
}

interface GameState {
  currentFigure: HistoricalFigure | null;
  questionCount: number;
  qaHistory: QAEntry[];
  totalGuessed: number;
  totalQuestions: number;
  guessedFigures: GuessedFigure[];
  isWaitingForAI: boolean;
  setCurrentFigure: (figure: HistoricalFigure) => void;
  addQAEntry: (question: string, answer: AIResponse, asker: { emoji: string; nickname: string }) => void;
  processQuestion: (question: string, asker: { emoji: string; nickname: string }) => Promise<void>;
  resetGame: () => void;
  clearHistory: () => void;
}

function getRandomFigure(excludeNames: string[] = []): HistoricalFigure {
  const available = historicalFigures.filter(f => !excludeNames.includes(f.name));
  if (available.length === 0) {
    return historicalFigures[Math.floor(Math.random() * historicalFigures.length)];
  }
  return available[Math.floor(Math.random() * available.length)];
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      currentFigure: null,
      questionCount: 0,
      qaHistory: [],
      totalGuessed: 0,
      totalQuestions: 0,
      guessedFigures: [],
      isWaitingForAI: false,

      setCurrentFigure: (figure) => set({ currentFigure: figure }),

      addQAEntry: (question, answer, asker) => set((state) => ({
        qaHistory: [
          ...state.qaHistory,
          {
            id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            question,
            answer,
            asker,
            timestamp: Date.now(),
          },
        ],
        questionCount: state.questionCount + 1,
        totalQuestions: state.totalQuestions + 1,
        isWaitingForAI: false,
      })),

      processQuestion: async (question, asker) => {
        const state = get();
        if (!state.currentFigure || state.isWaitingForAI) return;

        set({ isWaitingForAI: true });

        const figure = get().currentFigure!;
        const localAnswer = matchQuestion(question, figure);

        // 如果本地匹配返回"不确定"，调用 OpenRouter API
        if (localAnswer === '不确定') {
          try {
            const response = await fetch('/api/question', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ question, figure }),
            });
            const data = await response.json();
            if (data.answer && ['是', '不是', '不确定', '无关', '猜对了'].includes(data.answer)) {
              get().addQAEntry(question, data.answer, asker);
            } else {
              get().addQAEntry(question, localAnswer, asker);
            }
          } catch {
            get().addQAEntry(question, localAnswer, asker);
          }
        } else {
          get().addQAEntry(question, localAnswer, asker);
        }
      },

      resetGame: () => {
        const state = get();
        const guessedNames = state.guessedFigures.map(g => g.figure.name);
        const newFigure = getRandomFigure(guessedNames);

        set({
          currentFigure: newFigure,
          questionCount: 0,
          qaHistory: [],
          isWaitingForAI: false,
        });
      },

      clearHistory: () => set({
        guessedFigures: [],
        totalGuessed: 0,
        totalQuestions: 0,
      }),
    }),
    {
      name: 'guess-historical-figure-game',
      partialize: (state) => ({
        currentFigure: state.currentFigure,
        questionCount: state.questionCount,
        qaHistory: state.qaHistory,
        totalGuessed: state.totalGuessed,
        totalQuestions: state.totalQuestions,
        guessedFigures: state.guessedFigures,
      }),
    }
  )
);

// 用户状态 Store
interface UserState {
  emoji: string;
  nickname: string;
  isOnboarded: boolean;
  onlineCount: number;
  setUser: (emoji: string, nickname: string) => void;
  setOnboarded: (value: boolean) => void;
  updateOnlineCount: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      emoji: '',
      nickname: '',
      isOnboarded: false,
      onlineCount: 15 + Math.floor(Math.random() * 30),

      setUser: (emoji, nickname) => set({ emoji, nickname, isOnboarded: true }),

      setOnboarded: (value) => set({ isOnboarded: value }),

      updateOnlineCount: () => set((state) => {
        const change = Math.floor(Math.random() * 5) - 2;
        const newCount = Math.max(10, Math.min(99, state.onlineCount + change));
        return { onlineCount: newCount };
      }),
    }),
    {
      name: 'guess-historical-figure-user',
    }
  )
);

// 猜对后保存到 Supabase
export async function saveToSupabase(
  nickname: string,
  figure: HistoricalFigure,
  qaHistory: QAEntry[],
  questionCount: number
): Promise<void> {
  try {
    await saveGameRecord(
      nickname,
      figure.id,
      figure.name,
      questionCount,
      qaHistory
    );
  } catch (error) {
    console.error('Failed to save to Supabase:', error);
  }
}
