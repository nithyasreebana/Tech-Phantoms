import React, { useRef, useEffect, useState } from 'react';
import { MapContainer, TileLayer, GeoJSON, useMap, CircleMarker, Popup, Tooltip } from 'react-leaflet';
import * as L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
    districtBoundaries,
    districtAnalyticsData,
    getRiskColor,
    getRiskLabel,
    type DistrictAnalytics,
} from '../../data/district-geojson';
import { getVillageHealth, VillageHealthData } from '../../data/village-health-data';
import VillageHealthPopup from './VillageHealthPopup';
import blocksData from '../../data/telangana/blocks.json';

interface DistrictRiskMapProps {
    loggedInDistrict: string; // e.g. 'Hyderabad'
    userRole: 'district_collector' | 'state_admin' | 'super_admin';
    onDistrictClick?: (district: string) => void;
}

// Mock Village Data Interface
interface VillageMarker {
    id: string;
    name: string;
    lat: number;
    lng: number;
    riskScore: number;
    cases: number;
    waterIssues: number;
}

// Component to fit map bounds to the filtered features
function FitBounds({ bounds }: { bounds: L.LatLngBoundsExpression | null }) {
    const map = useMap();
    useEffect(() => {
        if (bounds) {
            map.fitBounds(bounds, { padding: [40, 40], maxZoom: 12 });
        }
    }, [bounds, map]);
    return null;
}

// Legend component
function Legend() {
    const map = useMap();
    useEffect(() => {
        const legend = new L.Control({ position: 'bottomright' });
        legend.onAdd = () => {
            const div = L.DomUtil.create('div', 'info legend');
            div.style.cssText = 'background:white;padding:10px 14px;border-radius:12px;box-shadow:0 2px 12px rgba(0,0,0,.15);font-family:system-ui;font-size:11px;line-height:1.8;';
            div.innerHTML = `
                <div style="font-weight:800;font-size:10px;text-transform:uppercase;letter-spacing:1px;color:#64748b;margin-bottom:4px;">Risk Levels</div>
                <div><span style="display:inline-block;width:14px;height:14px;border-radius:4px;background:#31a354;margin-right:6px;vertical-align:middle;"></span> Low (0–40)</div>
                <div><span style="display:inline-block;width:14px;height:14px;border-radius:4px;background:#feb24c;margin-right:6px;vertical-align:middle;"></span> Moderate (41–60)</div>
                <div><span style="display:inline-block;width:14px;height:14px;border-radius:4px;background:#fd8d3c;margin-right:6px;vertical-align:middle;"></span> High (61–80)</div>
                <div><span style="display:inline-block;width:14px;height:14px;border-radius:4px;background:#e31a1c;margin-right:6px;vertical-align:middle;"></span> Critical (81–100)</div>
                <div style="margin-top:8px;border-top:1px solid #eee;padding-top:4px;">
                    <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#000;margin-right:6px;vertical-align:middle;"></span> Village Node
                </div>
            `;
            return div;
        };
        legend.addTo(map);
        return () => { legend.remove(); };
    }, [map]);
    return null;
}

export default function DistrictRiskMap({ loggedInDistrict, userRole, onDistrictClick }: DistrictRiskMapProps) {
    const [riskMapEnabled, setRiskMapEnabled] = useState(true);
    const [bounds, setBounds] = useState<L.LatLngBoundsExpression | null>(null);
    const [villages, setVillages] = useState<VillageMarker[]>([]); // State for village markers
    const geoJsonRef = useRef<L.GeoJSON | null>(null);

    // Filter features based on role
    const filteredFeatures: GeoJSON.FeatureCollection = {
        type: 'FeatureCollection',
        features: userRole === 'district_collector'
            ? districtBoundaries.features.filter(
                f => {
                    const featDist = f.properties?.DISTRICT?.toString().toLowerCase().trim() || '';
                    const loggedDist = loggedInDistrict.toLowerCase().trim();
                    return featDist.includes(loggedDist) || loggedDist.includes(featDist);
                }
            )
            : districtBoundaries.features,
    };

    const noMatch = filteredFeatures.features.length === 0;

    // Calculate bounds and generate mock villages
    useEffect(() => {
        if (filteredFeatures.features.length > 0) {
            const layer = L.geoJSON(filteredFeatures);
            const b = layer.getBounds();
            setBounds(b);

            // Generate mock villages within bounds
            if (userRole === 'district_collector') {
                const b = layer.getBounds();
                const center = b.getCenter();
                const mockVillages: VillageMarker[] = [];

                // Get Mandal names for this district to use as village IDs
                const relevantBlocks = (blocksData as any).features.filter((f: any) => {
                    const featDist = f.properties?.D_N?.toString().toUpperCase().trim() || '';
                    const loggedDist = loggedInDistrict.toUpperCase().trim();
                    return featDist === loggedDist;
                });

                relevantBlocks.forEach((block: any, i: number) => {
                    if (i >= 20) return; // Limit to 20 for performance/UI
                    const mandalName = block.properties.DM_N;

                    // Fetch real health data if available
                    const healthData = getVillageHealth(mandalName, mandalName, loggedInDistrict);
                    const riskScore = healthData ? healthData.riskScore : Math.floor(Math.random() * 60) + 20;

                    // Get a point within the block geometry for the marker
                    // For simplicity, we'll just jitter the center or use a point from coordinates
                    const coords = block.geometry.coordinates[0][0];
                    const lat = coords[1];
                    const lng = coords[0];

                    mockVillages.push({
                        id: mandalName,
                        name: mandalName,
                        lat: lat,
                        lng: lng,
                        riskScore: riskScore,
                        cases: healthData?.symptoms ? Object.values(healthData.symptoms).reduce((a, b) => a + b, 0) : Math.floor(Math.random() * 50),
                        waterIssues: healthData?.waterQuality.unsafeSources || 0,
                    });
                });
                setVillages(mockVillages);
            }
        }
    }, [loggedInDistrict, userRole]);

    const getAnalytics = (districtName: string): DistrictAnalytics | undefined => {
        return districtAnalyticsData[districtName];
    };

    const style = (feature: GeoJSON.Feature | undefined) => {
        if (!feature?.properties) return {};
        const districtName = feature.properties.DISTRICT;
        const analytics = getAnalytics(districtName);
        const riskScore = analytics?.riskScore || 50;

        return {
            color: '#1e293b',
            weight: userRole === 'district_collector' ? 3 : 1,
            fillColor: riskMapEnabled ? getRiskColor(riskScore) : '#3388ff',
            fillOpacity: riskMapEnabled ? 0.2 : 0.1, // Reduced opacity to see villages better
        };
    };

    const highlightFeature = (e: L.LeafletMouseEvent) => {
        const layer = e.target;
        layer.setStyle({
            weight: 5,
            color: '#000',
            fillOpacity: 0.3,
        });
        layer.bringToFront();
    };

    const resetHighlight = (e: L.LeafletMouseEvent) => {
        if (geoJsonRef.current) {
            geoJsonRef.current.resetStyle(e.target);
        }
    };

    const onEachFeature = (feature: GeoJSON.Feature, layer: L.Layer) => {
        const districtName = feature.properties?.DISTRICT || 'Unknown';
        const analytics = getAnalytics(districtName);

        if (analytics) {
            (layer as L.Path).bindTooltip(districtName, { permanent: false, direction: 'center', className: 'district-label' });

            (layer as L.Path).on({
                mouseover: highlightFeature,
                mouseout: resetHighlight,
                click: () => onDistrictClick?.(districtName),
            });
        }
    };

    if (noMatch) {
        return (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-8 text-center">
                <i className="ri-map-pin-line text-4xl text-amber-400 mb-3"></i>
                <p className="font-bold text-amber-800">District Boundary Not Found in GeoJSON</p>
                <p className="text-xs text-amber-600 mt-1">No matching boundary for "{loggedInDistrict}"</p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {/* Map Controls */}
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-700 flex items-center gap-2">
                    <i className="ri-map-2-line text-teal-600"></i>
                    District Risk Map
                    {userRole === 'district_collector' && (
                        <span className="px-2 py-0.5 bg-teal-50 text-teal-600 rounded text-[9px] font-bold uppercase">
                            {loggedInDistrict} Only
                        </span>
                    )}
                </h3>
                <div className="flex gap-2">
                    <div className="flex items-center gap-1 px-2 py-1 bg-slate-100 rounded text-[10px] text-slate-500">
                        <span className="w-2 h-2 rounded-full bg-red-500"></span> High Risk Village
                    </div>
                    <button
                        onClick={() => setRiskMapEnabled(!riskMapEnabled)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${riskMapEnabled
                            ? 'bg-teal-50 text-teal-700 border-teal-200'
                            : 'bg-slate-100 text-slate-500 border-slate-200'
                            }`}
                    >
                        <i className={`ri-${riskMapEnabled ? 'eye' : 'eye-off'}-line mr-1`}></i>
                        {riskMapEnabled ? 'Risk Layer ON' : 'Risk Layer OFF'}
                    </button>
                </div>
            </div>

            {/* Map Container */}
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md relative group" style={{ height: 450 }}>
                <MapContainer
                    center={[17.05, 79.27]}
                    zoom={8}
                    style={{ height: '100%', width: '100%' }}
                    scrollWheelZoom={true}
                    zoomControl={false}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <GeoJSON
                        key={`${loggedInDistrict}-${riskMapEnabled}-${userRole}`}
                        data={filteredFeatures}
                        style={style}
                        onEachFeature={onEachFeature}
                        ref={(ref) => { if (ref) geoJsonRef.current = ref; }}
                    />

                    {/* Render Village Markers */}
                    {riskMapEnabled && villages.map(v => {
                        const healthData = getVillageHealth(v.id);
                        return (
                            <CircleMarker
                                key={v.id}
                                center={[v.lat, v.lng]}
                                radius={6} // Scale radius if needed
                                pathOptions={{
                                    color: 'white',
                                    weight: 1,
                                    fillColor: getRiskColor(v.riskScore),
                                    fillOpacity: 0.9
                                }}
                                eventHandlers={{
                                    click: (e) => {
                                        e.target.openPopup();
                                    }
                                }}
                            >
                                <Popup maxWidth={400} minWidth={320} className="village-health-popup">
                                    {healthData ? (
                                        <VillageHealthPopup data={healthData} />
                                    ) : (
                                        <div className="p-2 text-center text-slate-500 text-xs">
                                            No reports submitted for {v.name}
                                        </div>
                                    )}
                                </Popup>
                            </CircleMarker>
                        )
                    })}

                    <FitBounds bounds={bounds} />
                    <Legend />
                </MapContainer>
            </div>
        </div>
    );
}
