"use client";

import { JobApplication } from "@/types/application";
import KanbanCard from "./KanbanCard";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { listItem } from "@/lib/motion";
import { STATUS_META, type StatusId } from "@/lib/status";
import { Inbox } from "lucide-react";

interface KanbanColumnProps {
    status: StatusId;
    title: string;
    applications: JobApplication[];
    onUpdate: (id: string, field: 'status' | 'notes', value: string) => Promise<boolean>;
    onQuickEdit: (application: JobApplication) => void;
    onViewHistory: (applicationId: string) => void;
}

export default function KanbanColumn({
                                         status,
                                         title,
                                         applications = [],
                                         onUpdate,
                                         onQuickEdit,
                                         onViewHistory,
                                     }: KanbanColumnProps) {
    const [isDragOver, setIsDragOver] = useState(false);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        setIsDragOver(true);
    };

    const handleDragLeave = () => {
        setIsDragOver(false);
    };

    const handleDrop = async (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);

        try {
            const applicationData = e.dataTransfer.getData('application');
            if (!applicationData) return;

            const application = JSON.parse(applicationData) as JobApplication;

            // Get the status ID from the column title
            const statusMap: { [key: string]: string } = {
                'Applied': 'APPLIED',
                'Interview': 'INTERVIEW',
                'Offer': 'OFFER',
                'Rejected': 'REJECTED',
                'Withdrawn': 'WITHDRAWN'
            };

            const newStatus = statusMap[title];

            // Only update if status is different
            if (application.status !== newStatus) {
                await onUpdate(application.id, 'status', newStatus);
            }
        } catch (error) {
            console.error('Error handling drop:', error);
        }
    };

    return (
        <div
            className={`bg-gray-50 dark:bg-slate-800/50 rounded-xl p-3 border-2 transition-all ${
                isDragOver
                    ? 'border-blue-400 bg-blue-50 dark:bg-blue-500/10 shadow-lg scale-[1.02]'
                    : 'border-gray-200 dark:border-slate-700'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            {/* Column Header */}
            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-200 dark:border-slate-700">
                <span className={`h-2 w-2 rounded-full ${STATUS_META[status].dot}`} aria-hidden="true" />
                <h3 className="font-semibold text-sm text-gray-900 dark:text-slate-100 flex-1">{title}</h3>
                <motion.span
                    key={applications.length}
                    initial={{ scale: 0.8, opacity: 0.4 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full tabular-nums ${STATUS_META[status].badge}`}
                    aria-label={`${applications.length} applications`}
                >
                    {applications.length}
                </motion.span>
            </div>

            {/* Cards in Column */}
            <div className="space-y-2 max-h-[calc(100vh-400px)] overflow-y-auto">
                {/* initial={false}: no entrance on first render; cards animate when they move between columns */}
                <AnimatePresence initial={false} mode="popLayout">
                    {applications.map((app) => (
                        <motion.div
                            key={app.id}
                            layout="position"
                            variants={listItem}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                        >
                            <KanbanCard
                                application={app}
                                onUpdate={onUpdate}
                                onQuickEdit={() => onQuickEdit(app)}
                                onViewHistory={onViewHistory}
                            />
                        </motion.div>
                    ))}
                </AnimatePresence>

                {/* Empty State */}
                {applications.length === 0 && (
                    <div className={`flex flex-col items-center gap-1.5 text-center py-8 rounded-lg border-2 border-dashed transition-colors ${
                        isDragOver
                            ? "border-blue-400 text-blue-500"
                            : "border-gray-200 dark:border-slate-700 text-gray-400 dark:text-slate-500"
                    }`}>
                        <Inbox size={18} aria-hidden="true" />
                        <p className="text-xs">{isDragOver ? "Drop here" : "No applications"}</p>
                    </div>
                )}
            </div>
        </div>
    );

}