"use client";

import { JobApplication } from "@/types/application";
import ApplicationRow from "./ApplicationRow";
import Pagination from "./Pagination";
import { motion } from "framer-motion";
import { Inbox } from "lucide-react";
import { fadeUp } from "@/lib/motion";

interface ApplicationTableProps {
    applications: JobApplication[];
    loading: boolean;
    totalPages: number;
    totalElements: number;
    currentPage: number;
    onUpdate: (id: string, field: 'status' | 'notes', value: string) => Promise<boolean>;
    onQuickEdit: (application: JobApplication) => void;
    onPageChange: (page: number) => void;
    onViewHistory: (applicationId: string) => void;
}

export default function ApplicationTable({
                                             applications,
                                             loading,
                                             totalPages,
                                             totalElements,
                                             currentPage,
                                             onUpdate,
                                             onQuickEdit,
                                             onPageChange,
                                             onViewHistory,
                                         }: ApplicationTableProps) {
    // Skeleton only on the first load; later refreshes keep the rows visible and dim them slightly
    if (loading && applications.length === 0) {
        return (
            <div
                className="bg-white/95 dark:bg-slate-900/80 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 dark:border-slate-700/60 overflow-hidden p-4 space-y-3"
                role="status"
                aria-label="Loading applications"
            >
                {[0, 1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex gap-4 items-center animate-pulse motion-reduce:animate-none">
                        <div className="h-4 w-16 bg-gray-200 dark:bg-slate-700 rounded" />
                        <div className="h-4 w-40 bg-gray-200 dark:bg-slate-700 rounded" />
                        <div className="h-4 w-28 bg-gray-100 dark:bg-slate-800 rounded" />
                        <div className="h-4 flex-1 bg-gray-100 dark:bg-slate-800 rounded" />
                    </div>
                ))}
            </div>
        );
    }

    if (applications.length === 0) {
        return (
            <motion.div
                className="bg-white/95 dark:bg-slate-900/80 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 dark:border-slate-700/60 overflow-hidden"
                variants={fadeUp}
                initial="hidden"
                animate="visible"
            >
                <div className="p-12 text-center text-gray-600 dark:text-slate-400 flex flex-col items-center gap-2">
                    <Inbox size={32} className="text-gray-400 dark:text-slate-500" aria-hidden="true" />
                    <p className="font-medium">No applications found</p>
                    <p className="text-sm text-gray-500 dark:text-slate-400">Try clearing the filters, or add a new application.</p>
                </div>
            </motion.div>
        );
    }

    return (
        <motion.div
            className={`bg-white/95 dark:bg-slate-900/80 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 dark:border-slate-700/60 overflow-hidden transition-opacity ${
                loading ? "opacity-70" : ""
            }`}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            aria-busy={loading}
        >
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-blue-50 dark:bg-blue-500/10">
                    <tr>
                        <th className="p-4 text-left text-sm font-semibold text-gray-700 dark:text-slate-300">Actions</th>
                        <th className="p-4 text-left text-sm font-semibold text-gray-700 dark:text-slate-300">Company</th>
                        <th className="p-4 text-left text-sm font-semibold text-gray-700 dark:text-slate-300">Location</th>
                        <th className="p-4 text-left text-sm font-semibold text-gray-700 dark:text-slate-300">Job Title</th>
                        <th className="p-4 text-left text-sm font-semibold text-gray-700 dark:text-slate-300">Source</th>
                        <th className="p-4 text-left text-sm font-semibold text-gray-700 dark:text-slate-300">Status</th>
                        <th className="p-4 text-left text-sm font-semibold text-gray-700 dark:text-slate-300">Applied</th>
                        <th className="p-4 text-left text-sm font-semibold text-gray-700 dark:text-slate-300">Interview</th>
                        <th className="p-4 text-left text-sm font-semibold text-gray-700 dark:text-slate-300">Salary</th>
                        <th className="p-4 text-left text-sm font-semibold text-gray-700 dark:text-slate-300">Recruiter</th>
                        <th className="p-4 text-left text-sm font-semibold text-gray-700 dark:text-slate-300">Modified</th>
                        <th className="p-4 text-left text-sm font-semibold text-gray-700 dark:text-slate-300">Notes</th>
                    </tr>
                    </thead>
                    <tbody>
                    {applications.map((app) => (
                        <ApplicationRow
                            key={app.id}
                            application={app}
                            onUpdate={onUpdate}
                            onQuickEdit={() => onQuickEdit(app)}
                            onViewHistory={onViewHistory}
                        />
                    ))}
                    </tbody>
                </table>
            </div>
            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalElements={totalElements}
                onPageChange={onPageChange}
            />
        </motion.div>
    );
}
