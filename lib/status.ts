import { CheckCircle2, Clock3, LogOut, MessagesSquare, XCircle, type LucideIcon } from "lucide-react";

export type StatusId = "APPLIED" | "INTERVIEW" | "OFFER" | "REJECTED" | "WITHDRAWN";

interface StatusMeta {
    id: StatusId;
    label: string;
    icon: LucideIcon;
    /** Small round dot / accent bar */
    dot: string;
    /** Pill: background + text, light and dark */
    badge: string;
    /** Left edge of a Kanban card */
    cardAccent: string;
    /** Icon tile in the summary row */
    tile: string;
}

/** One colour per status, shared by badges, Kanban columns, cards and the summary row. */
export const STATUS_META: Record<StatusId, StatusMeta> = {
    APPLIED: {
        id: "APPLIED",
        label: "Applied",
        icon: Clock3,
        dot: "bg-amber-400",
        badge: "bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300",
        cardAccent: "border-l-amber-400 dark:border-l-amber-400",
        tile: "bg-amber-100 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300",
    },
    INTERVIEW: {
        id: "INTERVIEW",
        label: "Interview",
        icon: MessagesSquare,
        dot: "bg-blue-500",
        badge: "bg-blue-100 text-blue-700 dark:bg-blue-400/15 dark:text-blue-300",
        cardAccent: "border-l-blue-500 dark:border-l-blue-500",
        tile: "bg-blue-100 text-blue-700 dark:bg-blue-400/15 dark:text-blue-300",
    },
    OFFER: {
        id: "OFFER",
        label: "Offer",
        icon: CheckCircle2,
        dot: "bg-emerald-500",
        badge: "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300",
        cardAccent: "border-l-emerald-500 dark:border-l-emerald-500",
        tile: "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300",
    },
    REJECTED: {
        id: "REJECTED",
        label: "Rejected",
        icon: XCircle,
        dot: "bg-rose-500",
        badge: "bg-rose-100 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300",
        cardAccent: "border-l-rose-500 dark:border-l-rose-500",
        tile: "bg-rose-100 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300",
    },
    WITHDRAWN: {
        id: "WITHDRAWN",
        label: "Withdrawn",
        icon: LogOut,
        dot: "bg-slate-400",
        badge: "bg-slate-100 text-slate-700 dark:bg-slate-400/15 dark:text-slate-300",
        cardAccent: "border-l-slate-400 dark:border-l-slate-400",
        tile: "bg-slate-100 text-slate-600 dark:bg-slate-400/15 dark:text-slate-300",
    },
};

export const STATUS_ORDER: StatusId[] = ["APPLIED", "INTERVIEW", "OFFER", "REJECTED", "WITHDRAWN"];

export function statusMeta(status: string): StatusMeta {
    return STATUS_META[status as StatusId] ?? STATUS_META.APPLIED;
}
