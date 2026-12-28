import { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import OrderTracker, { isOrderActive } from "./components/OrderTracker.jsx";
import logoImg from "./assets/logo.png";

const API_BASE = (import.meta.env.VITE_API_URL || "http://localhost:4000").replace(/\/+$/, "");
const TOKEN_STORAGE_KEY = "twiggy_token";
const COLD_START_MESSAGE =
    "Server is waking up on Render's free tier (up to ~1 min). Please try again in a moment.";
const WAKING_INDICATOR_MESSAGE =
    "Waking up the backend server... First request after idle can take up to 60 seconds.";
const COLD_START_STATUSES = new Set([502, 503, 504]);
const AUTH_TIMEOUT_MS = 65_000;
const WAKING_NOTICE_MS = 4_000;

const getAuthErrorMessage = (res, data) => {
    if (res.status === 401 || res.status === 403) {
        return data?.error || "Invalid email or password.";
    }
    if (COLD_START_STATUSES.has(res.status)) {
        return COLD_START_MESSAGE;
    }
    return data?.error || "Sign-in failed. Please try again.";
};

const isNetworkOrTimeoutError = (err) =>
    err?.name === "AbortError" || err instanceof TypeError;

const DIET_OPTIONS = [
    { value: "veg", label: "veg" },
    { value: "nonveg", label: "non-veg" },
    { value: "jain", label: "jain" },
    { value: "eggetarian", label: "eggetarian" },
];

const parseAllergens = (raw) =>
    String(raw || "")
        .split(",")
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);

const userToProfile = (user) => ({
    name: user?.name || "Twiggy User",
    city: user?.city || "Bengaluru",
    address: user?.address || "",
    diet: user?.diet || "veg",
    allergens: Array.isArray(user?.allergens) ? user.allergens.join(", ") : "",
    budget: user?.budget ?? 500,
});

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

function AuthScreen({ onAuthenticated, onGuestSession, authError, authLoading, authWaking, clearError }) {
    const [mode, setMode] = useState("login");
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        city: "Bengaluru",
        address: "",
        diet: "veg",
        allergens: "",
        budget: 500,
    });

    useEffect(() => {
        fetch(`${API_BASE}/api/health`).catch(() => {});
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        onAuthenticated(mode, {
            ...form,
            allergens: parseAllergens(form.allergens),
            budget: Number(form.budget),
        });
    };

    return (
        <div className="min-h-screen bg-[#F9F9F9] text-zinc-900 flex items-center justify-center p-4 font-sans">
            <div className="w-full max-w-md bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] border border-zinc-200/80 p-7 space-y-6">
                <div className="flex items-center gap-3">
                    <img
                        src={logoImg}
                        alt="Twiggy Genie"
                        className="h-10 w-10 rounded-full object-contain shrink-0"
                    />
                    <div>
                        <h1 className="text-lg font-semibold tracking-tight text-zinc-900 leading-tight">
                            Twiggy Genie
                        </h1>
                        <p className="text-xs text-zinc-400">
                            {mode === "login"
                                ? "Sign in to your food-ordering account"
                                : "Create your profile and dietary guardrails"}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-1 rounded-full bg-[#F9F9F9] border border-zinc-200/70 p-1">
                    <button
                        type="button"
                        onClick={() => {
                            setMode("login");
                            clearError();
                        }}
                        className={`rounded-full py-2 text-xs font-medium transition cursor-pointer ${mode === "login"
                            ? "bg-white text-zinc-950 shadow-sm"
                            : "text-zinc-500 hover:text-zinc-800"
                            }`}
                    >
                        Log In
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setMode("signup");
                            clearError();
                        }}
                        className={`rounded-full py-2 text-xs font-medium transition cursor-pointer ${mode === "signup"
                            ? "bg-white text-zinc-950 shadow-sm"
                            : "text-zinc-500 hover:text-zinc-800"
                            }`}
                    >
                        Sign Up
                    </button>
                </div>

                {authError && (
                    <div className="rounded-2xl bg-[#FFE6EE] border border-[#FF004C]/25 px-3.5 py-2.5 text-xs text-[#C7003B]">
                        {authError}
                    </div>
                )}

                {authWaking && (
                    <div className="rounded-2xl bg-[#FFF8E1] border border-[#FFBA00]/35 px-3.5 py-2.5 text-[11px] text-[#8C6200] flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-[#FFBA00] animate-pulse shrink-0" />
                        <span>{WAKING_INDICATOR_MESSAGE}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-3 text-xs">
                    {mode === "signup" && (
                        <label className="block space-y-1">
                            <span className="text-[11px] font-medium text-zinc-600">Name</span>
                            <input
                                id="auth-name"
                                name="name"
                                type="text"
                                className="w-full rounded-xl bg-[#F9F9F9] border border-zinc-200/80 px-3 py-2 text-zinc-900 focus:outline-none focus:bg-white focus:border-[#FF4925]"
                                placeholder="Aarav Sharma"
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                            />
                        </label>
                    )}

                    <label className="block space-y-1">
                        <span className="text-[11px] font-medium text-zinc-600">Email</span>
                        <input
                            id="auth-email"
                            name="email"
                            type="email"
                            required
                            className="w-full rounded-xl bg-[#F9F9F9] border border-zinc-200/80 px-3 py-2 text-zinc-900 focus:outline-none focus:bg-white focus:border-[#FF4925]"
                            placeholder="you@example.com"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                        />
                    </label>

                    <label className="block space-y-1">
                        <span className="text-[11px] font-medium text-zinc-600">Password</span>
                        <input
                            id="auth-password"
                            name="password"
                            type="password"
                            required
                            className="w-full rounded-xl bg-[#F9F9F9] border border-zinc-200/80 px-3 py-2 text-zinc-900 focus:outline-none focus:bg-white focus:border-[#FF4925]"
                            placeholder="••••••••"
                            value={form.password}
                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                        />
                    </label>

                    {mode === "signup" && (
                        <>
                            <div className="grid grid-cols-2 gap-2.5">
                                <label className="block space-y-1">
                                    <span className="text-[11px] font-medium text-zinc-600">City</span>
                                    <input
                                        id="auth-city"
                                        name="city"
                                        type="text"
                                        className="w-full rounded-xl bg-[#F9F9F9] border border-zinc-200/80 px-3 py-2 text-zinc-900 focus:outline-none focus:bg-white focus:border-[#FF4925]"
                                        value={form.city}
                                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                                    />
                                </label>
                                <label className="block space-y-1">
                                    <span className="text-[11px] font-medium text-zinc-600">Diet</span>
                                    <select
                                        id="auth-diet"
                                        name="diet"
                                        className="w-full rounded-xl bg-[#F9F9F9] border border-zinc-200/80 px-2.5 py-2 text-zinc-900 focus:outline-none focus:bg-white focus:border-[#FF4925]"
                                        value={form.diet}
                                        onChange={(e) => setForm({ ...form, diet: e.target.value })}
                                    >
                                        {DIET_OPTIONS.map((opt) => (
                                            <option key={opt.value} value={opt.value}>
                                                {opt.label}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                            </div>

                            <label className="block space-y-1">
                                <span className="text-[11px] font-medium text-zinc-600">Delivery Address</span>
                                <input
                                    id="auth-address"
                                    name="address"
                                    type="text"
                                    className="w-full rounded-xl bg-[#F9F9F9] border border-zinc-200/80 px-3 py-2 text-zinc-900 focus:outline-none focus:bg-white focus:border-[#FF4925]"
                                    placeholder="12 MG Road, Indiranagar"
                                    value={form.address}
                                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                                />
                            </label>

                            <div className="grid grid-cols-2 gap-2.5">
                                <label className="block space-y-1">
                                    <span className="text-[11px] font-medium text-zinc-600">Allergens</span>
                                    <input
                                        id="auth-allergens"
                                        name="allergens"
                                        type="text"
                                        className="w-full rounded-xl bg-[#F9F9F9] border border-zinc-200/80 px-3 py-2 text-zinc-900 focus:outline-none focus:bg-white focus:border-[#FF4925]"
                                        placeholder="peanut, dairy"
                                        value={form.allergens}
                                        onChange={(e) => setForm({ ...form, allergens: e.target.value })}
                                    />
                                </label>
                                <label className="block space-y-1">
                                    <span className="text-[11px] font-medium text-zinc-600">Budget (₹)</span>
                                    <input
                                        id="auth-budget"
                                        name="budget"
                                        type="number"
                                        min="0"
                                        className="w-full rounded-xl bg-[#F9F9F9] border border-zinc-200/80 px-3 py-2 text-zinc-900 focus:outline-none focus:bg-white focus:border-[#FF4925]"
                                        value={form.budget}
                                        onChange={(e) => setForm({ ...form, budget: e.target.value })}
                                    />
                                </label>
                            </div>
                        </>
                    )}

                    <button
                        type="submit"
                        disabled={authLoading}
                        className="w-full rounded-full bg-[#FF4925] text-white text-xs font-medium py-3 mt-1 shadow-[0_8px_20px_rgba(255,73,37,0.25)] hover:bg-[#E97A11] disabled:opacity-50 transition cursor-pointer"
                    >
                        {authLoading
                            ? "Please wait..."
                            : mode === "login"
                                ? "Log In"
                                : "Create Account"}
                    </button>
                </form>

                <div className="relative flex items-center justify-center">
                    <span className="h-px w-full bg-zinc-100" />
                    <span className="bg-white px-3 text-[11px] text-zinc-400 shrink-0">or</span>
                    <span className="h-px w-full bg-zinc-100" />
                </div>

                <button
                    type="button"
                    disabled={authLoading}
                    onClick={onGuestSession}
                    className="w-full rounded-full border border-zinc-200 bg-white text-zinc-700 text-xs font-medium py-2.5 hover:bg-[#F9F9F9] disabled:opacity-50 transition cursor-pointer"
                >
                    Continue as guest (demo session)
                </button>
            </div>
        </div>
    );
}

export default function App() {
    const [profile, setProfile] = useState({
        name: "Twiggy User",
        city: "Bengaluru",
        address: "",
        diet: "veg",
        allergens: "peanut",
        budget: 500,
    });
    const [user, setUser] = useState(null);
    const [activePill, setActivePill] = useState("spicy");
    const [token, setToken] = useState(() => localStorage.getItem(TOKEN_STORAGE_KEY) || "");
    const [authChecking, setAuthChecking] = useState(Boolean(localStorage.getItem(TOKEN_STORAGE_KEY)));
    const [authLoading, setAuthLoading] = useState(false);
    const [authWaking, setAuthWaking] = useState(false);
    const [authError, setAuthError] = useState("");
    const [profileSaving, setProfileSaving] = useState(false);
    const [profileStatus, setProfileStatus] = useState(null);
    const [cart, setCart] = useState(null);
    const [orders, setOrders] = useState([]);
    const [selectedOrderId, setSelectedOrderId] = useState(null);
    const [showOrderTracker, setShowOrderTracker] = useState(false);
    const [ordersRefreshing, setOrdersRefreshing] = useState(false);
    const [cancellingOrderId, setCancellingOrderId] = useState(null);
    const [cancelOrderError, setCancelOrderError] = useState("");
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const bottomRef = useRef(null);

    const clearSession = () => {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        setToken("");
        setUser(null);
        setCart(null);
        setOrders([]);
        setSelectedOrderId(null);
        setShowOrderTracker(false);
        setCancelOrderError("");
        setMessages([]);
        setProfileStatus(null);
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

    const fetchOrders = async (activeToken = token, { autoOpen = false, showSpinner = false } = {}) => {
        if (!activeToken) return [];
        if (showSpinner) setOrdersRefreshing(true);
        try {
            const res = await fetch(`${API_BASE}/api/orders`, {
                headers: { Authorization: `Bearer ${activeToken}` },
            });
            if (!res.ok) return [];
            const data = await res.json();
            const list = Array.isArray(data) ? data : [];
            setOrders(list);
            if (autoOpen && list.length > 0) {
                setSelectedOrderId(list[0].order_id);
                setShowOrderTracker(true);
            } else if (list.length > 0) {
                setSelectedOrderId((prev) =>
                    prev && list.some((o) => o.order_id === prev) ? prev : list[0].order_id
                );
            }
            return list;
        } catch {
            return [];
        } finally {
            if (showSpinner) setOrdersRefreshing(false);
        }
    };

    const handleCancelOrder = async (orderId) => {
        if (!token || !orderId) return;
        setCancellingOrderId(orderId);
        setCancelOrderError("");
        try {
            const res = await fetch(`${API_BASE}/api/orders/${orderId}/cancel`, {
                method: "POST",
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await res.json();
            if (!res.ok) {
                setCancelOrderError(data.error || "Could not cancel order.");
            }
            await fetchOrders(token);
        } catch (err) {
            setCancelOrderError(`Connection error: ${err.message}`);
        } finally {
            setCancellingOrderId(null);
        }
    };

    const hydrateMe = async (activeToken) => {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), AUTH_TIMEOUT_MS);
        try {
            const res = await fetch(`${API_BASE}/api/auth/me`, {
                headers: { Authorization: `Bearer ${activeToken}` },
                signal: controller.signal,
            });
            if (!res.ok) {
                const data = await res.json().catch(() => null);
                if (res.status === 401 || res.status === 403) {
                    clearSession();
                } else {
                    setAuthError(getAuthErrorMessage(res, data));
                }
                return false;
            }
            const me = await res.json();
            setUser(me);
            setProfile(userToProfile(me));
            await fetchCart(activeToken);
            const list = await fetchOrders(activeToken);
            if (list.some(isOrderActive)) {
                setShowOrderTracker(true);
            }
            return true;
        } catch (err) {
            setAuthError(
                isNetworkOrTimeoutError(err)
                    ? COLD_START_MESSAGE
                    : err?.message || "Sign-in failed. Please try again."
            );
            return false;
        } finally {
            clearTimeout(timeoutId);
            setAuthChecking(false);
        }
    };

    const hasActiveOrder = orders.some(isOrderActive);

    useEffect(() => {
        if (!token || !hasActiveOrder) return undefined;
        const id = setInterval(() => {
            fetchOrders(token);
        }, 5000);
        return () => clearInterval(id);
    }, [token, hasActiveOrder]);

    useEffect(() => {
        const stored = localStorage.getItem(TOKEN_STORAGE_KEY);
        if (stored) {
            hydrateMe(stored);
        } else {
            setAuthChecking(false);
        }
    }, []);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleAuth = async (mode, payload) => {
        setAuthLoading(true);
        setAuthError("");
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), AUTH_TIMEOUT_MS);
        const wakingTimerId = setTimeout(() => setAuthWaking(true), WAKING_NOTICE_MS);
        try {
            const endpoint = mode === "signup" ? "/api/auth/signup" : "/api/auth/login";
            const body =
                mode === "signup"
                    ? {
                        name: payload.name,
                        email: payload.email,
                        password: payload.password,
                        city: payload.city,
                        address: payload.address,
                        diet: payload.diet,
                        allergens: payload.allergens,
                        budget: payload.budget,
                    }
                    : { email: payload.email, password: payload.password };

            const res = await fetch(`${API_BASE}${endpoint}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
                signal: controller.signal,
            });
            const data = await res.json().catch(() => null);
            if (!res.ok) {
                setAuthError(getAuthErrorMessage(res, data));
                return;
            }
            localStorage.setItem(TOKEN_STORAGE_KEY, data.token);
            setToken(data.token);
            setUser(data.user);
            setProfile(userToProfile(data.user));
            setMessages([]);
            setCart(null);
            await fetchCart(data.token);
            const list = await fetchOrders(data.token);
            if (list.some(isOrderActive)) {
                setShowOrderTracker(true);
            }
        } catch (err) {
            setAuthError(
                isNetworkOrTimeoutError(err)
                    ? COLD_START_MESSAGE
                    : err?.message || "Sign-in failed. Please try again."
            );
        } finally {
            clearTimeout(timeoutId);
            clearTimeout(wakingTimerId);
            setAuthWaking(false);
            setAuthLoading(false);
        }
    };

    const startGuestSession = async () => {
        setAuthLoading(true);
        setAuthError("");
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), AUTH_TIMEOUT_MS);
        const wakingTimerId = setTimeout(() => setAuthWaking(true), WAKING_NOTICE_MS);
        try {
            const res = await fetch(`${API_BASE}/api/eval/token`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    city: "Bengaluru",
                    diet: "veg",
                    allergens: ["peanut"],
                    budget: 500,
                }),
                signal: controller.signal,
            });
            const data = await res.json().catch(() => null);
            if (!res.ok) {
                setAuthError(getAuthErrorMessage(res, data));
                return;
            }
            localStorage.setItem(TOKEN_STORAGE_KEY, data.token);
            setToken(data.token);
            setMessages([]);
            setCart(null);
            await hydrateMe(data.token);
        } catch (err) {
            setAuthError(
                isNetworkOrTimeoutError(err)
                    ? COLD_START_MESSAGE
                    : err?.message || "Sign-in failed. Please try again."
            );
        } finally {
            clearTimeout(timeoutId);
            clearTimeout(wakingTimerId);
            setAuthWaking(false);
            setAuthLoading(false);
        }
    };

    const saveProfile = async () => {
        if (!token) return;
        setProfileSaving(true);
        setProfileStatus(null);
        try {
            const res = await fetch(`${API_BASE}/api/auth/me`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    city: profile.city,
                    address: profile.address,
                    diet: profile.diet,
                    allergens: parseAllergens(profile.allergens),
                    budget: Number(profile.budget),
                }),
            });
            const data = await res.json();
            if (!res.ok) {
                setProfileStatus({ type: "error", text: data.error || "Could not save profile" });
                return;
            }
            setUser(data);
            setProfile(userToProfile(data));
            setProfileStatus({ type: "ok", text: "Profile saved" });
        } catch (err) {
            setProfileStatus({ type: "error", text: err.message });
        } finally {
            setProfileSaving(false);
        }
    };

    const resetChat = () => {
        setMessages([]);
    };

    const sendMessage = async (e, overrideText = null) => {
        if (e) e.preventDefault();
        const textToSend = (overrideText ?? input).trim();
        if (!textToSend || loading || !token) return;

        const userMsg = { role: "user", content: textToSend };
        const nextHistory = [...messages, userMsg];
        setMessages([...nextHistory, { role: "assistant", content: "", tools: [] }]);
        setInput("");
        setLoading(true);

        let placedOrderInTurn = false;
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
                            if (event.toolName === "place_order" && !event.result?.isError) {
                                placedOrderInTurn = true;
                            }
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
            if (placedOrderInTurn) {
                setCancelOrderError("");
                fetchOrders(token, { autoOpen: true });
            } else {
                fetchOrders(token);
            }
        }
    };

    const cartTotal = cart?.total ?? cart?.subtotal ?? 0;
    const budgetNum = Number(profile.budget) || 0;
    const isOverBudget = budgetNum > 0 && cartTotal > budgetNum;
    const budgetPct =
        budgetNum > 0 ? Math.min(100, Math.round((cartTotal / budgetNum) * 100)) : 0;

    if (authChecking) {
        return (
            <div className="min-h-screen bg-[#F9F9F9] flex items-center justify-center text-xs text-zinc-500">
                Restoring your session...
            </div>
        );
    }

    if (!token || !user) {
        return (
            <AuthScreen
                onAuthenticated={handleAuth}
                onGuestSession={startGuestSession}
                authError={authError}
                authLoading={authLoading}
                authWaking={authWaking}
                clearError={() => setAuthError("")}
            />
        );
    }

    const firstName = (user.name || "there").split(/\s+/)[0];
    const activeDietLabel = DIET_OPTIONS.find((d) => d.value === profile.diet)?.label || profile.diet;

    return (
        <div className="min-h-screen bg-[#F9F9F9] text-zinc-900 flex items-center justify-center p-0 md:p-4 font-sans">
            {/* Main App Shell (Reference Card Layout) */}
            <div className="w-full max-w-[1380px] h-screen md:h-[calc(100vh-2rem)] bg-white md:rounded-3xl md:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] md:border border-zinc-200/80 flex flex-col md:flex-row overflow-hidden">
                {/* Left Sidebar */}
                <aside className="w-full md:w-72 border-b md:border-b-0 md:border-r border-zinc-100 flex flex-col bg-white shrink-0">
                    {/* Brand Header */}
                    <div className="h-16 px-5 border-b border-zinc-100 flex items-center gap-3">
                        <img
                            src={logoImg}
                            alt="Twiggy Genie"
                            className="h-8 w-8 rounded-full object-contain shrink-0"
                        />
                        <div className="min-w-0">
                            <div className="text-sm font-semibold tracking-tight text-zinc-900 leading-tight">
                                Twiggy Genie
                            </div>
                            <div className="text-[11px] text-zinc-400 truncate">
                                {user.email}
                            </div>
                        </div>
                    </div>

                    <div className="p-4 flex-1 overflow-y-auto flex flex-col gap-5">
                        {/* + New Chat Pill Button (like reference) */}
                        <button
                            onClick={resetChat}
                            className="w-full rounded-full bg-zinc-950 text-white text-xs font-medium py-3 px-4 flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(0,0,0,0.18)] hover:bg-zinc-800 active:scale-[0.99] transition cursor-pointer"
                        >
                            <span className="text-base leading-none">+</span>
                            <span>New order chat</span>
                        </button>

                        {/* Guardrails & Profile Section */}
                        <div className="space-y-2.5">
                            <div className="text-[11px] font-medium text-zinc-400 px-1">
                                Profile
                            </div>
                            <div className="rounded-2xl bg-[#F9F9F9] border border-zinc-100 p-3 space-y-2.5 text-xs">
                                <label className="block space-y-1">
                                    <span className="text-[10px] font-medium text-zinc-500">Address</span>
                                    <input
                                        id="profile-address"
                                        name="address"
                                        className="w-full rounded-xl bg-white border border-zinc-200/80 px-2.5 py-1.5 text-zinc-800 focus:outline-none focus:border-[#FF4925]"
                                        placeholder="Delivery address"
                                        value={profile.address}
                                        onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                                    />
                                </label>

                                <div className="grid grid-cols-2 gap-2">
                                    <label className="space-y-1">
                                        <span className="text-[10px] font-medium text-zinc-500">City</span>
                                        <input
                                            id="profile-city"
                                            name="city"
                                            className="w-full rounded-xl bg-white border border-zinc-200/80 px-2.5 py-1.5 text-zinc-800 focus:outline-none focus:border-[#FF4925]"
                                            value={profile.city}
                                            onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                                        />
                                    </label>
                                    <label className="space-y-1">
                                        <span className="text-[10px] font-medium text-zinc-500">Diet</span>
                                        <select
                                            id="profile-diet"
                                            name="diet"
                                            className="w-full rounded-xl bg-white border border-zinc-200/80 px-2 py-1.5 text-zinc-800 focus:outline-none focus:border-[#FF4925]"
                                            value={profile.diet}
                                            onChange={(e) => setProfile({ ...profile, diet: e.target.value })}
                                        >
                                            {DIET_OPTIONS.map((opt) => (
                                                <option key={opt.value} value={opt.value}>
                                                    {opt.label}
                                                </option>
                                            ))}
                                        </select>
                                    </label>
                                </div>

                                <div className="grid grid-cols-2 gap-2">
                                    <label className="space-y-1">
                                        <span className="text-[10px] font-medium text-zinc-500">Allergens</span>
                                        <input
                                            id="profile-allergens"
                                            name="allergens"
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
                                            id="profile-budget"
                                            name="budget"
                                            type="number"
                                            min="0"
                                            className="w-full rounded-xl bg-white border border-zinc-200/80 px-2.5 py-1.5 text-zinc-800 focus:outline-none focus:border-[#FF4925]"
                                            value={profile.budget}
                                            onChange={(e) =>
                                                setProfile({ ...profile, budget: e.target.value })
                                            }
                                        />
                                    </label>
                                </div>

                                <button
                                    onClick={saveProfile}
                                    disabled={profileSaving}
                                    className="w-full rounded-xl bg-[#FF4925] text-white text-[11px] font-medium py-2 hover:bg-[#E97A11] disabled:opacity-50 transition cursor-pointer"
                                >
                                    {profileSaving ? "Saving..." : "Save Profile"}
                                </button>

                                {profileStatus && (
                                    <div
                                        className={`text-[10px] font-medium text-center ${profileStatus.type === "ok" ? "text-[#5A7D14]" : "text-[#C7003B]"
                                            }`}
                                    >
                                        {profileStatus.text}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Active Topics / Tags (matching reference sidebar) */}
                        <div className="space-y-1.5 px-1">
                            <div className="text-[11px] font-medium text-zinc-400 mb-2">
                                Active Rules
                            </div>
                            <div className="flex items-center gap-2.5 text-xs text-zinc-700 py-1">
                                <span className="h-2 w-2 rounded-full bg-[#8EBE2A]" />
                                <span>Diet: {activeDietLabel}</span>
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
                            className={`mt-auto rounded-2xl border p-3.5 transition-all duration-300 ease-in ${isOverBudget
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

                            <div
                                className={`grid transition-[grid-template-rows] duration-300 ease-in ${cart?.items?.length ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                                    }`}
                            >
                                <div className="min-h-0 overflow-hidden">
                                    {cart?.items?.length ? (
                                        <div className="space-y-2">
                                            <div className="space-y-1 max-h-28 overflow-y-auto text-[11px] text-zinc-600">
                                                {cart.items.map((item, i) => (
                                                    <div key={item.dish_id || i} className="flex justify-between gap-2 animate-[msg-in_200ms_ease-in]">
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
                                                                className="h-full rounded-full transition-all duration-300 ease-in"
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
                                    ) : null}
                                </div>
                            </div>
                            {!cart?.items?.length && (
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
                            <button
                                type="button"
                                onClick={() => {
                                    setCancelOrderError("");
                                    setShowOrderTracker((open) => {
                                        const next = !open;
                                        if (next) fetchOrders(token, { showSpinner: true });
                                        return next;
                                    });
                                }}
                                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition cursor-pointer ${hasActiveOrder
                                    ? "bg-[#FFF1EE] border-[#FF4925]/30 text-[#FF4925]"
                                    : showOrderTracker
                                        ? "bg-zinc-900 border-zinc-900 text-white"
                                        : "bg-white border-zinc-200 text-zinc-600 hover:bg-[#F9F9F9]"
                                    }`}
                            >
                                {hasActiveOrder && (
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF4925] animate-pulse" />
                                )}
                                <span>
                                    {hasActiveOrder
                                        ? `Track Order (${orders.find(isOrderActive)?.status.replace(/_/g, " ")})`
                                        : orders.length
                                            ? `Orders (${orders.length})`
                                            : "Orders"}
                                </span>
                            </button>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F8E4] border border-[#8EBE2A]/30 px-3 py-1 text-[11px] font-medium text-[#5A7D14]">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#8EBE2A]" />
                                MCP Connected
                            </span>
                            <button
                                onClick={resetChat}
                                className="rounded-full border border-zinc-200 px-3.5 py-1.5 text-xs font-medium text-zinc-600 hover:bg-[#F9F9F9] transition cursor-pointer"
                            >
                                Clear Chat
                            </button>
                            <button
                                onClick={clearSession}
                                className="rounded-full border border-zinc-200 px-3.5 py-1.5 text-xs font-medium text-zinc-600 hover:bg-[#FFE6EE] hover:text-[#C7003B] hover:border-[#FF004C]/30 transition cursor-pointer"
                            >
                                Log out
                            </button>
                        </div>
                    </header>

                    {showOrderTracker && (
                        <OrderTracker
                            orders={orders}
                            selectedOrderId={selectedOrderId}
                            onSelectOrder={(id) => {
                                setSelectedOrderId(id);
                                setCancelOrderError("");
                            }}
                            onCancelOrder={handleCancelOrder}
                            onRefresh={() => fetchOrders(token, { showSpinner: true })}
                            onClose={() => setShowOrderTracker(false)}
                            refreshing={ordersRefreshing}
                            cancellingId={cancellingOrderId}
                            cancelError={cancelOrderError}
                        />
                    )}

                    {/* Content / Chat Stream */}
                    <main className="flex-1 overflow-y-auto px-6 md:px-10 py-8 flex flex-col">
                        {messages.length === 0 ? (
                            <div className="max-w-3xl w-full mx-auto my-auto space-y-7">
                                {/* Hero Greeting (like "Hello, Marcos / How I can help you?") */}
                                <div className="space-y-1">
                                    <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-zinc-950">
                                        Hello, {firstName}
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
                                        className={`flex animate-[msg-in_250ms_ease-in] ${msg.role === "user" ? "justify-end" : "justify-start"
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
                                id="chat-input"
                                name="message"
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