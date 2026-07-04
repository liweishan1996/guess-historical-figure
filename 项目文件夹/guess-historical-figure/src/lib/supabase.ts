const SUPABASE_URL = 'https://mfxdqywpzfvdfefjnyxc.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1meGRxeXdwa3pmdmRmZWZqbnl4YyIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNjUwNzg1MjAwLCJleHAiOjE5NjIzNTg1OTl9.w_XQdfDbTZVUyM3M1jj1fKoN1gGI0yFGrM3a3U8U7H8';

export interface UserProfile {
  id: string;
  emoji: string;
  nickname: string;
  totalGuessed: number;
  totalQuestions: number;
  updatedAt: string;
}

export interface GameRecord {
  id: string;
  oderId: string;
  figureId: string;
  figureName: string;
  questionCount: number;
  qaHistory: string; // JSON stringified
  guessedAt: string;
}

// 创建用户（如果不存在）或更新
export async function upsertUser(emoji: string, nickname: string): Promise<string> {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/users`, {
    method: 'POST',
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation',
    },
    body: JSON.stringify({
      id: nickname, // 使用 nickname 作为 ID，方便查询
      emoji,
      nickname,
      total_guessed: 0,
      total_questions: 0,
      updated_at: new Date().toISOString(),
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to create user');
  }

  const data = await response.json();
  return data.id;
}

// 获取用户数据
export async function getUser(nickname: string): Promise<UserProfile | null> {
  const response = await fetch(
    `${SUPABASE_URL}/rest/v1/users?id=eq.${encodeURIComponent(nickname)}`,
    {
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      },
    }
  );

  if (!response.ok) return null;

  const data = await response.json();
  if (data.length === 0) return null;

  return {
    id: data[0].id,
    emoji: data[0].emoji,
    nickname: data[0].nickname,
    totalGuessed: data[0].total_guessed,
    totalQuestions: data[0].total_questions,
    updatedAt: data[0].updated_at,
  };
}

// 更新用户统计
export async function updateUserStats(
  nickname: string,
  totalGuessed: number,
  totalQuestions: number
): Promise<void> {
  await fetch(`${SUPABASE_URL}/rest/v1/users?id=eq.${encodeURIComponent(nickname)}`, {
    method: 'PATCH',
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      total_guessed: totalGuessed,
      total_questions: totalQuestions,
      updated_at: new Date().toISOString(),
    }),
  });
}

// 保存游戏记录
export async function saveGameRecord(
  oderId: string,
  figureId: string,
  figureName: string,
  questionCount: number,
  qaHistory: object[]
): Promise<void> {
  await fetch(`${SUPABASE_URL}/rest/v1/game_records`, {
    method: 'POST',
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      oder_id: oderId,
      figure_id: figureId,
      figure_name: figureName,
      question_count: questionCount,
      qa_history: JSON.stringify(qaHistory),
      guessed_at: new Date().toISOString(),
    }),
  });
}

// 获取用户游戏记录
export async function getGameRecords(nickname: string): Promise<GameRecord[]> {
  const response = await fetch(
    `${SUPABASE_URL}/rest/v1/game_records?oder_id=eq.${encodeURIComponent(nickname)}&order=guessed_at.desc`,
    {
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      },
    }
  );

  if (!response.ok) return [];

  const data = await response.json();
  return data.map((record: any) => ({
    id: record.id,
    oderId: record.oder_id,
    figureId: record.figure_id,
    figureName: record.figure_name,
    questionCount: record.question_count,
    qaHistory: record.qa_history,
    guessedAt: record.guessed_at,
  }));
}
