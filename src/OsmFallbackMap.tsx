import React, { useEffect, useRef, useState } from 'react';

export interface OsmMarkerItem {
  id: string;
  lat: number;
  lng: number;
  title: string;
  subtitle?: string;
  distanceKm?: number;
  locText?: string;
  ownerNick?: string;
  color: string;
  scale?: number;
  badge?: string;
}

interface OsmFallbackMapProps {
  center: { lat: number; lng: number };
  zoom?: number;
  height?: string | number;
  userPos?: { lat: number; lng: number } | null;
  markers?: OsmMarkerItem[];
  selectedMarkerId?: string | null;
  fitPoints?: Array<{ lat: number; lng: number }>;
  fitSeq?: number;
  onMapClick?: (lat: number, lng: number) => void;
  onMarkerClick?: (id: string) => void;
  onActionExchange?: (id: string) => void;
  onActionDetail?: (id: string) => void;
}

interface LeafletLike {
  map: (el: HTMLElement, opts?: Record<string, unknown>) => any;
  tileLayer: (url: string, opts?: Record<string, unknown>) => any;
  circleMarker: (latlng: [number, number], opts?: Record<string, unknown>) => any;
  marker?: (latlng: [number, number], opts?: Record<string, unknown>) => any;
  divIcon?: (opts?: Record<string, unknown>) => any;
  latLngBounds?: (pts: Array<[number, number]>) => any;
  layerGroup: () => any;
}

declare global {
  interface Window {
    L?: LeafletLike;
  }
}

let leafletPromise: Promise<LeafletLike> | null = null;

function loadLeaflet(): Promise<LeafletLike> {
  if (window.L) return Promise.resolve(window.L);
  if (leafletPromise) return leafletPromise;

  leafletPromise = new Promise((resolve, reject) => {
    if (!document.getElementById('kc-leaflet-css')) {
      const link = document.createElement('link');
      link.id = 'kc-leaflet-css';
      link.rel = 'stylesheet';
      link.href = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css';
      link.onerror = () => {
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      };
      document.head.appendChild(link);
    }

    const injectScript = (urls: string[], idx = 0) => {
      const src = urls[idx];
      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.onload = () => {
        if (window.L) resolve(window.L);
        else if (idx + 1 < urls.length) injectScript(urls, idx + 1);
        else reject(new Error('Leaflet yuklanmadi'));
      };
      script.onerror = () => {
        if (idx + 1 < urls.length) {
          injectScript(urls, idx + 1);
        } else {
          leafletPromise = null;
          reject(new Error('Xarita kutubxonasi yuklanmadi'));
        }
      };
      document.head.appendChild(script);
    };

    injectScript([
      'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js',
      'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
      'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js',
    ]);
  });

  return leafletPromise;
}

export const OsmFallbackMap: React.FC<OsmFallbackMapProps> = ({
  center,
  zoom = 12,
  height = 330,
  userPos,
  markers = [],
  selectedMarkerId,
  fitPoints,
  fitSeq = 0,
  onMapClick,
  onMarkerClick,
  onActionExchange,
  onActionDetail,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<any>(null);
  const layerRef = useRef<any>(null);
  const onMapClickRef = useRef(onMapClick);
  const onMarkerClickRef = useRef(onMarkerClick);
  const onExchangeRef = useRef(onActionExchange);
  const onDetailRef = useRef(onActionDetail);
  const markersRef = useRef(markers);

  onMapClickRef.current = onMapClick;
  onMarkerClickRef.current = onMarkerClick;
  onExchangeRef.current = onActionExchange;
  onDetailRef.current = onActionDetail;
  markersRef.current = markers;

  const [loadError, setLoadError] = useState('');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    let ro: ResizeObserver | null = null;
    const onResize = () => {
      const m = mapRef.current;
      const el = containerRef.current;
      if (!m || !el || el.offsetWidth === 0 || el.offsetHeight === 0) return;
      try {
        m.invalidateSize({ animate: false });
      } catch {
        // ignore
      }
    };

    loadLeaflet()
      .then((L) => {
        if (!active || !containerRef.current || mapRef.current) return;
        const map = L.map(containerRef.current, {
          center: [center.lat, center.lng],
          zoom,
          zoomControl: true,
        });
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: '&copy; OpenStreetMap',
        }).addTo(map);
        const layer = L.layerGroup().addTo(map);
        map.on('click', (ev: any) => {
          if (ev?.latlng && onMapClickRef.current) {
            onMapClickRef.current(ev.latlng.lat, ev.latlng.lng);
          }
        });
        mapRef.current = map;
        layerRef.current = layer;
        setReady(true);

        if (typeof ResizeObserver !== 'undefined' && containerRef.current) {
          ro = new ResizeObserver(() => onResize());
          ro.observe(containerRef.current);
        }
        window.addEventListener('resize', onResize);
        setTimeout(onResize, 120);
        setTimeout(onResize, 360);
      })
      .catch((err) => {
        if (active) {
          setLoadError(err instanceof Error ? err.message : 'Xarita yuklanmadi');
        }
      });

    return () => {
      active = false;
      window.removeEventListener('resize', onResize);
      if (ro) {
        try {
          ro.disconnect();
        } catch {
          // ignore
        }
      }
      if (mapRef.current) {
        try {
          mapRef.current.remove();
        } catch {
          // ignore
        }
        mapRef.current = null;
        layerRef.current = null;
      }
    };
    // Initialize once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const lastFitSeqRef = useRef(0);

  useEffect(() => {
    if (!ready || !mapRef.current) return;
    try {
      if (containerRef.current && containerRef.current.offsetWidth > 0) {
        mapRef.current.invalidateSize({ animate: false });
      }
    } catch {
      // ignore
    }
    const L = window.L;
    if (fitSeq > 0 && fitSeq !== lastFitSeqRef.current && fitPoints && fitPoints.length > 1 && L?.latLngBounds) {
      lastFitSeqRef.current = fitSeq;
      try {
        const bounds = L.latLngBounds(fitPoints.map((p) => [p.lat, p.lng]));
        mapRef.current.fitBounds(bounds, { padding: [42, 42], maxZoom: 15, animate: true });
        return;
      } catch {
        // fall through
      }
    }
    const selected = markersRef.current.find((m) => m.id === selectedMarkerId);
    if (selected) {
      mapRef.current.setView([selected.lat, selected.lng], Math.max(mapRef.current.getZoom() || zoom, 14), {
        animate: true,
      });
    } else {
      mapRef.current.setView([center.lat, center.lng], Math.max(mapRef.current.getZoom() || zoom, zoom), {
        animate: true,
      });
    }
  }, [ready, center.lat, center.lng, selectedMarkerId, zoom, fitSeq, fitPoints]);

  useEffect(() => {
    const L = window.L;
    if (!ready || !L || !layerRef.current) return;
    const layer = layerRef.current;
    layer.clearLayers();

    if (userPos) {
      L.circleMarker([userPos.lat, userPos.lng], {
        radius: 20,
        color: '#3b82f6',
        weight: 1,
        opacity: 0.35,
        fillColor: '#3b82f6',
        fillOpacity: 0.16,
      }).addTo(layer);

      const userPin = L.circleMarker([userPos.lat, userPos.lng], {
        radius: 8,
        color: '#ffffff',
        weight: 3,
        fillColor: '#2563eb',
        fillOpacity: 1,
      }).addTo(layer);
      userPin.bindTooltip('Sizning joylashuvingiz');
    }

    markers.forEach((m) => {
      const isSel = m.id === selectedMarkerId;
      let pin: any;
      if (m.badge && L.marker && L.divIcon) {
        const sz = isSel ? 34 : 28;
        const icon = L.divIcon({
          className: '',
          iconSize: [sz, sz],
          iconAnchor: [sz / 2, sz / 2],
          html: `<div style="width:${sz}px;height:${sz}px;border-radius:999px;background:${m.color};color:#fff;border:2.5px solid #fff;box-shadow:0 3px 10px rgba(0,0,0,0.45);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:${isSel ? 14 : 12}px;font-family:Inter,sans-serif;">${m.badge}</div>`,
        });
        pin = L.marker([m.lat, m.lng], { icon }).addTo(layer);
      } else {
        pin = L.circleMarker([m.lat, m.lng], {
          radius: isSel ? 11 : m.scale && m.scale > 1 ? 10 : 8,
          color: '#ffffff',
          weight: 2.5,
          fillColor: m.color,
          fillOpacity: 0.95,
        }).addTo(layer);
      }

      if (m.title) {
        pin.bindTooltip(m.title);
      }

      if (onMarkerClickRef.current) {
        pin.on('click', () => onMarkerClickRef.current?.(m.id));
      }

      if (m.ownerNick || m.locText || onExchangeRef.current || onDetailRef.current) {
        const wrap = document.createElement('div');
        wrap.style.cssText = 'min-width:190px;max-width:230px;color:#0f172a;font-size:13px;';

        if (typeof m.distanceKm === 'number') {
          const d = document.createElement('div');
          d.style.cssText = 'font-weight:700;color:#047857;margin-bottom:4px;';
          d.textContent = `📍 ${m.distanceKm} km uzoqlikda`;
          wrap.appendChild(d);
        }

        const t = document.createElement('div');
        t.style.cssText = 'font-weight:800;font-size:14px;';
        t.textContent = m.title;
        wrap.appendChild(t);

        if (m.ownerNick) {
          const o = document.createElement('div');
          o.style.cssText = 'font-size:12px;color:#475569;margin-top:2px;';
          o.textContent = `Egasi: ${m.ownerNick}`;
          wrap.appendChild(o);
        }

        if (m.locText) {
          const l = document.createElement('div');
          l.style.cssText = 'font-size:11.5px;color:#475569;margin-top:4px;';
          l.textContent = m.locText;
          wrap.appendChild(l);
        }

        if (onExchangeRef.current || onDetailRef.current) {
          const btns = document.createElement('div');
          btns.style.cssText = 'display:flex;gap:6px;margin-top:8px;';
          if (onExchangeRef.current) {
            const b1 = document.createElement('button');
            b1.type = 'button';
            b1.textContent = 'Almashish';
            b1.style.cssText =
              'flex:1;border:0;border-radius:8px;background:#7c3aed;color:#fff;padding:6px 10px;font-weight:700;cursor:pointer;font-size:12px;';
            b1.onclick = () => onExchangeRef.current?.(m.id);
            btns.appendChild(b1);
          }
          if (onDetailRef.current) {
            const b2 = document.createElement('button');
            b2.type = 'button';
            b2.textContent = 'Batafsil';
            b2.style.cssText =
              'border:1px solid #cbd5e1;border-radius:8px;background:#fff;color:#1e293b;padding:6px 10px;font-weight:600;cursor:pointer;font-size:12px;';
            b2.onclick = () => onDetailRef.current?.(m.id);
            btns.appendChild(b2);
          }
          wrap.appendChild(btns);
        }

        pin.bindPopup(wrap);
        if (isSel) {
          setTimeout(() => {
            try {
              pin.openPopup();
            } catch {
              // ignore
            }
          }, 60);
        }
      }
    });
  }, [ready, userPos, markers, selectedMarkerId]);

  if (loadError) {
    return (
      <div className="kc-nearby-placeholder" style={{ height }}>
        <strong>Xaritani yuklab bo‘lmadi</strong>
        <small>{loadError}</small>
      </div>
    );
  }

  return (
    <div style={{ position: 'relative', width: '100%', height, isolation: 'isolate' }}>
      <div
        ref={containerRef}
        style={{ width: '100%', height: '100%', background: 'var(--panel)', zIndex: 1 }}
      />
      {!ready && (
        <div
          className="kc-nearby-placeholder"
          style={{ position: 'absolute', inset: 0, zIndex: 2 }}
        >
          Xarita yuklanmoqda...
        </div>
      )}
    </div>
  );
};
