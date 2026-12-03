"use client";

import { JobApplication } from "@/types/application";
import KanbanColumn from "@/components/dashboard/KanbanColumn";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import { STATUS_META, STATUS_ORDER } from "@/lib/status";

interface ApplicationKanbanProps {
    applications: JobApplication[];
    loading: boolean;
    onUpdate: (id: string, field: 'status' | 'notes', value: string) => Promise<boolean>;
    onQuickEdit: (application: JobApplication) => void;
    onViewHistory: (applicationId: string) => void;
}

export default function ApplicationKanban({
                                              applications = [],
                                              loading,
                                              onUpdate,
                                              onQuickEdit,
                                              onViewHistory,
                                          }: ApplicationKanbanProps) {
    const statusColumns = STATUS_ORDER.map((id) => ({ id, title: STATUS_META[id].label }));

    const getApplicationsByStatus = (status: string) => {
        if (!applications || !Array.isArray(applications)) {
            return [];
        }
        return applications.filter(app => app.status === status);
    };

    // Full skeleton only on the first load. Later refreshes (after a drag, edit or new application)
    // keep the board on screen so cards can animate between columns instead of the board flashing.
    if (loading && applications.length === 0) {
        return (
            <div
                className="bg-white/95 dark:bg-slate-900/80 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 dark:border-slate-700/60 p-4"
                role="status"
                aria-label="Loading applications"
            >
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3">
                    {statusColumns.map((column) => (
                        <div key={column.id} className="bg-gray-50 dark:bg-slate-800/50 rounded-xl p-3 border-2 border-gray-200 dark:border-slate-700">
                            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-200 dark:border-slate-700">
                                <span className={`h-2 w-2 rounded-full ${STATUS_META[column.id].dot}`} aria-hidden="true" />
                                <h3 className="font-semibold text-sm text-gray-900 dark:text-slate-100">{column.title}</h3>
                            </div>
                            <div className="space-y-2">
                                {[0, 1].map((i) => (
                                    <div key={i} className="bg-white dark:bg-slate-900 rounded-lg p-3 border border-gray-200 dark:border-slate-700 animate-pulse motion-reduce:animate-none">
                                        <div className="h-3 w-3/4 bg-gray-200 dark:bg-slate-700 rounded mb-2" />
                                        <div className="h-3 w-1/2 bg-gray-100 dark:bg-slate-800 rounded" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <motion.div
            className={`bg-white/95 dark:bg-slate-900/80 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 dark:border-slate-700/60 p-4 transition-opacity ${
                loading ? "opacity-70" : ""
            }`}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            aria-busy={loading}
        >
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3">
                {statusColumns.map((column) => {
                    const apps = getApplicationsByStatus(column.id);
                    return (
                        <KanbanColumn
                            key={column.id}
                            status={column.id}
                            title={column.title}
                            applications={apps}
                            onUpdate={onUpdate}
                            onQuickEdit={onQuickEdit}
                            onViewHistory={onViewHistory}
                        />
                    );
                })}
            </div>
        </motion.div>
    );
}