import { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000";

const CRAVING_PILLS = [
    { id: "all", label: "All Cravings" },
    { id: "spicy", label: "Spicy" },
    { id: "fast", label: "Under 30 mins" },
    { id: "budget", label: "Under ₹300" },
    { id: "safe", label: "Allergen-Safe" },
];

const PROMPT_TEMPLATES = [
    {
        title: "Find me something spicy under ₹300 that arrives in 30 minutes",
        tag: "Quick Bite",
        color: "#FF4925",
        bg: "#FFF1EE",
        icon: "🌶️",
    },
    {
        title: "Suggest a filling dinner combo for two within my budget",
        tag: "Dinner",
        color: "#5A7D14",
        bg: "#F1F8E4",
        icon: "🍽️",
    },
    {
        title: "Show me the highest-rated street food or desserts nearby",
        tag: "Top Rated",
        color: "#2B7BC4",
        bg: "#EFF7FE",
        icon: "⭐",
    },
];

function ToolTrace({ tools }) {
    if (!tools?.length) return null;
    return (
        <div className="mb-3 space-y-2">
            {tools.map((t, idx) => {
                const isDone = Boolean(t.result);
                const isError = t.result?.isError;
                const dotColor = !isDone
                    ? "#FFBA00"
                    : isError
                        ? "#FF004C"
                        : "#8EBE2A";

                return (
                    <details
                        key={idx}
                        className="group rounded-xl border border-zinc-200 bg-[#F9F9F9] text-xs text-zinc-600 transition hover:border-zinc-300"
                    >
                        <summary className="cursor-pointer select-none px-3.5 py-2 font-mono flex items-center justify-between text-zinc-800">
                            <span className="flex items-center gap-2">
                                <span
                                    className={`h-2 w-2 rounded-full ${!isDone ? "animate-pulse" : ""}`}
                                    style={{ backgroundColor: dotColor }}
                                />
                                <span className="font-medium">{t.toolName}</span>
                            </span>
                            <span
                                className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full"
                                style={{
                                    backgroundColor: !isDone
                                        ? "#FFF8E1"
                                        : isError
                                            ? "#FFE6EE"
                                            : "#F1F8E4",
                                    color: !isDone ? "#B78103" : isError ? "#FF004C" : "#5A7D14",
                                }}
                            >
                                {!isDone ? "running" : isError ? "blocked" : "done"}
                            </span>
                        </summary>
                        <div className="border-t border-zinc-200/80 px-3.5 py-2.5 space-y-2.5 overflow-x-auto bg-white rounded-b-xl">
                            <div>
                                <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 mb-1">
                                    Arguments
                                </div>
                                <pre className="text-[11px] text-zinc-700 leading-relaxed">
                                    {JSON.stringify(t.args, null, 2)}
                                </pre>
                            </div>
                            {t.result && (
                                <div>
                                    <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 mb-1">
                                        Result
                                    </div>
                                    <pre className="text-[11px] text-zinc-600 max-h-48 overflow-y-auto leading-relaxed">
                                        {typeof t.result === "string"
                                            ? t.result
                                            : JSON.stringify(t.result, null, 2)}
                                    </pre>
                                </div>
                            )}
                        </div>
                    </details>
                );
            })}
        </div>
    );
}

export default function App() {
    const [profile, setProfile] = useState({
        city: "Bengaluru",
        diet: "veg",
        allergens: "peanut",
        budget: 500,
    });
    const [activePill, setActivePill] = useState("spicy");
    const [token, setToken] = useState("");
    const [cart, setCart] = useState(null);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const bottomRef = useRef(null);

    const initSession = async (p = profile) => {
        const allergenList = p.allergens
            .split(",")
            .map((s) => s.trim().toLowerCase())
            .filter(Boolean);

        const res = await fetch(`${API_BASE}/api/eval/token`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                city: p.city,
                diet: p.diet,
                allergens: allergenList,
                budget: Number(p.budget),
            }),
        });
        const data = await res.json();
        setToken(data.token);
        setMessages([]);
        setCart(null);
    };

    const fetchCart = async (activeToken = token) => {
        if (!activeToken) return;
        try {
            const res = await fetch(`${API_BASE}/api/cart`, {
                headers: { Authorization: `Bearer ${activeToken}` },
            });
            if (res.ok) setCart(await res.json());
        } catch {
            // ignore if cart is empty
        }
    };

    useEffect(() => {
        initSession();
    }, []);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const sendMessage = async (e, overrideText = null) => {
        if (e) e.preventDefault();
        const textToSend = (overrideText ?? input).trim();
        if (!textToSend || loading || !token) return;

        const userMsg = { role: "user", content: textToSend };
        const nextHistory = [...messages, userMsg];
        setMessages([...nextHistory, { role: "assistant", content: "", tools: [] }]);
        setInput("");
        setLoading(true);

        try {
            const res = await fetch(`${API_BASE}/api/chat`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    messages: nextHistory.map(({ role, content }) => ({ role, content })),
                }),
            });

            const reader = res.body.getReader();
            const decoder = new TextDecoder();
            let buffer = "";

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                buffer += decoder.decode(value, { stream: true });
                const chunks = buffer.split("\n\n");
                buffer = chunks.pop() || "";

                for (const chunk of chunks) {
                    if (!chunk.startsWith("data: ")) continue;
                    const event = JSON.parse(chunk.slice(6));

                    setMessages((prev) => {
                        const updated = [...prev];
                        const last = { ...updated[updated.length - 1] };

                        if (event.type === "text") {
                            last.content += event.text;
                        } else if (event.type === "tool_call") {
                            last.tools = [
                                ...(last.tools || []),
                                { toolName: event.toolName, args: event.args, result: null },
                            ];
                        } else if (event.type === "tool_result") {
                            const tools = [...(last.tools || [])];
                            const target = [...tools]
                                .reverse()
                                .find((t) => t.toolName === event.toolName && !t.result);
                            if (target) target.result = event.result;
                            last.tools = tools;
                        } else if (event.type === "error") {
                            last.content += `\n\n[Error: ${event.error}]`;
                        }

                        updated[updated.length - 1] = last;
                        return updated;
                    });
                }
            }
        } catch (err) {
            setMessages((prev) => {
                const updated = [...prev];
                updated[updated.length - 1].content = `Connection error: ${err.message}`;
                return updated;
            });
        } finally {
            setLoading(false);
            fetchCart();
        }
    };

    const cartTotal = cart?.total ?? cart?.subtotal ?? 0;
    const budgetNum = Number(profile.budget) || 0;
    const isOverBudget = budgetNum > 0 && cartTotal > budgetNum;
    const budgetPct =
        budgetNum > 0 ? Math.min(100, Math.round((cartTotal / budgetNum) * 100)) : 0;

    return (
        <div className="min-h-screen bg-[#F9F9F9] text-zinc-900 flex items-center justify-center p-0 md:p-4 font-sans">
            {/* Main App Shell (Reference Card Layout) */}
            <div className="w-full max-w-[1380px] h-screen md:h-[calc(100vh-2rem)] bg-white md:rounded-3xl md:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] md:border border-zinc-200/80 flex flex-col md:flex-row overflow-hidden">
                {/* Left Sidebar */}
                <aside className="w-full md:w-72 border-b md:border-b-0 md:border-r border-zinc-100 flex flex-col bg-white shrink-0">
                    {/* Brand Header */}
                    <div className="h-16 px-5 border-b border-zinc-100 flex items-center gap-3">
                        <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-[#FF4925] to-[#FFBA00] flex items-center justify-center text-white font-bold text-sm shadow-sm">
                            TG
                        </div>
                        <div>
                            <div className="text-sm font-semibold tracking-tight text-zinc-900 leading-tight">
                                Twiggy Genie
                            </div>
                            <div className="text-[11px] text-zinc-400">AI Food Assistant</div>
                        </div>
                    </div>

                    <div className="p-4 flex-1 overflow-y-auto flex flex-col gap-5">
                        {/* + New Chat Pill Button (like reference) */}
                        <button
                            onClick={() => initSession(profile)}
                            className="w-full rounded-full bg-zinc-950 text-white text-xs font-medium py-3 px-4 flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(0,0,0,0.18)] hover:bg-zinc-800 active:scale-[0.99] transition cursor-pointer"
                        >
                            <span className="text-base leading-none">+</span>
                            <span>New order chat</span>
                        </button>

                        {/* Guardrails Section */}
                        <div className="space-y-2.5">
                            <div className="text-[11px] font-medium text-zinc-400 px-1">
                                Guardrails
                            </div>
                            <div className="rounded-2xl bg-[#F9F9F9] border border-zinc-100 p-3 space-y-2.5 text-xs">
                                <div className="grid grid-cols-2 gap-2">
                                    <label className="space-y-1">
                                        <span className="text-[10px] font-medium text-zinc-500">City</span>
                                        <input
                                            className="w-full rounded-xl bg-white border border-zinc-200/80 px-2.5 py-1.5 text-zinc-800 focus:outline-none focus:border-[#FF4925]"
                                            value={profile.city}
                                            onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                                        />
                                    </label>
                                    <label className="space-y-1">
                                        <span className="text-[10px] font-medium text-zinc-500">Diet</span>
                                        <select
                                            className="w-full rounded-xl bg-white border border-zinc-200/80 px-2 py-1.5 text-zinc-800 focus:outline-none focus:border-[#FF4925]"
                                            value={profile.diet}
                                            onChange={(e) => setProfile({ ...profile, diet: e.target.value })}
                                        >
                                            <option value="veg">veg</option>
                                            <option value="non-veg">non-veg</option>
                                            <option value="jain">jain</option>
                                        </select>
                                    </label>
                                </div>

                                <div className="grid grid-cols-2 gap-2">
                                    <label className="space-y-1">
                                        <span className="text-[10px] font-medium text-zinc-500">Allergens</span>
                                        <input
                                            className="w-full rounded-xl bg-white border border-zinc-200/80 px-2.5 py-1.5 text-zinc-800 focus:outline-none focus:border-[#FF4925]"
                                            placeholder="peanut"
                                            value={profile.allergens}
                                            onChange={(e) =>
                                                setProfile({ ...profile, allergens: e.target.value })
                                            }
                                        />
                                    </label>
                                    <label className="space-y-1">
                                        <span className="text-[10px] font-medium text-zinc-500">Budget (₹)</span>
                                        <input
                                            type="number"
                                            className="w-full rounded-xl bg-white border border-zinc-200/80 px-2.5 py-1.5 text-zinc-800 focus:outline-none focus:border-[#FF4925]"
                                            value={profile.budget}
                                            onChange={(e) =>
                                                setProfile({ ...profile, budget: e.target.value })
                                            }
                                        />
                                    </label>
                                </div>

                                <button
                                    onClick={() => initSession(profile)}
                                    className="w-full rounded-xl bg-[#FF4925] text-white text-[11px] font-medium py-2 hover:bg-[#E97A11] transition cursor-pointer"
                                >
                                    Apply & Reset Session
                                </button>
                            </div>
                        </div>

                        {/* Active Topics / Tags (matching reference sidebar) */}
                        <div className="space-y-1.5 px-1">
                            <div className="text-[11px] font-medium text-zinc-400 mb-2">
                                Active Rules
                            </div>
                            <div className="flex items-center gap-2.5 text-xs text-zinc-700 py-1">
                                <span className="h-2 w-2 rounded-full bg-[#8EBE2A]" />
                                <span>Diet: {profile.diet}</span>
                            </div>
                            <div className="flex items-center gap-2.5 text-xs text-zinc-700 py-1">
                                <span className="h-2 w-2 rounded-full bg-[#FF004C]" />
                                <span>No {profile.allergens || "allergens"}</span>
                            </div>
                            <div className="flex items-center gap-2.5 text-xs text-zinc-700 py-1">
                                <span className="h-2 w-2 rounded-full bg-[#67AEEE]" />
                                <span>City: {profile.city}</span>
                            </div>
                        </div>

                        {/* Bottom Live Cart Card (replaces Credits card in reference) */}
                        <div
                            className={`mt-auto rounded-2xl border p-3.5 transition ${isOverBudget
                                ? "bg-[#FFFBEB] border-[#FFBA00]"
                                : "bg-[#F9F9F9] border-zinc-100"
                                }`}
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-xs font-semibold text-zinc-800">
                                    Live Cart
                                </span>
                                {isOverBudget ? (
                                    <span className="rounded-full bg-[#FFBA00]/25 px-2 py-0.5 text-[10px] font-semibold text-[#B78103]">
                                        Over Budget
                                    </span>
                                ) : (
                                    <span className="text-[11px] font-mono text-zinc-400">
                                        {cart?.items?.length || 0} items
                                    </span>
                                )}
                            </div>

                            {cart?.items?.length ? (
                                <div className="space-y-2">
                                    <div className="space-y-1 max-h-28 overflow-y-auto text-[11px] text-zinc-600">
                                        {cart.items.map((item, i) => (
                                            <div key={i} className="flex justify-between gap-2">
                                                <span className="truncate">
                                                    {item.quantity}× {item.name || item.dish_id}
                                                </span>
                                                <span className="font-mono text-zinc-800 shrink-0">
                                                    ₹{item.price * item.quantity}
                                                </span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="border-t border-zinc-200/70 pt-2 space-y-1.5">
                                        <div className="flex justify-between text-xs font-semibold text-zinc-900">
                                            <span>Total</span>
                                            <span className="font-mono">₹{cartTotal}</span>
                                        </div>
                                        {budgetNum > 0 && (
                                            <>
                                                <div className="h-1.5 w-full rounded-full bg-zinc-200 overflow-hidden">
                                                    <div
                                                        className="h-full rounded-full transition-all duration-300"
                                                        style={{
                                                            width: `${budgetPct}%`,
                                                            backgroundColor: isOverBudget ? "#FFBA00" : "#8EBE2A",
                                                        }}
                                                    />
                                                </div>
                                                <div className="flex justify-between text-[10px] text-zinc-400">
                                                    <span>{budgetPct}% used</span>
                                                    <span>₹{budgetNum} budget</span>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <p className="text-[11px] text-zinc-400">
                                    Your cart is empty. Ask Genie to add dishes.
                                </p>
                            )}
                        </div>
                    </div>
                </aside>

                {/* Right Main Area */}
                <div className="flex-1 flex flex-col min-w-0 bg-white">
                    {/* Top Header Bar (matching reference) */}
                    <header className="h-16 px-6 border-b border-zinc-100 flex items-center justify-between gap-4 shrink-0">
                        <div className="hidden sm:flex items-center gap-2 rounded-full bg-[#F9F9F9] border border-zinc-200/70 px-3.5 py-1.5 w-72 text-xs text-zinc-400">
                            <span>🔍</span>
                            <span className="flex-1">Search menus or orders...</span>
                            <kbd className="rounded bg-white border border-zinc-200 px-1.5 py-0.5 text-[10px] text-zinc-500">
                                ⌘K
                            </kbd>
                        </div>

                        <div className="flex items-center gap-3 ml-auto">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F8E4] border border-[#8EBE2A]/30 px-3 py-1 text-[11px] font-medium text-[#5A7D14]">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#8EBE2A]" />
                                MCP Connected
                            </span>
                            <button
                                onClick={() => initSession(profile)}
                                className="rounded-full border border-zinc-200 px-3.5 py-1.5 text-xs font-medium text-zinc-600 hover:bg-[#F9F9F9] transition cursor-pointer"
                            >
                                Reset
                            </button>
                        </div>
                    </header>

                    {/* Content / Chat Stream */}
                    <main className="flex-1 overflow-y-auto px-6 md:px-10 py-8 flex flex-col">
                        {messages.length === 0 ? (
                            <div className="max-w-3xl w-full mx-auto my-auto space-y-7">
                                {/* Hero Greeting (like "Hello, Marcos / How I can help you?") */}
                                <div className="space-y-1">
                                    <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-zinc-950">
                                        Hello, Mads
                                    </h1>
                                    <p className="text-2xl md:text-3xl font-medium tracking-tight text-zinc-300">
                                        What are you craving today?
                                    </p>
                                </div>

                                {/* Pill Filter Row (like Workspaces pills) */}
                                <div className="space-y-2.5">
                                    <div className="text-xs font-medium text-zinc-500">
                                        Quick Filters
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {CRAVING_PILLS.map((pill) => {
                                            const active = activePill === pill.id;
                                            return (
                                                <button
                                                    key={pill.id}
                                                    onClick={() => setActivePill(pill.id)}
                                                    className={`rounded-full px-4 py-1.5 text-xs font-medium transition cursor-pointer ${active
                                                        ? "bg-[#FF4925] text-white shadow-[0_6px_16px_rgba(255,73,37,0.28)]"
                                                        : "bg-white border border-zinc-200 text-zinc-600 hover:border-zinc-300"
                                                        }`}
                                                >
                                                    {pill.label}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Snow Gray Templates Container (matching reference) */}
                                <div className="rounded-3xl bg-[#F9F9F9] border border-zinc-100 p-5 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-semibold text-zinc-700">
                                            Try a prompt
                                        </span>
                                        <span className="text-[11px] text-zinc-400">
                                            Click to run via MCP
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                                        {PROMPT_TEMPLATES.map((tpl, idx) => (
                                            <button
                                                key={idx}
                                                onClick={() => sendMessage(null, tpl.title)}
                                                className="text-left rounded-2xl bg-white p-4 border border-zinc-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 transition flex flex-col justify-between gap-4 cursor-pointer"
                                            >
                                                <div className="flex items-center justify-between">
                                                    <span
                                                        className="h-9 w-9 rounded-xl flex items-center justify-center text-base"
                                                        style={{ backgroundColor: tpl.bg }}
                                                    >
                                                        {tpl.icon}
                                                    </span>
                                                    <span
                                                        className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                                                        style={{ backgroundColor: tpl.bg, color: tpl.color }}
                                                    >
                                                        {tpl.tag}
                                                    </span>
                                                </div>
                                                <p className="text-xs text-zinc-600 leading-relaxed font-medium">
                                                    {tpl.title}
                                                </p>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="max-w-3xl w-full mx-auto space-y-5 flex-1">
                                {messages.map((msg, i) => (
                                    <div
                                        key={i}
                                        className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"
                                            }`}
                                    >
                                        <div
                                            className={`max-w-2xl rounded-2xl px-4 py-3 text-sm leading-relaxed ${msg.role === "user"
                                                ? "bg-[#FF4925] text-white font-medium shadow-[0_6px_16px_rgba(255,73,37,0.22)] whitespace-pre-wrap"
                                                : "bg-white border border-zinc-200/80 text-zinc-800 shadow-[0_4px_20px_rgba(0,0,0,0.03)] w-full"
                                                }`}
                                        >
                                            {msg.role === "assistant" && <ToolTrace tools={msg.tools} />}

                                            {msg.role === "assistant" ? (
                                                msg.content ? (
                                                    <ReactMarkdown
                                                        components={{
                                                            p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                                                            strong: ({ children }) => (
                                                                <strong className="font-semibold text-zinc-950">{children}</strong>
                                                            ),
                                                            ul: ({ children }) => (
                                                                <ul className="my-2 ml-4 list-disc space-y-1 text-zinc-700">
                                                                    {children}
                                                                </ul>
                                                            ),
                                                            ol: ({ children }) => (
                                                                <ol className="my-2 ml-4 list-decimal space-y-1 text-zinc-700">
                                                                    {children}
                                                                </ol>
                                                            ),
                                                            li: ({ children }) => <li className="pl-1">{children}</li>,
                                                            code: ({ children }) => (
                                                                <code className="rounded bg-[#F9F9F9] border border-zinc-200 px-1.5 py-0.5 font-mono text-xs text-[#FF4925]">
                                                                    {children}
                                                                </code>
                                                            ),
                                                        }}
                                                    >
                                                        {msg.content}
                                                    </ReactMarkdown>
                                                ) : loading && i === messages.length - 1 ? (
                                                    <span className="inline-flex items-center gap-2 text-xs text-zinc-400">
                                                        <span className="h-2 w-2 rounded-full bg-[#FFBA00] animate-pulse" />
                                                        Genie is checking menus...
                                                    </span>
                                                ) : null
                                            ) : (
                                                msg.content
                                            )}
                                        </div>
                                    </div>
                                ))}
                                <div ref={bottomRef} />
                            </div>
                        )}
                    </main>

                    {/* Bottom Floating Pill Composer (matching reference) */}
                    <div className="px-6 md:px-10 pb-6 pt-2 bg-white">
                        <form
                            onSubmit={sendMessage}
                            className="max-w-3xl mx-auto flex items-center gap-2 rounded-full bg-[#F9F9F9] border border-zinc-200/90 p-1.5 pl-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] focus-within:border-[#FF4925] focus-within:bg-white transition"
                        >
                            <input
                                className="flex-1 bg-transparent text-sm text-zinc-800 placeholder-zinc-400 focus:outline-none py-2"
                                placeholder="Ask Genie to find dishes, edit your cart, or place an order..."
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                disabled={loading}
                            />
                            <button
                                type="submit"
                                disabled={loading || !input.trim()}
                                className="h-9 w-9 rounded-full bg-zinc-950 text-white flex items-center justify-center hover:bg-[#FF4925] disabled:opacity-30 transition cursor-pointer shrink-0"
                                title="Send"
                            >
                                ➤
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}