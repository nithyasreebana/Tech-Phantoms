// Global toast display component — render once near root (inside layouts)
import React from 'react';
import type { Toast } from '../../utils/useToast';

interface Props {
    toasts: Toast[];
    dismiss: (id: number) => void;
}

const ICONS: Record<string, string> = {
    success: 'ri-checkbox-circle-fill',
    error: 'ri-close-circle-fill',
    warning: 'ri-alert-fill',
    info: 'ri-information-fill',
};

const COLORS: Record<string, string> = {
    success: 'bg-green-50 border-green-400 text-green-800',
    error: 'bg-red-50 border-red-400 text-red-800',
    warning: 'bg-amber-50 border-amber-400 text-amber-800',
    info: 'bg-blue-50 border-blue-400 text-blue-800',
};

const ICON_COLORS: Record<string, string> = {
    success: 'text-green-500',
    error: 'text-red-500',
    warning: 'text-amber-500',
    info: 'text-blue-500',
};

export default function ToastContainer({ toasts, dismiss }: Props) {
    if (!toasts.length) return null;
    return (
        <div className="fixed top-16 right-4 z-[9999] flex flex-col gap-2 pointer-events-none">
            {toasts.map(t => (
                <div
                    key={t.id}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg border shadow-lg text-sm font-medium max-w-sm animate-fadeIn pointer-events-auto ${COLORS[t.type]}`}
                >
                    <i className={`${ICONS[t.type]} text-base ${ICON_COLORS[t.type]}`} />
                    <span className="flex-1">{t.message}</span>
                    <button onClick={() => dismiss(t.id)} className="ml-2 opacity-50 hover:opacity-100 transition-opacity">
                        <i className="ri-close-line" />
                    </button>
                </div>
            ))}
        </div>
    );
}
