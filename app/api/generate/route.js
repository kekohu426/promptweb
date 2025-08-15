// 1. 安装 OpenAI SDK（智谱也兼容）
// npm install openai

import OpenAI from "openai";

export async function POST(req) {
  try {
    const { input, locale = "zh-CN", tone = "professional" } = await req.json();

    if (!process.env.ZHIPU_API_KEY) {
      return Response.json({ error: "missing ZHIPU_API_KEY" }, { status: 500 });
    }

    const SYSTEM = `你是“提示词优化器”...（同原来的系统提示）`;

    const client = new OpenAI({
      apiKey: process.env.ZHIPU_API_KEY,
      baseURL: "https://open.bigmodel.cn/api/paas/v4" // 智谱 API 地址
    });

    const completion = await client.chat.completions.create({
      model: "glm-4-air", // 智谱模型
      messages: [
        { role: "system", content: SYSTEM },
        { role: "user", content: `目标/主题：${input}` }
      ],
      max_tokens: 500,
      temperature: 0.3
    });

    const text = completion.choices?.[0]?.message?.content?.trim() || "";
    return Response.json({ prompt: text });
  } catch (e) {
    console.error(e);
    return Response.json({ error: "server error" }, { status: 500 });
  }
}

