import { NextRequest, NextResponse } from 'next/server';

const MODEL = 'xiaomi/mimo-v2.5';

export async function POST(request: NextRequest) {
  const openRouterApiKey = process.env.OPENROUTER_API_KEY;
  if (!openRouterApiKey) {
    return NextResponse.json({ error: 'OpenRouter API key not configured' }, { status: 500 });
  }
  try {
    const { question, figure } = await request.json();

    // 构建提示词
    const systemPrompt = `你是一个中国古代历史人物猜谜游戏的AI助手。
当前要猜的人物信息：
- 姓名：${figure.name}
- 朝代：${figure.dynasty}
- 身份：${figure.identity}
- 性别：${figure.gender}
- 相关关键词：${figure.relatedKeywords.join('、')}

用户会提问关于这个人物的问题，你需要用以下格式之一回答：
- 是
- 不是
- 不确定
- 无关
- 猜对了

请根据人物信息判断用户的问题，只回答一个词，不要解释。`;

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openRouterApiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://guess-historical-figure.vercel.app',
        'X-Title': 'Guess Historical Figure',
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: question }
        ],
        max_tokens: 10,
        temperature: 0.1,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('OpenRouter API error:', error);
      return NextResponse.json({ error: 'AI service unavailable' }, { status: 500 });
    }

    const data = await response.json();
    const answer = data.choices?.[0]?.message?.content?.trim();

    // 验证回答格式
    const validAnswers = ['是', '不是', '不确定', '无关', '猜对了'];
    if (!validAnswers.includes(answer)) {
      return NextResponse.json({ answer: '不确定' });
    }

    return NextResponse.json({ answer });
  } catch (error) {
    console.error('API route error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
