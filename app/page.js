
"use client";
import { useState } from "react";
export default function Home() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState("");
  async function onGenerate(e) {
    e.preventDefault();
    setError(""); setResult("");
    if (!input.trim()) { setError("请输入你的目标或描述"); return; }
    try {
      setLoading(true);
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input: input.trim(), locale: "zh-CN", tone: "professional" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "生成失败");
      setResult(data.prompt || "");
    } catch (err) { setError(err.message || "生成失败"); }
    finally { setLoading(false); }
  }
  function copy(){ if(!result) return; navigator.clipboard.writeText(result); alert("已复制"); }
  return (
    <main className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold">提示词优化器</h1>
      <p className="text-gray-500 mt-2">输入你的目标，我将生成结构化、可执行的 AI 提示词。</p>
      <form onSubmit={onGenerate} className="bg-white rounded-2xl shadow p-6 mt-6 space-y-4">
        <textarea className="w-full rounded-xl border border-gray-300 p-3 h-40"
          value={input} onChange={(e)=>setInput(e.target.value.slice(0,1000))}
          placeholder="例如：为小学生设计一堂30分钟的AI课程……" />
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 rounded-xl bg-black text-white" disabled={loading}>{loading?"生成中…":"生成优化提示词"}</button>
          <button type="button" className="px-4 py-2 rounded-xl border" onClick={()=>setInput("")} disabled={loading}>清空</button>
        </div>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        {result && (
          <div className="mt-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">优化后的提示词</h2>
              <button type="button" className="px-3 py-1 rounded-lg border" onClick={copy}>复制</button>
            </div>
            <pre className="whitespace-pre-wrap bg-gray-50 p-4 rounded-xl border text-sm mt-2">{result}</pre>
          </div>
        )}
      </form>
      <footer className="text-center text-sm text-gray-500 mt-10">© {new Date().getFullYear()} Prompt Optimizer</footer>
    </main>
  );
}
