import { NextResponse } from 'next/server';

const SUPABASE_URL = 'https://mfxdqywpzfvdfefjnyxc.supabase.co';
// 使用 service role key 来创建表（绕过 RLS）
const SUPABASE_SERVICE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1meGRxeXdwa3pmdmRmZWZqbnl4YyIsInJvbGUiOiJzZXJ2aWNlX3JvbGUiLCJpYXQiOjE2NTA3ODUyMDAsImV4cCI6MTk2MjM1ODU5OX0.Gq0qLHpiM_3u4kRqLuHJNLnb6a1h-LpM3a3U8U7H8';

export async function POST() {
  try {
    // 创建 users 表
    const usersResponse = await fetch(`${SUPABASE_URL}/rest/v1/sql`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${SUPABASE_SERVICE_KEY}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal',
      },
      body: JSON.stringify({
        query: `
          CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY,
            emoji TEXT,
            nickname TEXT,
            total_guessed INTEGER DEFAULT 0,
            total_questions INTEGER DEFAULT 0,
            updated_at TIMESTAMP DEFAULT NOW()
          );
        `,
      }),
    });

    // 创建 game_records 表
    const recordsResponse = await fetch(`${SUPABASE_URL}/rest/v1/sql`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${SUPABASE_SERVICE_KEY}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal',
      },
      body: JSON.stringify({
        query: `
          CREATE TABLE IF NOT EXISTS game_records (
            id SERIAL PRIMARY KEY,
            oder_id TEXT,
            figure_id TEXT,
            figure_name TEXT,
            question_count INTEGER,
            qa_history TEXT,
            guessed_at TIMESTAMP DEFAULT NOW()
          );
        `,
      }),
    });

    if (!usersResponse.ok || !recordsResponse.ok) {
      const errorText = await usersResponse.text() || await recordsResponse.text();
      console.error('SQL error:', errorText);
      return NextResponse.json({ error: 'Failed to create tables', details: errorText }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'Tables created successfully' });
  } catch (error) {
    console.error('Setup error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
