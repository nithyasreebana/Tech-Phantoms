import { useState } from 'react';

export default function SystemWorkflow() {
    const [selectedStep, setSelectedStep] = useState<number | null>(null);

    const steps = [
        {
            number: 1,
            title: 'Community & ASHA Reporting',
            icon: 'ri-user-heart-line',
            gradient: 'from-blue-500 to-cyan-500',
            shadow: 'shadow-blue-500/30',
            description: 'Community members and ASHA workers report symptoms through mobile app, SMS, or voice calls',
            details: [
                'Multi-lingual symptom reporting interface',
                'Voice-based reporting for low-literacy users',
                'GPS-tagged location data',
                'Photo upload for visible symptoms',
            ],
        },
        {
            number: 2,
            title: 'Environmental & Water Monitoring',
            icon: 'ri-drop-line',
            gradient: 'from-teal-500 to-green-500',
            shadow: 'shadow-teal-500/30',
            description: 'Real-time water quality sensors and environmental data collection from field sources',
            details: [
                'pH, turbidity, and bacterial contamination sensors',
                'Weather and seasonal pattern tracking',
                'Water source mapping and monitoring',
                'Automated data transmission to central system',
            ],
        },
        {
            number: 3,
            title: 'AI/ML Outbreak Prediction',
            icon: 'ri-brain-line',
            gradient: 'from-purple-500 to-pink-500',
            shadow: 'shadow-purple-500/30',
            description: 'Advanced machine learning models analyze patterns to predict potential outbreaks',
            details: [
                'Time-series forecasting algorithms',
                'Anomaly detection in symptom clusters',
                'Risk classification (Low/Medium/High)',
                'Explainable AI for transparency',
            ],
        },
        {
            number: 4,
            title: 'Early Alerts & Warnings',
            icon: 'ri-notification-3-line',
            gradient: 'from-orange-500 to-red-500',
            shadow: 'shadow-orange-500/30',
            description: 'Instant multi-channel alerts sent to authorities, health workers, and affected communities',
            details: [
                'SMS and WhatsApp notifications',
                'IVR calls in local languages',
                'Push notifications to mobile app',
                'Dashboard alerts for officials',
            ],
        },
        {
            number: 5,
            title: 'Authority Response & Intervention',
            icon: 'ri-shield-check-line',
            gradient: 'from-indigo-500 to-blue-600',
            shadow: 'shadow-indigo-500/30',
            description: 'Health authorities coordinate rapid response and preventive interventions',
            details: [
                'Medical team deployment',
                'Water source remediation',
                'Community health camps',
                'Supply and resource allocation',
            ],
        },
    ];

    return (
        <section id="workflow" className="py-24 bg-gradient-to-b from-white to-gray-50">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16 space-y-4">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 border border-gray-200 rounded-full">
                        <i className="ri-flow-chart text-purple-600" />
                        <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">System Architecture</span>
                    </div>
                    <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
                        How the System Works
                    </h2>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                        A comprehensive 5-step process from data collection to intervention
                    </p>
                </div>

                {/* Desktop Flow */}
                <div className="hidden lg:block">
                    <div className="relative">
                        {/* Connection Line — aligned to center of step cards */}
                        <div className="absolute top-[3.5rem] left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-blue-200 via-purple-200 to-indigo-200 z-0" />

                        <div className="grid grid-cols-5 gap-4 relative z-10">
                            {steps.map((step, index) => (
                                <div key={index} className="relative flex flex-col items-center">
                                    <button
                                        onClick={() => setSelectedStep(selectedStep === index ? null : index)}
                                        className="w-full group cursor-pointer"
                                    >
                                        <div
                                            className={`bg-gradient-to-br ${step.gradient} rounded-2xl p-5 text-white shadow-lg ${step.shadow} hover:shadow-xl transition-all hover:-translate-y-2 ${selectedStep === index ? 'ring-4 ring-white/50 scale-105' : ''}`}
                                        >
                                            {/* Step number circle */}
                                            <div className="w-9 h-9 bg-white/25 rounded-full flex items-center justify-center mx-auto mb-3">
                                                <span className="text-sm font-black">{step.number}</span>
                                            </div>
                                            {/* Icon */}
                                            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                                                <i className={`${step.icon} text-2xl`} />
                                            </div>
                                            <h3 className="text-sm font-bold text-center leading-tight mb-2">{step.title}</h3>
                                            <p className="text-xs text-white/80 text-center leading-relaxed">{step.description}</p>
                                        </div>
                                    </button>

                                    {/* Arrow connector */}
                                    {index < steps.length - 1 && (
                                        <div className="absolute top-[3.25rem] -right-2 w-5 h-5 bg-white border-2 border-gray-200 rounded-full z-20 flex items-center justify-center">
                                            <i className="ri-arrow-right-s-line text-gray-400 text-xs" />
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Details Panel */}
                    {selectedStep !== null && (
                        <div className="mt-8 bg-white rounded-3xl p-8 shadow-xl border border-gray-100 animate-fadeIn">
                            <div className="flex items-start gap-6">
                                <div className={`w-14 h-14 bg-gradient-to-br ${steps[selectedStep].gradient} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg`}>
                                    <i className={`${steps[selectedStep].icon} text-2xl text-white`} />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                                        Step {steps[selectedStep].number}: {steps[selectedStep].title}
                                    </h3>
                                    <p className="text-gray-500 mb-5 text-sm">{steps[selectedStep].description}</p>
                                    <div className="grid md:grid-cols-2 gap-3">
                                        {steps[selectedStep].details.map((detail, idx) => (
                                            <div key={idx} className="flex items-start gap-2">
                                                <i className="ri-check-line text-green-500 text-lg mt-0.5 flex-shrink-0" />
                                                <span className="text-sm text-gray-700">{detail}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <button
                                    onClick={() => setSelectedStep(null)}
                                    className="text-gray-300 hover:text-gray-500 transition-colors flex-shrink-0"
                                >
                                    <i className="ri-close-line text-2xl" />
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Mobile Flow */}
                <div className="lg:hidden space-y-4">
                    {steps.map((step, index) => (
                        <div key={index}>
                            <button
                                onClick={() => setSelectedStep(selectedStep === index ? null : index)}
                                className="w-full text-left"
                            >
                                <div className={`bg-gradient-to-br ${step.gradient} rounded-2xl p-5 text-white shadow-md ${selectedStep === index ? 'ring-4 ring-white/40' : ''}`}>
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-white/25 rounded-full flex items-center justify-center flex-shrink-0">
                                            <span className="text-base font-black">{step.number}</span>
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-bold text-sm">{step.title}</h3>
                                            <p className="text-white/75 text-xs mt-0.5">{step.description}</p>
                                        </div>
                                        <i className={`${step.icon} text-2xl opacity-70`} />
                                    </div>
                                </div>
                            </button>

                            {selectedStep === index && (
                                <div className="mt-3 bg-white rounded-2xl p-5 shadow-md border border-gray-100">
                                    <div className="space-y-2.5">
                                        {step.details.map((detail, idx) => (
                                            <div key={idx} className="flex items-start gap-2">
                                                <i className="ri-check-line text-green-500 text-base mt-0.5 flex-shrink-0" />
                                                <span className="text-sm text-gray-700">{detail}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {index < steps.length - 1 && (
                                <div className="flex justify-center py-2">
                                    <i className="ri-arrow-down-line text-xl text-gray-300" />
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
