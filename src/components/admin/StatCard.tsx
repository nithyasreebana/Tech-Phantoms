// Reusable Stat Card Component for Admin Dashboard
import React from 'react';

interface StatCardProps {
    label: string;
    value: string | number;
    trend?: string;
    icon: string;
    color: string;
    onClick?: () => void;
    loading?: boolean;
}

export default function StatCard({ label, value, trend, icon, color, onClick, loading }: StatCardProps) {
    const isPositiveTrend = trend?.startsWith('+');
    const isNegativeTrend = trend?.startsWith('-');

    return (
        <div
            className={`bg-white p-5 rounded-lg shadow-sm border border-gray-200 hover:shadow-md hover:border-gray-300 transition-all group ${onClick ? 'cursor-pointer' : ''
                }`}
            onClick={onClick}
        >
            <div className="flex items-center justify-between mb-3">
                <div className={`${color} p-2 rounded-lg text-white shadow-sm`}>
                    <i className={`${icon} text-lg`}></i>
                </div>
                {trend && (
                    <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${isPositiveTrend
                            ? 'bg-green-50 text-green-700 border-green-200'
                            : isNegativeTrend
                                ? 'bg-red-50 text-red-700 border-red-200'
                                : 'bg-gray-50 text-gray-600 border-gray-200'
                            }`}
                    >
                        {trend}
                    </span>
                )}
            </div>
            {loading ? (
                <div className="space-y-2">
                    <div className="h-6 bg-gray-100 rounded animate-pulse"></div>
                    <div className="h-3 bg-gray-100 rounded w-2/3 animate-pulse"></div>
                </div>
            ) : (
                <>
                    <h4 className="text-2xl font-bold text-gray-900">{value}</h4>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mt-1">{label}</p>
                </>
            )}
        </div>
    );
}
