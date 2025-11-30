import React from 'react';
import { Sun, Moon, LayoutGrid } from 'lucide-react';

const Controls = ({ onOpenAll, onCloseAll, openCount, totalCount }) => {
    return (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-white/50 flex items-center gap-6 z-50">
            <div className="flex flex-col">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</span>
                <span className="text-sm font-bold text-gray-800">
                    {openCount} / {totalCount} Open
                </span>
            </div>

            <div className="h-8 w-px bg-gray-200" />

            <button
                onClick={onOpenAll}
                className="flex items-center gap-2 px-4 py-2 bg-amber-100 hover:bg-amber-200 text-amber-700 rounded-xl transition-colors font-medium"
            >
                <Sun size={18} />
                Open All
            </button>

            <button
                onClick={onCloseAll}
                className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors font-medium"
            >
                <Moon size={18} />
                Close All
            </button>
        </div>
    );
};

export default Controls;
