"use client";

import React, { useState, useRef, useEffect } from 'react';
import { MoreVertical, Eye, Edit, Trash2 } from 'lucide-react';

interface RowActionsProps {
    onView?: () => void;
    onUpdate?: () => void;
    onDelete?: () => void;
}

export const RowActions: React.FC<RowActionsProps> = ({ onView, onUpdate, onDelete }) => {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={menuRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-1.5 hover:bg-gray-50 rounded-lg text-gray-400 hover:text-indigo-600 transition-colors"
                aria-label="More actions"
            >
                <MoreVertical className="w-4 h-4" />
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white/80 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl shadow-indigo-100/50 z-50 py-2 overflow-hidden animate-in fade-in zoom-in duration-200">
                    {onView && (
                        <button
                            onClick={() => { onView(); setIsOpen(false); }}
                            className="w-full flex items-center gap-3 px-4 py-2 text-xs font-bold text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                        >
                            <Eye className="w-4 h-4" />
                            View Details
                        </button>
                    )}
                    {onUpdate && (
                        <button
                            onClick={() => { onUpdate(); setIsOpen(false); }}
                            className="w-full flex items-center gap-3 px-4 py-2 text-xs font-bold text-gray-600 hover:bg-amber-50 hover:text-amber-600 transition-colors"
                        >
                            <Edit className="w-4 h-4" />
                            Edit Record
                        </button>
                    )}
                    {onDelete && (
                        <button
                            onClick={() => { onDelete(); setIsOpen(false); }}
                            className="w-full flex items-center gap-3 px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50 transition-colors"
                        >
                            <Trash2 className="w-4 h-4" />
                            Delete
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};
