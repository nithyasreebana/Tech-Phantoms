export default function SystemComparison() {
    const comparisons = [
        {
            before: { icon: 'ri-alarm-warning-line', title: 'Reactive', description: 'Response only after outbreak occurs' },
            after: { icon: 'ri-brain-line', title: 'Predictive', description: '7–10 day advance warning' },
        },
        {
            before: { icon: 'ri-file-paper-line', title: 'Manual', description: 'Paper-based data collection' },
            after: { icon: 'ri-robot-line', title: 'AI-Driven', description: 'Automated pattern detection' },
        },
        {
            before: { icon: 'ri-folder-forbid-line', title: 'Isolated', description: 'Fragmented reporting systems' },
            after: { icon: 'ri-links-line', title: 'Integrated', description: 'Unified surveillance platform' },
        },
        {
            before: { icon: 'ri-timer-line', title: 'Delayed Alerts', description: 'Slow manual notifications' },
            after: { icon: 'ri-notification-3-line', title: 'Early Warnings', description: 'Instant multi-channel alerts' },
        },
    ];

    return (
        <section id="comparison" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16 space-y-4">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-50 to-green-50 border border-gray-200 rounded-full">
                        <i className="ri-arrow-left-right-line text-teal-600" />
                        <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">System Transformation</span>
                    </div>
                    <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
                        Current System vs Our Solution
                    </h2>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                        Moving from reactive healthcare to predictive disease surveillance
                    </p>
                </div>

                {/* Column Headers */}
                <div className="grid grid-cols-3 gap-4 mb-4 max-w-3xl mx-auto px-2">
                    <div className="text-center">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-50 border border-red-200 rounded-full text-xs font-bold text-red-700 uppercase tracking-wider">
                            <i className="ri-close-circle-line" /> Before
                        </span>
                    </div>
                    <div /> {/* Arrow column */}
                    <div className="text-center">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-50 border border-green-200 rounded-full text-xs font-bold text-green-700 uppercase tracking-wider">
                            <i className="ri-check-double-line" /> After
                        </span>
                    </div>
                </div>

                {/* Comparison Rows */}
                <div className="space-y-4 max-w-3xl mx-auto">
                    {comparisons.map((row, i) => (
                        <div
                            key={i}
                            className="grid grid-cols-3 gap-4 items-center bg-gray-50 rounded-2xl p-4 border border-gray-100 hover:shadow-md transition-shadow"
                        >
                            {/* Before */}
                            <div className="flex items-center gap-3 bg-red-50 border border-red-100 rounded-xl p-4">
                                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                                    <i className={`${row.before.icon} text-red-500 text-xl`} />
                                </div>
                                <div>
                                    <p className="font-bold text-red-700 text-sm">{row.before.title}</p>
                                    <p className="text-red-500/80 text-xs mt-0.5">{row.before.description}</p>
                                </div>
                            </div>

                            {/* Arrow */}
                            <div className="flex items-center justify-center">
                                <div className="w-10 h-10 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full flex items-center justify-center shadow-md">
                                    <i className="ri-arrow-right-line text-white text-lg" />
                                </div>
                            </div>

                            {/* After */}
                            <div className="flex items-center gap-3 bg-green-50 border border-green-100 rounded-xl p-4">
                                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                                    <i className={`${row.after.icon} text-green-600 text-xl`} />
                                </div>
                                <div>
                                    <p className="font-bold text-green-700 text-sm">{row.after.title}</p>
                                    <p className="text-green-600/80 text-xs mt-0.5">{row.after.description}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom badge */}
                <div className="mt-10 text-center">
                    <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-50 to-teal-50 border border-green-200 rounded-full">
                        <i className="ri-check-double-line text-green-600 text-lg" />
                        <span className="text-sm font-semibold text-green-700">
                            Transforming healthcare delivery through technology and integration
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}
