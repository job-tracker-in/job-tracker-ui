"use client";

import { JobApplication } from "@/types/application";
import { statusMeta } from "@/lib/status";
import { useState, useRef } from "react";
import {
    Building2,
    Calendar,
    MapPin,
    MoreVertical,
    Edit,
    History,
    Clock,
    DollarSign,
    User,
} from "lucide-react";

interface KanbanCardProps {
    application: JobApplication;
    onUpdate: (id: string, field: 'status' | 'notes', value: string) => Promise<boolean>;
    onQuickEdit: () => void;
    onViewHistory: (applicationId: string) => void;
}

export default function KanbanCard({
                                       application,
                                       onUpdate,
                                       onQuickEdit,
                                       onViewHistory,
                                   }: KanbanCardProps) {
    const [showMenu, setShowMenu] = useState(false);
    const [menuPos, setMenuPos] = useState({ top: 0, right: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const menuBtnRef = useRef<HTMLButtonElement>(null);

    const formatDate = (date: Date | string) => {
        const d = new Date(date);
        return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    const daysSince = (date: string) => {
        return Math.floor((Date.now() - new Date(date).getTime()) / 86400000);
    };

    const daysUntil = (date: string) => {
        return Math.ceil((new Date(date).getTime() - Date.now()) / 86400000);
    };

    const showFollowUp =
        ['APPLIED', 'INTERVIEW'].includes(application.status) &&
        daysSince(application.lastModifiedDate) >= 7;

    const interviewSoon =
        application.interviewDate &&
        daysUntil(application.interviewDate) >= 0 &&
        daysUntil(application.interviewDate) <= 3;

    const handleDragStart = (e: React.DragEvent) => {
        setIsDragging(true);
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('application', JSON.stringify(application));
    };

    const handleDragEnd = () => {
        setIsDragging(false);
    };

    return (
        <div
            draggable
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            className={`bg-white dark:bg-slate-900 rounded-lg p-3 border border-gray-200 dark:border-slate-700 border-l-4 ${statusMeta(application.status).cardAccent} hover:shadow-lg hover:-translate-y-0.5 dark:hover:shadow-black/40 transition-all cursor-grab active:cursor-grabbing ${
                isDragging ? 'opacity-50 rotate-2 scale-95' : ''
            }`}
        >
            {/* Follow-up / Interview soon badges */}
            {(showFollowUp || interviewSoon) && (
                <div className="flex gap-1.5 mb-2 flex-wrap">
                    {showFollowUp && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-orange-100 text-orange-700 dark:bg-orange-400/15 dark:text-orange-300 font-medium">
                            Follow up?
                        </span>
                    )}
                    {interviewSoon && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-400/15 dark:text-blue-300 font-medium">
                            Interview in {daysUntil(application.interviewDate!)}d
                        </span>
                    )}
                </div>
            )}

            {/* Header */}
            <div className="flex items-start justify-between mb-2">
                <h4 className="font-semibold text-sm text-gray-900 dark:text-slate-100 line-clamp-2 flex-1">
                    {application.jobTitle}
                </h4>
                <div className="relative">
                    <button
                        ref={menuBtnRef}
                        onClick={() => {
                            const rect = menuBtnRef.current?.getBoundingClientRect()
                            if (rect) setMenuPos({ top: rect.bottom + 4, right: window.innerWidth - rect.right })
                            setShowMenu(!showMenu)
                        }}
                        className="p-1 hover:bg-gray-100 dark:hover:bg-slate-800 rounded transition-colors"
                    >
                        <MoreVertical className="w-4 h-4 text-gray-400 dark:text-slate-500" />
                    </button>

                    {showMenu && (
                        <>
                            <div
                                className="fixed inset-0 z-40"
                                onClick={() => setShowMenu(false)}
                            />
                            <div style={{ top: menuPos.top, right: menuPos.right }}
                                 className="fixed w-40 bg-white dark:bg-slate-900 rounded-lg shadow-xl border border-gray-200 dark:border-slate-700 py-1 z-50">
                                <button
                                    onClick={() => {
                                        onQuickEdit();
                                        setShowMenu(false);
                                    }}
                                    className="w-full px-3 py-2 text-left text-sm text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800/60 flex items-center gap-2"
                                >
                                    <Edit className="w-4 h-4 text-gray-500 dark:text-slate-400" />
                                    Edit
                                </button>
                                <button
                                    onClick={() => {
                                        onViewHistory(application.id);
                                        setShowMenu(false);
                                    }}
                                    className="w-full px-3 py-2 text-left text-sm text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800/60 flex items-center gap-2"
                                >
                                    <History className="w-4 h-4 text-gray-500 dark:text-slate-400" />
                                    History
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Company */}
            <div className="flex items-center gap-2 mb-2">
                <Building2 className="w-3.5 h-3.5 text-gray-400 dark:text-slate-500" />
                <span className="text-xs text-gray-600 dark:text-slate-400 font-medium">
                    {application.company}
                </span>
            </div>

            {/* Location */}
            {application.location && (
                <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-3.5 h-3.5 text-gray-400 dark:text-slate-500" />
                    <span className="text-xs text-gray-500 dark:text-slate-400">
                        {application.location}
                    </span>
                </div>
            )}

            {/* Source */}
            {application.source && (
                <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs text-gray-500 dark:text-slate-400 bg-gray-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                        {application.source}
                    </span>
                </div>
            )}

            {/* Salary */}
            {application.salary && (
                <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="w-3.5 h-3.5 text-green-500" />
                    <span className="text-xs text-green-700 font-medium">{application.salary}</span>
                </div>
            )}

            {/* Recruiter */}
            {application.recruiterName && (
                <div className="flex items-center gap-2 mb-2">
                    <User className="w-3.5 h-3.5 text-gray-400 dark:text-slate-500" />
                    <span className="text-xs text-gray-500 dark:text-slate-400">{application.recruiterName}</span>
                </div>
            )}

            {/* Date row */}
            <div className="flex items-center gap-3 mt-3 pt-2 border-t border-gray-100 dark:border-slate-800 flex-wrap">
                <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-gray-400 dark:text-slate-500" />
                    <span className="text-xs text-gray-500 dark:text-slate-400">{formatDate(application.appliedDate)}</span>
                </div>
                {application.interviewDate && (
                    <div className="flex items-center gap-1.5">
                        <Clock className={`w-3.5 h-3.5 ${interviewSoon ? 'text-blue-500' : 'text-gray-400 dark:text-slate-500'}`} />
                        <span className={`text-xs ${interviewSoon ? 'text-blue-600 font-semibold' : 'text-gray-500 dark:text-slate-400'}`}>
                            {formatDate(application.interviewDate)}
                        </span>
                    </div>
                )}
            </div>

            {/* Notes Preview */}
            {application.notes && (
                <div className="mt-2 pt-2 border-t border-gray-100 dark:border-slate-800">
                    <p className="text-xs text-gray-500 dark:text-slate-400 line-clamp-2">
                        {application.notes}
                    </p>
                </div>
            )}
        </div>
    );
}