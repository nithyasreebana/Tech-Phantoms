export default function ProblemStatement() {
    const problems = [
        {
            icon: 'ri-drop-line',
            title: 'Water-Borne Disease Burden',
            description: 'Cholera, typhoid, and diarrheal diseases affect millions annually across rural India.',
            color: 'from-blue-500 to-cyan-500',
            accent: 'border-blue-500',
            iconBg: 'bg-blue-50',
            iconColor: 'text-blue-600',
        },
        {
            icon: 'ri-time-line',
            title: 'Delayed Detection',
            description: 'Fragmented, paper-based reporting leads to outbreak identification 3–7 days too late.',
            color: 'from-orange-500 to-red-500',
            accent: 'border-orange-500',
            iconBg: 'bg-orange-50',
            iconColor: 'text-orange-600',
        },
        {
            icon: 'ri-signal-wifi-off-line',
            title: 'Rural & Tribal Challenges',
            description: 'Low connectivity and limited healthcare access leave remote communities unprotected.',
            color: 'from-purple-500 to-pink-500',
            accent: 'border-purple-500',
            iconBg: 'bg-purple-50',
            iconColor: 'text-purple-600',
        },
    ];

    const limitations = [
        'Manual data collection causing critical delays',
        'Isolated reporting with no cross-system integration',
        'Reactive response only after outbreak spreads',
        'Language and literacy barriers for rural users',
    ];

    return (
        <section id="problem" className="py-24 bg-gradient-to-b from-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16 space-y-4">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 border border-red-200 rounded-full">
                        <i className="ri-alert-line text-red-600" />
                        <span className="text-sm font-semibold text-red-700 uppercase tracking-wide">The Challenge</span>
                    </div>
                    <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
                        Public Health Challenges We Address
                    </h2>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                        Understanding the critical gaps in current disease surveillance systems
                    </p>
                </div>

                {/* Problem Cards */}
                <div className="grid md:grid-cols-3 gap-6 mb-12">
                    {problems.map((problem, index) => (
                        <div
                            key={index}
                            className={`bg-white rounded-2xl p-8 shadow-sm border border-gray-100 border-l-4 ${problem.accent} hover:shadow-lg hover:-translate-y-1 transition-all`}
                        >
                            <div className={`w-14 h-14 ${problem.iconBg} rounded-2xl flex items-center justify-center mb-5`}>
                                <i className={`${problem.icon} text-2xl ${problem.iconColor}`} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{problem.title}</h3>
                            <p className="text-gray-500 leading-relaxed text-sm">{problem.description}</p>
                        </div>
                    ))}
                </div>

                {/* Bottom Banner */}
                <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-3xl p-8 lg:p-12 border border-red-100">
                    <div className="grid lg:grid-cols-2 gap-10 items-center">
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-6">
                                Current System Limitations
                            </h3>
                            <ul className="space-y-3">
                                {limitations.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <i className="ri-close-line text-red-600 text-sm" />
                                        </div>
                                        <span className="text-gray-700">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-white rounded-2xl p-8 shadow-md text-center">
                            <div className="text-7xl font-black text-red-600 font-mono leading-none mb-3">3–7</div>
                            <p className="text-gray-800 font-semibold text-lg">Days lost in traditional outbreak detection</p>
                            <div className="mt-5 pt-5 border-t border-gray-100">
                                <p className="text-sm text-gray-500">
                                    Early detection can save thousands of lives and prevent widespread transmission
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
