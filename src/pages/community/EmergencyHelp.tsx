import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CommunityLayout from '../../components/layout/CommunityLayout';

export default function EmergencyHelp() {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');

    const emergencyContacts = [
        {
            category: 'Ambulance',
            name: 'State Ambulance Service',
            number: '108',
            description: '24/7 Emergency Medical Service',
            icon: 'ri-ambulance-line',
            color: 'text-red-500',
            bg: 'bg-red-50'
        },
        {
            category: 'Police',
            name: 'Local Police Station',
            number: '100',
            description: 'Emergency Police Assistance',
            icon: 'ri-police-car-line',
            color: 'text-blue-500',
            bg: 'bg-blue-50'
        },
        {
            category: 'Fire',
            name: 'Fire Brigade',
            number: '101',
            description: 'Fire Emergency Service',
            icon: 'ri-fire-line',
            color: 'text-orange-500',
            bg: 'bg-orange-50'
        },
        {
            category: 'Helpline',
            name: 'Health Helpline',
            number: '104',
            description: 'Medical Advice & Information',
            icon: 'ri-customer-service-2-line',
            color: 'text-teal-500',
            bg: 'bg-teal-50'
        }
    ];

    const hospitals = [
        {
            name: 'Majuli Civil Hospital',
            type: 'Government Hospital',
            address: 'Garammur, Majuli, Assam 785104',
            distance: '1.2 km',
            phone: '+91 3775 273 345',
            open: '24 Hours',
            facilities: ['Emergency', 'ICU', 'Pharmacy'],
            status: 'Open Now'
        },
        {
            name: 'Kamalabari Community Health Centre',
            type: 'Community Health Centre',
            address: 'Kamalabari Chariali, Majuli',
            distance: '3.5 km',
            phone: '+91 3775 274 456',
            open: '8:00 AM - 8:00 PM',
            facilities: ['OPD', 'Vaccination', 'First Aid'],
            status: 'Open Now'
        },
        {
            name: 'Jengraimukh Model Hospital',
            type: 'Government Hospital',
            address: 'Jengraimukh, Majuli',
            distance: '12.0 km',
            phone: '+91 3775 275 567',
            open: '24 Hours',
            facilities: ['Emergency', 'Maternity', 'Lab'],
            status: 'Open Now'
        }
    ];

    const filteredHospitals = hospitals.filter(h =>
        h.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        h.address.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <CommunityLayout>
            <div className="space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                            <i className="ri-alarm-warning-line text-red-500"></i>
                            Emergency Help
                        </h1>
                        <p className="text-gray-500 text-sm mt-1">Immediate contacts and nearby medical facilities</p>
                    </div>
                </div>

                {/* Emergency Numbers Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {emergencyContacts.map((contact) => (
                        <div key={contact.name} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all group">
                            <div className="flex items-start justify-between mb-4">
                                <div className={`w-12 h-12 ${contact.bg} rounded-xl flex items-center justify-center`}>
                                    <i className={`${contact.icon} text-2xl ${contact.color}`}></i>
                                </div>
                                <span className="px-2 py-1 bg-gray-50 rounded-full text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                                    {contact.category}
                                </span>
                            </div>
                            <h3 className="font-bold text-gray-900 mb-1">{contact.name}</h3>
                            <p className="text-xs text-gray-400 mb-4">{contact.description}</p>
                            <a
                                href={`tel:${contact.number}`}
                                className="flex items-center justify-center gap-2 w-full py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-colors"
                            >
                                <i className="ri-phone-fill"></i>
                                Call {contact.number}
                            </a>
                        </div>
                    ))}
                </div>

                {/* Nearby Hospitals Section */}
                <section className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-gray-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                <i className="ri-hospital-line text-teal-500"></i>
                                Nearby Medical Facilities
                            </h2>
                            <p className="text-sm text-gray-400">Find doctors and hospitals near your location</p>
                        </div>
                        <div className="relative">
                            <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                            <input
                                type="text"
                                placeholder="Search hospitals..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 w-full sm:w-64"
                            />
                        </div>
                    </div>

                    <div className="divide-y divide-gray-50">
                        {filteredHospitals.map((hospital, index) => (
                            <div key={index} className="p-6 hover:bg-gray-50 transition-colors group">
                                <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                                    {/* Hospital Image/Icon */}
                                    <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                                        <i className="ri-hospital-fill text-3xl text-teal-500"></i>
                                    </div>

                                    {/* Info */}
                                    <div className="flex-1">
                                        <div className="flex flex-wrap items-center gap-2 mb-1">
                                            <h3 className="font-bold text-gray-900 text-lg">{hospital.name}</h3>
                                            <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-bold rounded-full uppercase tracking-wide">
                                                {hospital.status}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-500 mb-2">{hospital.type}</p>
                                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                                            <span className="flex items-center gap-1">
                                                <i className="ri-map-pin-line text-teal-500"></i>
                                                {hospital.address}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <i className="ri-time-line text-teal-500"></i>
                                                {hospital.open}
                                            </span>
                                        </div>

                                        {/* Facilities */}
                                        <div className="flex flex-wrap gap-2 mt-3">
                                            {hospital.facilities.map(facility => (
                                                <span key={facility} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-lg">
                                                    {facility}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex flex-row lg:flex-col gap-2 min-w-[140px]">
                                        <a
                                            href={`tel:${hospital.phone}`}
                                            className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-teal-500 text-white rounded-xl font-semibold hover:bg-teal-600 transition-colors text-sm"
                                        >
                                            <i className="ri-phone-fill"></i>
                                            Call Now
                                        </a>
                                        <button className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors text-sm">
                                            <i className="ri-direction-fill"></i>
                                            Directions
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    {filteredHospitals.length === 0 && (
                        <div className="p-12 text-center text-gray-500">
                            <i className="ri-hospital-line text-4xl mb-3 block text-gray-300"></i>
                            <p>No hospitals found matching your search.</p>
                        </div>
                    )}
                </section>
            </div>
        </CommunityLayout>
    );
}
