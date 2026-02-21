import React, { useRef, useEffect, useState } from 'react';
import { MapContainer, TileLayer, GeoJSON, useMap, Popup } from 'react-leaflet';
import * as L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
    districtBoundaries,
    districtAnalyticsData,
    getRiskColor,
    DistrictAnalytics
} from '../../data/district-geojson';
import DistrictAnalyticsPopup from './DistrictAnalyticsPopup';

interface StateMapProps {
    onDistrictClick?: (districtName: string) => void;
}

// Legend component
function Legend() {
    const map = useMap();
    useEffect(() => {
        const legend = new L.Control({ position: 'bottomright' });
        legend.onAdd = () => {
            const div = L.DomUtil.create('div', 'info legend');
            div.style.cssText = 'background:white;padding:12px 16px;border-radius:12px;box-shadow:0 4px 16px rgba(0,0,0,.1);font-family:system-ui;font-size:11px;line-height:1.8;min-width:140px;';
            div.innerHTML = `
                <div style="font-weight:800;font-size:10px;text-transform:uppercase;letter-spacing:1px;color:#64748b;margin-bottom:6px;">State Risk Levels</div>
                <div><span style="display:inline-block;width:14px;height:14px;border-radius:4px;background:#31a354;margin-right:6px;vertical-align:middle;"></span> Low Risk</div>
                <div><span style="display:inline-block;width:14px;height:14px;border-radius:4px;background:#feb24c;margin-right:6px;vertical-align:middle;"></span> Moderate Risk</div>
                <div><span style="display:inline-block;width:14px;height:14px;border-radius:4px;background:#e31a1c;margin-right:6px;vertical-align:middle;"></span> High Risk</div>
                <div style="margin-top:8px;font-size:9px;color:#94a3b8;font-style:italic;">*Based on real-time reports</div>
            `;
            return div;
        };
        legend.addTo(map);
        return () => { legend.remove(); };
    }, [map]);
    return null;
}

// Auto-fit bounds
function FitBounds({ districtBounds }: { districtBounds?: L.LatLngBoundsExpression | null }) {
    const map = useMap();
    useEffect(() => {
        if (districtBounds) {
            map.fitBounds(districtBounds, { padding: [40, 40], maxZoom: 10 });
        } else {
            const bounds = L.geoJSON(districtBoundaries as any).getBounds();
            map.fitBounds(bounds, { padding: [20, 20] });
        }
    }, [map, districtBounds]);
    return null;
}

export default function StateMap({ onDistrictClick }: StateMapProps) {
    const geoJsonRef = useRef<L.GeoJSON | null>(null);
    const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);
    const [popupPos, setPopupPos] = useState<[number, number] | null>(null);
    const [bounds, setBounds] = useState<L.LatLngBoundsExpression | null>(null);

    const getDistrictStyle = (feature: GeoJSON.Feature | undefined) => {
        if (!feature?.properties) return {};
        const districtName = feature.properties.DISTRICT;
        const analytics = districtAnalyticsData[districtName];
        const riskScore = analytics?.riskScore || 50;

        const isSelected = selectedDistrict === districtName;

        return {
            color: isSelected ? '#3b82f6' : '#fff',
            weight: isSelected ? 3 : 1,
            fillColor: getRiskColor(riskScore),
            fillOpacity: isSelected ? 0.9 : 0.7,
            className: 'transition-all duration-300 hover:fill-opacity-90'
        };
    };

    const highlightFeature = (e: L.LeafletMouseEvent) => {
        const layer = e.target;
        const districtName = layer.feature.properties.DISTRICT;

        if (districtName !== selectedDistrict) {
            layer.setStyle({
                weight: 3,
                color: '#fff',
                fillOpacity: 0.9,
                dashArray: '',
            });
            layer.bringToFront();
        }
    };

    const resetHighlight = (e: L.LeafletMouseEvent) => {
        const districtName = e.target.feature.properties.DISTRICT;
        if (geoJsonRef.current && districtName !== selectedDistrict) {
            geoJsonRef.current.resetStyle(e.target);
        }
    };

    const onEachFeature = (feature: GeoJSON.Feature, layer: L.Layer) => {
        const districtName = feature.properties?.DISTRICT || 'Unknown';
        const analytics = districtAnalyticsData[districtName];

        if (analytics) {
            (layer as L.Path).bindTooltip(
                `<div class="font-bold text-xs text-center">${districtName}<br/><span class="font-normal opacity-80">Risk: ${analytics.riskScore}</span></div>`,
                { permanent: false, direction: 'center', className: 'district-label-tooltip' }
            );

            (layer as L.Path).on({
                mouseover: highlightFeature,
                mouseout: resetHighlight,
                click: (e) => {
                    setSelectedDistrict(districtName);
                    setPopupPos([e.latlng.lat, e.latlng.lng]);
                    const l = e.target;
                    setBounds(l.getBounds());
                },
            });
        }
    };

    const selectedAnalytics = selectedDistrict ? districtAnalyticsData[selectedDistrict] : null;

    return (
        <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md h-[500px] bg-slate-50 relative group">
            <MapContainer
                center={[17.1, 79.2]}
                zoom={7}
                style={{ height: '100%', width: '100%' }}
                scrollWheelZoom={false}
                zoomControl={false}
                dragging={true}
                doubleClickZoom={false}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <GeoJSON
                    key={`${selectedDistrict}`}
                    data={districtBoundaries as any}
                    style={getDistrictStyle}
                    onEachFeature={onEachFeature}
                    ref={(ref) => { if (ref) geoJsonRef.current = ref; }}
                />
                <FitBounds districtBounds={bounds} />
                <Legend />

                {selectedDistrict && popupPos && selectedAnalytics && (
                    <Popup
                        position={popupPos}
                        maxWidth={340}
                        minWidth={280}
                        className="district-analytics-popup"
                        eventHandlers={{
                            remove: () => {
                                // optional: setSelectedDistrict(null);
                            }
                        }}
                    >
                        <DistrictAnalyticsPopup
                            data={selectedAnalytics}
                            onViewDetails={onDistrictClick}
                        />
                    </Popup>
                )}
            </MapContainer>

            <div className="absolute top-4 left-4 z-[400] bg-white/90 backdrop-blur px-3 py-2 rounded-lg border border-slate-200 shadow-sm transition-opacity group-hover:opacity-100 opacity-90">
                <h4 className="text-xs font-bold text-slate-800 flex items-center gap-2">
                    <i className="ri-map-pin-range-line text-indigo-600"></i>
                    Telangana State Overview
                </h4>
                {selectedDistrict && (
                    <div className="mt-1 pt-1 border-t border-slate-100 text-[10px] text-slate-500 font-medium">
                        Focused on <span className="text-indigo-600 font-bold">{selectedDistrict}</span>
                    </div>
                )}
            </div>

            <div className="absolute top-4 right-4 z-[400] transition-opacity group-hover:opacity-100 opacity-0">
                <button
                    onClick={() => {
                        setSelectedDistrict(null);
                        setPopupPos(null);
                        setBounds(null);
                    }}
                    className="p-2 bg-white/90 backdrop-blur rounded-lg border border-slate-200 shadow-sm text-slate-600 hover:text-indigo-600 hover:bg-white transition-all"
                    title="Reset State View"
                >
                    <i className="ri-refresh-line"></i>
                </button>
            </div>
        </div>
    );
}
