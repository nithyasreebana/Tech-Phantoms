import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
    MapContainer, TileLayer, GeoJSON, Popup,
    ZoomControl, useMap, useMapEvents
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import nalgondaBlocks from '../../data/nalgonda-blocks.json';
import { getVillageHealth } from '../../data/village-health-data';
import VillageHealthPopup from '../../components/maps/VillageHealthPopup';
import * as L from 'leaflet';

const LABEL_ZOOM = 11; // show labels only at this zoom or higher

// ── Auto-fit map to given bounds ───────────────────────────────────────────────
function FitBounds({ bounds }: { bounds: L.LatLngBoundsExpression | null }) {
    const map = useMap();
    useEffect(() => {
        if (bounds) map.fitBounds(bounds, { padding: [30, 30], maxZoom: 12, animate: true });
    }, [bounds, map]);
    return null;
}

// ── Open/close permanent tooltips based on zoom ────────────────────────────────
function ZoomLabelController({ layersRef }: { layersRef: React.MutableRefObject<L.Path[]> }) {
    const map = useMapEvents({
        zoomend() {
            const show = map.getZoom() >= LABEL_ZOOM;
            layersRef.current.forEach((layer: any) => {
                try { show ? layer.openTooltip() : layer.closeTooltip(); } catch (_) { /* ignore */ }
            });
        },
    });
    return null;
}

// ── Legend control ─────────────────────────────────────────────────────────────
function Legend() {
    const map = useMap();
    useEffect(() => {
        const ctrl = new L.Control({ position: 'bottomleft' });
        ctrl.onAdd = () => {
            const div = L.DomUtil.create('div');
            div.innerHTML = `
                <div style="background:white;padding:10px 14px;border-radius:10px;
                    box-shadow:0 2px 12px rgba(0,0,0,.13);font-size:11px;line-height:1.9;
                    border:1px solid #e2e8f0;">
                    <div style="font-weight:800;font-size:9px;text-transform:uppercase;
                        letter-spacing:1px;color:#64748b;margin-bottom:4px;">Risk Level</div>
                    <div><span style="display:inline-block;width:10px;height:10px;border-radius:2px;
                        background:#22c55e;margin-right:7px;vertical-align:middle;"></span>Low</div>
                    <div><span style="display:inline-block;width:10px;height:10px;border-radius:2px;
                        background:#eab308;margin-right:7px;vertical-align:middle;"></span>Moderate</div>
                    <div><span style="display:inline-block;width:10px;height:10px;border-radius:2px;
                        background:#f97316;margin-right:7px;vertical-align:middle;"></span>High</div>
                    <div><span style="display:inline-block;width:10px;height:10px;border-radius:2px;
                        background:#ef4444;margin-right:7px;vertical-align:middle;"></span>Critical</div>
                </div>`;
            return div;
        };
        ctrl.addTo(map);
        return () => { ctrl.remove(); };
    }, [map]);
    return null;
}

// ── Colour by risk ─────────────────────────────────────────────────────────────
function riskColor(level: string, selected: boolean) {
    if (selected) return '#2563eb';
    switch (level) {
        case 'Critical': return '#ef4444';
        case 'High': return '#f97316';
        case 'Moderate': return '#eab308';
        default: return '#22c55e';
    }
}

// ══════════════════════════════════════════════════════════════════════════════
export default function RiskMap() {
    const [selectedMandal, setSelectedMandal] = useState<string | null>(null);
    const [popupPos, setPopupPos] = useState<[number, number] | null>(null);
    const [bounds, setBounds] = useState<L.LatLngBoundsExpression | null>(null);

    // Holds all GeoJSON layers so ZoomLabelController can iterate them
    const layersRef = useRef<L.Path[]>([]);

    // Sorted mandal list for dropdown
    const mandalOptions = useMemo<string[]>(() => {
        const names = (nalgondaBlocks as any).features
            .map((f: any) => f.properties?.DM_N as string)
            .filter(Boolean);
        return Array.from(new Set<string>(names)).sort();
    }, []);

    // Zoom to full district on mount
    useEffect(() => {
        const layer = L.geoJSON(nalgondaBlocks as any);
        if (layer.getBounds().isValid()) setBounds(layer.getBounds());
    }, []);

    // Zoom to selected mandal (from dropdown)
    const handleMandalSelect = (name: string) => {
        if (!name) {
            setSelectedMandal(null);
            setPopupPos(null);
            const layer = L.geoJSON(nalgondaBlocks as any);
            setBounds(layer.getBounds());
            return;
        }
        const feat = (nalgondaBlocks as any).features.find(
            (f: any) => f.properties?.DM_N === name
        );
        if (feat) {
            setSelectedMandal(name);
            const layer = L.geoJSON(feat);
            const c = layer.getBounds().getCenter();
            setPopupPos([c.lat, c.lng]);
            setBounds(layer.getBounds());
        }
    };

    // GeoJSON per-feature style
    const styleFeature = (feature: any) => {
        const name = feature.properties?.DM_N as string;
        const h = getVillageHealth(name?.toUpperCase());
        const isSel = name === selectedMandal;
        return {
            weight: isSel ? 3 : 1.5,
            color: isSel ? '#2563eb' : '#ffffff',
            fillColor: riskColor(h?.riskLevel || 'Low', isSel),
            fillOpacity: isSel ? 0.88 : 0.72,
        };
    };

    // GeoJSON per-feature events + permanent label
    const onEachFeature = (feature: any, layer: any) => {
        const name = feature.properties?.DM_N as string;
        const h = getVillageHealth(name?.toUpperCase());
        const riskLevel = h?.riskLevel || 'Low';

        // Store layer ref for zoom controller
        layersRef.current.push(layer);

        // Bind permanent tooltip (starts closed — controller opens it when zoom ≥ 11)
        layer.bindTooltip(
            `<b style="font-size:9px;font-weight:800;letter-spacing:.5px;
                text-transform:uppercase;white-space:nowrap;color:#1e293b">${name}</b>`,
            { permanent: true, direction: 'center', className: 'mandal-block-label' }
        );

        layer.on({
            mouseover(e: any) {
                e.target.getTooltip()?.setContent(
                    `<b style="font-size:10px;font-weight:800;letter-spacing:.5px;
                        text-transform:uppercase;white-space:nowrap;color:#1e293b">${name}</b>
                    <br/><span style="font-size:9px;color:#64748b">${riskLevel} Risk</span>`
                );
                if (name !== selectedMandal) {
                    e.target.setStyle({ weight: 2.5, color: '#3b82f6', fillOpacity: 0.9 });
                }
                e.target.bringToFront();
                e.target.openTooltip();
            },
            mouseout(e: any) {
                e.target.getTooltip()?.setContent(
                    `<b style="font-size:9px;font-weight:800;letter-spacing:.5px;
                        text-transform:uppercase;white-space:nowrap;color:#1e293b">${name}</b>`
                );
                if (name !== selectedMandal) e.target.setStyle(styleFeature(feature));
                // re-close if below zoom threshold
                const map = e.target._map;
                if (map && map.getZoom() < LABEL_ZOOM) e.target.closeTooltip();
            },
            click(e: any) {
                setSelectedMandal(name);
                setPopupPos([e.latlng.lat, e.latlng.lng]);
                setBounds(e.target.getBounds());
            },
        });
    };

    // Reset layersRef when GeoJSON key changes (mandal selection changes)
    const geoJsonKey = selectedMandal ?? 'all';
    useEffect(() => { layersRef.current = []; }, [geoJsonKey]);

    const selectedHealth = selectedMandal
        ? getVillageHealth(selectedMandal.toUpperCase(), selectedMandal, 'NALGONDA')
        : null;

    return (
        <div className="h-full flex flex-col space-y-3">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                <div>
                    <h2 className="text-xl font-bold text-navy flex items-center gap-2">
                        <i className="ri-shield-cross-line text-primary"></i>
                        Nalgonda District — Block Risk Map
                    </h2>
                    <p className="text-gray-500 text-xs tracking-wide">
                        {(nalgondaBlocks as any).features.length} mandals ·{' '}
                        Zoom in past level {LABEL_ZOOM} to see block names · Click a block for details
                    </p>
                </div>

                <div className="flex items-center gap-2 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                        <select
                            value={selectedMandal || ''}
                            onChange={(e) => handleMandalSelect(e.target.value)}
                            className="w-full pl-9 pr-8 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-navy focus:outline-none focus:ring-4 focus:ring-primary/10 appearance-none shadow-sm hover:border-primary/30"
                        >
                            <option value="">All Mandals</option>
                            {mandalOptions.map((n) => <option key={n} value={n}>{n}</option>)}
                        </select>
                        <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
                        <i className="ri-arrow-down-s-line absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"></i>
                    </div>
                    {selectedMandal && (
                        <button
                            onClick={() => handleMandalSelect('')}
                            className="px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-xs font-bold text-navy shadow-sm hover:bg-gray-50 whitespace-nowrap"
                        >
                            ✕ Reset
                        </button>
                    )}
                </div>
            </div>

            {/* Map */}
            <div style={{ height: '600px', width: '100%' }} className="rounded-2xl overflow-hidden border border-gray-200 shadow-md relative">
                <MapContainer
                    center={[17.05, 79.27]}
                    zoom={9}
                    scrollWheelZoom={true}
                    zoomControl={false}
                    style={{ height: '100%', width: '100%' }}
                >
                    <ZoomControl position="bottomright" />
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    <GeoJSON
                        key={geoJsonKey}
                        data={nalgondaBlocks as any}
                        style={styleFeature}
                        onEachFeature={onEachFeature}
                    />

                    <FitBounds bounds={bounds} />
                    <Legend />
                    <ZoomLabelController layersRef={layersRef} />

                    {selectedMandal && popupPos && (
                        <Popup
                            position={popupPos}
                            maxWidth={420}
                            minWidth={320}
                            className="village-health-popup"
                            eventHandlers={{ remove: () => setSelectedMandal(null) }}
                        >
                            {selectedHealth ? (
                                <VillageHealthPopup data={selectedHealth} />
                            ) : (
                                <div className="p-4 text-center text-sm text-gray-500">
                                    <b className="block text-navy mb-1 text-xs uppercase">{selectedMandal}</b>
                                    No surveillance data available.
                                </div>
                            )}
                        </Popup>
                    )}
                </MapContainer>

                {/* Active selection badge */}
                {selectedMandal && (
                    <div className="absolute top-3 left-3 z-[1000] bg-white/95 backdrop-blur px-3 py-1.5 rounded-lg border border-blue-200 shadow text-[11px] font-bold text-blue-700 pointer-events-none">
                        <i className="ri-map-pin-2-line mr-1"></i>{selectedMandal}
                    </div>
                )}
            </div>
        </div>
    );
}
