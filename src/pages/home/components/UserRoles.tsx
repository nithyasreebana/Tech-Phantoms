export default function UserRoles() {
    const roles = [
        {
            title: 'Community Members',
            icon: 'ri-user-line',
            gradient: 'from-blue-500 to-cyan-500',
            badge: 'bg-blue-100 text-blue-700',
            actions: [
                'Report symptoms via app/SMS/voice',
                'Subscribe to health alerts',
                'Access educational resources',
                'View community health status',
            ],
        },
        {
            title: 'ASHA Workers',
            icon: 'ri-user-heart-line',
            gradient: 'from-green-500 to-teal-500',
            badge: 'bg-green-100 text-green-700',
            actions: [
                'Report cases and symptoms',
                'Conduct health surveys',
                'Distribute health advisories',
                'Track household follow-ups',
            ],
        },
        {
            title: 'Clinics / PHCs',
            icon: 'ri-hospital-line',
            gradient: 'from-purple-500 to-pink-500',
            badge: 'bg-purple-100 text-purple-700',
            actions: [
                'Register confirmed cases',
                'Order and track lab tests',
                'Update patient records',
                'Generate health reports',
            ],
        },
        {
            title: 'District Health Officers',
            icon: 'ri-shield-user-line',
            gradient: 'from-orange-500 to-red-500',
            badge: 'bg-orange-100 text-orange-700',
            actions: [
                'Coordinate interventions',
                'Deploy medical teams',
                'Allocate resources',
                'Monitor outbreak response',
            ],
        },
        {
            title: 'State Authorities',
            icon: 'ri-government-line',
            gradient: 'from-indigo-500 to-blue-600',
            badge: 'bg-indigo-100 text-indigo-700',
            actions: [
                'Set health policies',
                'Allocate state resources',
                'Review district performance',
                'Generate state reports',
            ],
        },
    ];

    return (
        <section id="user-roles" className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16 space-y-4">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full shadow-sm">
                        <i className="ri-team-line text-teal-600" />
                        <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Stakeholders &amp; Beneficiaries</span>
                    </div>
                    <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
                        Who Benefits from the System
                    </h2>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                        Role-based access ensuring the right information reaches the right people
                    </p>
                </div>

                {/* Roles Grid — 5 cards in a responsive grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
                    {roles.map((role, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all overflow-hidden"
                        >
                            {/* Card header gradient */}
                            <div className={`bg-gradient-to-br ${role.gradient} p-5 flex items-center gap-3`}>
                                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                                    <i className={`${role.icon} text-white text-xl`} />
                                </div>
                                <h3 className="text-white font-bold text-sm leading-tight">{role.title}</h3>
                            </div>

                            {/* Card body */}
                            <div className="p-5">
                                <ul className="space-y-2">
                                    {role.actions.map((action, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                                            <i className="ri-checkbox-circle-line text-teal-500 mt-0.5 flex-shrink-0" />
                                            <span>{action}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Security Banner */}
                <div className="mt-12 bg-gradient-to-br from-teal-50 to-blue-50 rounded-3xl p-8 lg:p-10 border border-teal-100">
                    <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
                        <div className="flex-shrink-0 w-16 h-16 bg-teal-500/10 rounded-2xl flex items-center justify-center">
                            <i className="ri-shield-check-line text-3xl text-teal-600" />
                        </div>
                        <div className="text-center md:text-left flex-1">
                            <h3 className="text-xl font-bold text-gray-900 mb-1">Secure, Role-Based Access Control</h3>
                            <p className="text-gray-500 text-sm">
                                Every user sees only the information relevant to their role, ensuring data privacy while enabling effective collaboration across all levels of the healthcare system.
                            </p>
                        </div>
                        <div className="flex flex-wrap justify-center gap-3 flex-shrink-0">
                            {[
                                { icon: 'ri-lock-line', label: 'End-to-End Encryption' },
                                { icon: 'ri-user-settings-line', label: 'Granular Permissions' },
                                { icon: 'ri-shield-check-line', label: 'HIPAA Compliant' },
                            ].map((badge, i) => (
                                <div key={i} className="flex items-center gap-1.5 px-3 py-2 bg-white rounded-full text-xs font-semibold text-gray-700 shadow-sm border border-gray-100">
                                    <i className={`${badge.icon} text-teal-600`} />
                                    {badge.label}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
