import { useState } from "react";

const LIFECYCLE_STEPS = [
    { key: "PLACED", label: "Placed" },
    { key: "ACCEPTED", label: "Accepted" },
    { key: "PREPARING", label: "Preparing" },
    { key: "OUT_FOR_DELIVERY", label: "On the way" },
    { key: "DELIVERED", label: "Delivered" },
];

const STATUS_STYLES = {
    PLACED: { bg: "#EFF7FE", color: "#2B7BC4", dot: "#2B7BC4", label: "Placed" },
    ACCEPTED: { bg: "#FFF8E1", color: "#B78103", dot: "#FFBA00", label: "Accepted" },
    PREPARING: { bg: "#FFF1EE", color: "#FF4925", dot: "#FF4925", label: "Preparing" },
    OUT_FOR_DELIVERY: { bg: "#FFF1EE", color: "#E97A11", dot: "#FF4925", label: "Out for delivery" },
    DELIVERED: { bg: "#F1F8E4", color: "#5A7D14", dot: "#8EBE2A", label: "Delivered" },
    CANCELLED: { bg: "#FFE6EE", color: "#C7003B", dot: "#FF004C", label: "Cancelled" },
};

function formatTime(iso) {
    if (!iso) return "";
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

export function isOrderActive(order) {
    return order && order.status !== "DELIVERED" && order.status !== "CANCELLED";
}

export default function OrderTracker({
    orders,
    selectedOrderId,
    onSelectOrder,
    onCancelOrder,
    onRefresh,
    onClose,
    refreshing,
    cancellingId,
    cancelError,
}) {
    const [showHistory, setShowHistory] = useState(false);

    if (!orders.length) {
        return (
            <div className="border-b border-zinc-100 bg-[#F9F9F9] px-6 md:px-10 py-4">
                <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
                    <div className="text-xs text-zinc-500">
                        No orders yet. Once you confirm an order with Genie, live tracking will appear here.
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                        <button
                            type="button"
                            onClick={onRefresh}
                            disabled={refreshing}
                            className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-[11px] font-medium text-zinc-600 hover:bg-zinc-50 disabled:opacity-50 transition cursor-pointer"
                        >
                            {refreshing ? "Refreshing..." : "Refresh"}
                        </button>
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-[11px] text-zinc-500 hover:text-zinc-800 transition cursor-pointer"
                            aria-label="Close order tracker"
                        >
                            ✕
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const activeOrder =
        orders.find((o) => o.order_id === selectedOrderId) || orders[0];
    const style = STATUS_STYLES[activeOrder.status] || STATUS_STYLES.PLACED;
    const isActive = isOrderActive(activeOrder);
    const isCancelled = activeOrder.status === "CANCELLED";
    const canCancel = activeOrder.status === "PLACED" || activeOrder.status === "ACCEPTED";
    const currentIdx = LIFECYCLE_STEPS.findIndex((s) => s.key === activeOrder.status);

    const historyMap = new Map(
        (activeOrder.status_history || []).map((entry) => [entry.status, entry.timestamp])
    );

    const itemSummary = (activeOrder.items || [])
        .map((i) => `${i.quantity}× ${i.name || i.dish_id}`)
        .join(", ");

    return (
        <div className="border-b border-zinc-100 bg-[#F9F9F9] px-6 md:px-10 py-4 shrink-0">
            <div className="max-w-3xl mx-auto rounded-2xl bg-white border border-zinc-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] p-4 space-y-4">
                {/* Header row */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-semibold text-zinc-900 truncate">
                                {activeOrder.restaurant_name}
                            </span>
                            <span
                                className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                                style={{ backgroundColor: style.bg, color: style.color }}
                            >
                                <span
                                    className={`h-1.5 w-1.5 rounded-full ${isActive ? "animate-pulse" : ""}`}
                                    style={{ backgroundColor: style.dot }}
                                />
                                {style.label}
                            </span>
                            {isActive && (
                                <span className="text-[10px] text-zinc-400">
                                    Live • updates every 5s
                                </span>
                            )}
                        </div>
                        <div className="text-[11px] text-zinc-500 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                            <span className="font-mono text-zinc-400">
                                #{String(activeOrder.order_id).slice(-6)}
                            </span>
                            <span>•</span>
                            <span className="font-medium text-zinc-700">₹{activeOrder.total}</span>
                            {activeOrder.eta_minutes ? (
                                <>
                                    <span>•</span>
                                    <span>ETA ~{activeOrder.eta_minutes} min</span>
                                </>
                            ) : null}
                            {activeOrder.delivery_address ? (
                                <>
                                    <span>•</span>
                                    <span className="truncate max-w-[220px]">
                                        {activeOrder.delivery_address}
                                    </span>
                                </>
                            ) : null}
                        </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                        {canCancel && (
                            <button
                                type="button"
                                onClick={() => onCancelOrder(activeOrder.order_id)}
                                disabled={cancellingId === activeOrder.order_id}
                                className="rounded-full border border-[#FF004C]/30 bg-[#FFE6EE] px-3 py-1 text-[11px] font-medium text-[#C7003B] hover:bg-[#FFD6E2] disabled:opacity-50 transition cursor-pointer"
                            >
                                {cancellingId === activeOrder.order_id ? "Cancelling..." : "Cancel"}
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={onRefresh}
                            disabled={refreshing}
                            className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-[11px] font-medium text-zinc-600 hover:bg-[#F9F9F9] disabled:opacity-50 transition cursor-pointer"
                        >
                            {refreshing ? "Syncing..." : "Refresh"}
                        </button>
                        {orders.length > 1 && (
                            <button
                                type="button"
                                onClick={() => setShowHistory((v) => !v)}
                                className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-[11px] font-medium text-zinc-600 hover:bg-[#F9F9F9] transition cursor-pointer"
                            >
                                {showHistory ? "Hide list" : `All (${orders.length})`}
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-[11px] text-zinc-500 hover:text-zinc-800 transition cursor-pointer"
                            aria-label="Collapse order tracker"
                        >
                            ✕
                        </button>
                    </div>
                </div>

                {cancelError && (
                    <div className="rounded-xl bg-[#FFE6EE] border border-[#FF004C]/25 px-3 py-2 text-[11px] text-[#C7003B]">
                        {cancelError}
                    </div>
                )}

                {/* Progress Stepper or Cancelled Banner */}
                {isCancelled ? (
                    <div className="rounded-xl bg-[#FFE6EE]/70 border border-[#FF004C]/20 px-3.5 py-2.5 flex items-center justify-between text-xs text-[#C7003B]">
                        <span className="font-medium">This order was cancelled.</span>
                        {historyMap.get("CANCELLED") && (
                            <span className="font-mono text-[11px] opacity-80">
                                {formatTime(historyMap.get("CANCELLED"))}
                            </span>
                        )}
                    </div>
                ) : (
                    <div className="overflow-x-auto pb-1">
                        <div className="flex items-start min-w-[440px]">
                            {LIFECYCLE_STEPS.map((step, idx) => {
                                const ts = historyMap.get(step.key);
                                const isCompleted =
                                    activeOrder.status === "DELIVERED" || idx < currentIdx;
                                const isCurrent =
                                    activeOrder.status !== "DELIVERED" && idx === currentIdx;
                                const lineFilled =
                                    activeOrder.status === "DELIVERED" || idx < currentIdx;

                                return (
                                    <div key={step.key} className="flex-1 flex items-start relative">
                                        {idx < LIFECYCLE_STEPS.length - 1 && (
                                            <div
                                                className="h-0.5 absolute top-[9px] left-[calc(50%+10px)] right-[calc(-50%+10px)] transition-colors duration-300"
                                                style={{
                                                    backgroundColor: lineFilled ? "#8EBE2A" : "#E4E4E7",
                                                }}
                                            />
                                        )}
                                        <div className="w-full flex flex-col items-center text-center gap-1.5 relative z-10">
                                            <div
                                                className={`h-5 w-5 rounded-full flex items-center justify-center text-[10px] font-bold transition-all ${
                                                    isCurrent
                                                        ? "ring-4 ring-[#FF4925]/20 animate-pulse"
                                                        : ""
                                                }`}
                                                style={{
                                                    backgroundColor: isCompleted
                                                        ? "#8EBE2A"
                                                        : isCurrent
                                                            ? "#FF4925"
                                                            : "#F4F4F5",
                                                    color: isCompleted || isCurrent ? "#FFFFFF" : "#A1A1AA",
                                                    border:
                                                        isCompleted || isCurrent
                                                            ? "none"
                                                            : "1px solid #E4E4E7",
                                                }}
                                            >
                                                {isCompleted ? "✓" : idx + 1}
                                            </div>
                                            <div
                                                className={`text-[11px] leading-tight ${
                                                    isCurrent
                                                        ? "font-semibold text-zinc-900"
                                                        : isCompleted
                                                            ? "font-medium text-zinc-700"
                                                            : "text-zinc-400"
                                                }`}
                                            >
                                                {step.label}
                                            </div>
                                            <div className="text-[10px] font-mono text-zinc-400 h-3">
                                                {ts ? formatTime(ts) : ""}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Items summary */}
                {itemSummary && (
                    <div className="text-[11px] text-zinc-500 border-t border-zinc-100 pt-2.5 truncate">
                        <span className="font-medium text-zinc-700">Items:</span> {itemSummary}
                    </div>
                )}

                {/* Optional order switcher for multiple orders */}
                {showHistory && orders.length > 1 && (
                    <div className="border-t border-zinc-100 pt-2.5 space-y-1.5 max-h-36 overflow-y-auto">
                        {orders.map((ord) => {
                            const ordStyle = STATUS_STYLES[ord.status] || STATUS_STYLES.PLACED;
                            const selected = ord.order_id === activeOrder.order_id;
                            return (
                                <button
                                    key={ord.order_id}
                                    type="button"
                                    onClick={() => {
                                        onSelectOrder(ord.order_id);
                                        setShowHistory(false);
                                    }}
                                    className={`w-full flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-[11px] transition cursor-pointer ${
                                        selected
                                            ? "bg-[#F9F9F9] border border-zinc-200"
                                            : "hover:bg-[#F9F9F9] border border-transparent"
                                    }`}
                                >
                                    <div className="flex items-center gap-2 min-w-0">
                                        <span className="font-mono text-zinc-400 shrink-0">
                                            #{String(ord.order_id).slice(-6)}
                                        </span>
                                        <span className="font-medium text-zinc-800 truncate">
                                            {ord.restaurant_name}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2 shrink-0">
                                        <span className="font-mono text-zinc-600">₹{ord.total}</span>
                                        <span
                                            className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                                            style={{ backgroundColor: ordStyle.bg, color: ordStyle.color }}
                                        >
                                            {ordStyle.label}
                                        </span>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
