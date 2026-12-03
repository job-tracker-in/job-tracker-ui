"use client";

import { formatStatus } from "@/types/application";
import { statusMeta } from "@/lib/status";

interface StatusBadgeProps {
    status: string;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
    return (
        <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${statusMeta(status).badge}`}
        >
      {formatStatus(status)}
    </span>
    );
}