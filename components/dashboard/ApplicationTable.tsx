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
                className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 overflow-hidden p-4 space-y-3"
                role="status"
                aria-label="Loading applications"
            >
                {[0, 1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex gap-4 items-center animate-pulse motion-reduce:animate-none">
                        <div className="h-4 w-16 bg-gray-200 rounded" />
                        <div className="h-4 w-40 bg-gray-200 rounded" />
                        <div className="h-4 w-28 bg-gray-100 rounded" />
                        <div className="h-4 flex-1 bg-gray-100 rounded" />
                    </div>
                ))}
            </div>
        );
    }

    if (applications.length === 0) {
        return (
            <motion.div
                className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 overflow-hidden"
                variants={fadeUp}
                initial="hidden"
                animate="visible"
            >
                <div className="p-12 text-center text-gray-600 flex flex-col items-center gap-2">
                    <Inbox size={32} className="text-gray-400" aria-hidden="true" />
                    <p className="font-medium">No applications found</p>
                    <p className="text-sm text-gray-500">Try clearing the filters, or add a new application.</p>
                </div>
            </motion.div>
        );
    }

    return (
        <motion.div
            className={`bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 overflow-hidden transition-opacity ${
                loading ? "opacity-70" : ""
            }`}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            aria-busy={loading}
        >
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-blue-50">
                    <tr>
                        <th className="p-4 text-left text-sm font-semibold text-gray-700">Actions</th>
                        <th className="p-4 text-left text-sm font-semibold text-gray-700">Company</th>
                        <th className="p-4 text-left text-sm font-semibold text-gray-700">Location</th>
                        <th className="p-4 text-left text-sm font-semibold text-gray-700">Job Title</th>
                        <th className="p-4 text-left text-sm font-semibold text-gray-700">Source</th>
                        <th className="p-4 text-left text-sm font-semibold text-gray-700">Status</th>
                        <th className="p-4 text-left text-sm font-semibold text-gray-700">Applied</th>
                        <th className="p-4 text-left text-sm font-semibold text-gray-700">Interview</th>
                        <th className="p-4 text-left text-sm font-semibold text-gray-700">Salary</th>
                        <th className="p-4 text-left text-sm font-semibold text-gray-700">Recruiter</th>
                        <th className="p-4 text-left text-sm font-semibold text-gray-700">Modified</th>
                        <th className="p-4 text-left text-sm font-semibold text-gray-700">Notes</th>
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
