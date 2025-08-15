
# Prompt Optimizer · 最小可部署模板

基于 Next.js (App Router) + Tailwind + OpenAI API 的最小可运行项目。

## 本地运行

```bash
# 1) 安装依赖
npm install

# 2) 配置环境变量（仅本地）
echo "OPENAI_API_KEY=sk-xxxxx" > .env.local

# 3) 本地启动
npm run dev
```

打开 http://localhost:3000 测试，填写输入后点击“生成优化提示词”。

## 部署到 Vercel

1. GitHub 新建仓库并推送本项目代码
2. Vercel 导入该仓库
3. 在 Vercel → 项目 → Settings → Environment Variables 添加：
   - `OPENAI_API_KEY=你的Key`
4. Deploy 完成后，直接访问 Vercel 分配的域名

## 成本控制建议

- 使用 `gpt-4o-mini` 或更低价模型
- 限制 `max_tokens`（示例 500）
- 对重复输入做缓存（可用 Vercel KV/Upstash Redis）
- 增加简单限流，避免滥用
