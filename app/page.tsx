"use client";

import { useMemo, useRef, useState } from "react";

type Agent = { id: string; name: string; description: string; accent: string };

const AGENTS: Agent[] = [
  { id: "agent_Xg7j3qp016OzCiiH", name: "ACCUPASS 客服助手", description: "活動報名、票券與帳務問題的第一線引導。", accent: "cyan" },
  { id: "agent_replace_with_new_id", name: "新 Agent 範本", description: "複製此設定後，填入新的 xAI agent_id 即可測試。", accent: "violet" },
];

export default function Home() {
  const [selectedId, setSelectedId] = useState(AGENTS[0].id);
  const [isListening, setIsListening] = useState(false);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: "agent", text: "你好，我是 ACCUPASS 客服助手。今天想協助你什麼？" }]);
  const inputRef = useRef<HTMLInputElement>(null);
  const selectedAgent = useMemo(() => AGENTS.find((agent) => agent.id === selectedId) ?? AGENTS[0], [selectedId]);
  function sendText() { const text = inputRef.current?.value.trim(); if (!text) return; setMessages((current) => [...current, { role: "user", text }, { role: "agent", text: "測試介面已收到你的訊息。連接安全 Relay 後，這裡會顯示 xAI Agent 的即時回覆。" }]); if (inputRef.current) inputRef.current.value = ""; }
  function toggleListening() { setIsListening((current) => !current); if (!isListening) setMessages((current) => [...current, { role: "system", text: "麥克風測試已啟動；安全 Relay 連線後會將音訊串流至 Agent。" }]); }
  return <main>
    <header className="topbar"><a className="brand" href="#top" aria-label="VoiceLab 首頁"><span className="brand-mark">V</span><span>VoiceLab</span><em>by ACCUPASS</em></a><div className="connection"><span className="status-dot" />安全 Relay 未設定</div></header>
    <section className="hero" id="top"><p className="eyebrow">XAI REALTIME VOICE AGENTS</p><h1>把每一次客服對話，<br /><i>做成可測試的體驗。</i></h1><p className="intro">為 ACCUPASS Voice Agent 建立的即時測試工作台。選擇 Agent、用語音或文字對話，並快速跳至客戶自助資源。</p><div className="hero-actions"><a className="button primary" href="#console">開始測試 <span>↘</span></a><a className="button secondary" href="https://accupass.uservoice.com/" target="_blank" rel="noreferrer">前往知識庫 <span>↗</span></a></div></section>
    <section className="workspace" id="console" aria-label="Agent 測試工作台">
      <aside className={`agents ${isPanelOpen ? "open" : ""}`}><div className="section-heading"><span>VOICE AGENTS</span><button onClick={() => setIsPanelOpen(false)} aria-label="關閉 Agent 清單">×</button></div>{AGENTS.map((agent) => <button key={agent.id} className={`agent-card ${selectedId === agent.id ? "selected" : ""}`} onClick={() => { setSelectedId(agent.id); setIsPanelOpen(false); }}><span className={`avatar ${agent.accent}`}>{agent.name.slice(0, 1)}</span><span><strong>{agent.name}</strong><small>{agent.id}</small></span>{selectedId === agent.id && <b>●</b>}</button>)}<div className="agent-tip"><b>新增 Agent</b><p>在 <code>app/page.tsx</code> 的 <code>AGENTS</code> 陣列加入名稱與 <code>agent_id</code>。</p></div></aside>
      <div className="conversation"><div className="conversation-head"><button className="mobile-agents" onClick={() => setIsPanelOpen(true)}>☰ <span>Agents</span></button><div><p>正在測試</p><h2>{selectedAgent.name}</h2></div><button className="more" aria-label="更多設定">•••</button></div><div className="transcript" aria-live="polite"><p className="date-label">TODAY · 12:04</p>{messages.map((message, index) => <div className={`message ${message.role}`} key={`${message.role}-${index}`}>{message.role === "agent" && <span className="mini-avatar">A</span>}<p>{message.text}</p></div>)}</div><div className="composer"><div className={`voice-state ${isListening ? "active" : ""}`}>{isListening ? "正在聆聽…" : "按下麥克風開始測試"}</div><div className="input-row"><button className={`mic ${isListening ? "recording" : ""}`} onClick={toggleListening} aria-label={isListening ? "停止麥克風測試" : "開始麥克風測試"}>{isListening ? "■" : "◉"}</button><input ref={inputRef} onKeyDown={(event) => event.key === "Enter" && sendText()} placeholder="輸入一段測試訊息…" aria-label="測試訊息" /><button className="send" onClick={sendText} aria-label="傳送訊息">↑</button></div></div></div>
      <aside className="resources"><p className="eyebrow">CUSTOMER HELP</p><h2>不只回答，<br />也能帶路。</h2><a className="knowledge-card" href="https://accupass.uservoice.com/" target="_blank" rel="noreferrer"><span className="knowledge-icon">⌁</span><span><small>ACCUPASS</small><strong>客戶服務中心</strong><em>常見問題與使用教學 ↗</em></span></a><div className="security-note"><span>✦</span><p><b>安全提醒</b>此頁不儲存 API key。請透過私密 Relay 設定 xAI 授權與流量限制。</p></div></aside>
    </section>
  </main>;
}
