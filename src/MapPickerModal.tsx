import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  useMap,
} from '@vis.gl/react-google-maps';
import { MapPin, Navigation, Search, X } from 'lucide-react';
import {
  type MapPlaceCandidate,
  type OwnerLocation,
  fetchMapsApiKey,
  getBestGeoPosition,
  getLocationCoords,
  reverseGeocodeCoords,
  searchMapPlaces,
} from './locationUtils';
import { OsmFallbackMap, type OsmMarkerItem } from './OsmFallbackMap';

export interface MapPickerOptions {
  initialLoc?: OwnerLocation | null;
  onSelect: (loc: OwnerLocation) => void;
}

interface KcPickerWin {
  openMapPicker?: (opts: MapPickerOptions) => void;
}

const PickerViewport: React.FC<{
  center: { lat: number; lng: number };
  zoomLevel: number;
  fitPoints: Array<{ lat: number; lng: number }>;
  fitSeq: number;
}> = ({ center, zoomLevel, fitPoints, fitSeq }) => {
  const map = useMap();
  const lastFitSeqRef = useRef(0);

  useEffect(() => {
    if (!map) return;
    const g = (window as unknown as {
      google?: {
        maps?: {
          event?: { trigger: (m: unknown, ev: string) => void };
          LatLngBounds?: new () => {
            extend: (pt: { lat: number; lng: number }) => void;
          };
        };
      };
    }).google;
    try {
      g?.maps?.event?.trigger(map, 'resize');
    } catch {
      // ignore
    }

    if (
      fitSeq > 0 &&
      fitSeq !== lastFitSeqRef.current &&
      fitPoints.length > 1 &&
      g?.maps?.LatLngBounds
    ) {
      lastFitSeqRef.current = fitSeq;
      try {
        const bounds = new g.maps.LatLngBounds();
        fitPoints.forEach((pt) => bounds.extend(pt));
        map.fitBounds(bounds as unknown as Parameters<typeof map.fitBounds>[0], 40);
        return;
      } catch {
        // fall through
      }
    }

    map.panTo(center);
    if (zoomLevel > 0) {
      map.setZoom(Math.max(map.getZoom() || 12, zoomLevel));
    }
  }, [map, center, zoomLevel, fitPoints, fitSeq]);
  return null;
};

export const MapPickerModal: React.FC = () => {
  const kcWin = window as unknown as KcPickerWin;
  const [opts, setOpts] = useState<MapPickerOptions | null>(null);
  const [mapsKey, setMapsKey] = useState<string>('');
  const [keyLoading, setKeyLoading] = useState<boolean>(true);
  const [gmpError, setGmpError] = useState<boolean>(false);

  const [pinPos, setPinPos] = useState<{ lat: number; lng: number }>({
    lat: 41.2995,
    lng: 69.2401,
  });
  const [zoomTarget, setZoomTarget] = useState<number>(12);
  const [resolvedLoc, setResolvedLoc] = useState<OwnerLocation>({});
  const [searchText, setSearchText] = useState<string>('');
  const [suggestions, setSuggestions] = useState<MapPlaceCandidate[]>([]);
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const [searchPins, setSearchPins] = useState<MapPlaceCandidate[]>([]);
  const [selectedSearchId, setSelectedSearchId] = useState<string | null>(null);
  const [fitSeq, setFitSeq] = useState<number>(0);
  const [busy, setBusy] = useState<boolean>(false);
  const [statusMsg, setStatusMsg] = useState<string>(
    'Xaritadan kerakli nuqtani bosing yoki manzilni qidiring.'
  );
  const [autoGpsSeq, setAutoGpsSeq] = useState<number>(0);

  const searchWrapRef = useRef<HTMLFormElement | null>(null);
  const suggestSeqRef = useRef(0);

  useEffect(() => {
    let active = true;
    fetchMapsApiKey().then((k) => {
      if (active) {
        setMapsKey(k);
        setKeyLoading(false);
      }
    });
    const onGmpErr = () => {
      if (active) setGmpError(true);
    };
    window.addEventListener('gmp-quota-exceeded', onGmpErr);
    window.addEventListener('gmp-map-error', onGmpErr);
    return () => {
      active = false;
      window.removeEventListener('gmp-quota-exceeded', onGmpErr);
      window.removeEventListener('gmp-map-error', onGmpErr);
    };
  }, []);

  useEffect(() => {
    const onDocDown = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocDown);
    return () => document.removeEventListener('mousedown', onDocDown);
  }, []);

  useEffect(() => {
    kcWin.openMapPicker = (incoming: MapPickerOptions) => {
      setOpts(incoming);
      const init = incoming.initialLoc;
      const startCoords = getLocationCoords(init);
      setPinPos({ lat: startCoords.lat, lng: startCoords.lng });
      setZoomTarget(startCoords.precision === 'gps' ? 14 : 12);
      setResolvedLoc(init || {});
      setSuggestions([]);
      setSearchPins([]);
      setSelectedSearchId(null);
      setDropdownOpen(false);
      const preQuery = [init?.school, init?.street, init?.mahalla, init?.city, init?.district, init?.region]
        .filter(Boolean)
        .join(', ');
      setSearchText(preQuery);
      setStatusMsg(
        preQuery
          ? 'Qidiruv natijasini tekshiring yoki xaritadan aniq nuqtani bosing.'
          : '⏳ Joriy joylashuvingiz aniqlanmoqda...'
      );
      if (typeof init?.lat !== 'number' || typeof init?.lng !== 'number') {
        setAutoGpsSeq((n) => n + 1);
      }
    };
    return () => {
      delete kcWin.openMapPicker;
    };
  }, [kcWin]);

  // Debounced Yandex-style multi-point search as user types
  useEffect(() => {
    if (!opts) return;
    const q = searchText.trim();
    if (q.length < 2) {
      setSuggestions([]);
      setDropdownOpen(false);
      return;
    }
    const seq = ++suggestSeqRef.current;
    const timer = window.setTimeout(async () => {
      const list = await searchMapPlaces({
        query: q,
        lat: pinPos.lat,
        lng: pinPos.lng,
        limit: 5,
      });
      if (suggestSeqRef.current !== seq) return;
      setSuggestions(list);
      if (list.length > 0) {
        setSearchPins(list);
        setDropdownOpen(true);
      }
    }, 280);
    return () => window.clearTimeout(timer);
  }, [opts, searchText, pinPos.lat, pinPos.lng]);

  const pickCoords = useCallback(async (lat: number, lng: number) => {
    setPinPos({ lat, lng });
    setSelectedSearchId(null);
    setBusy(true);
    setStatusMsg('⏳ Tanlangan nuqta manzili aniqlanmoqda...');
    try {
      const rev = await reverseGeocodeCoords(lat, lng);
      setResolvedLoc((prev) => ({
        ...prev,
        region: rev.region || prev.region || '',
        district: rev.district || prev.district || '',
        city: rev.city || prev.city || '',
        mahalla: rev.mahalla || prev.mahalla || '',
        street: rev.street || prev.street || '',
        formattedAddress: rev.formattedAddress || '',
        lat,
        lng,
      }));
      setStatusMsg(
        '✅ Tanlandi: ' +
          (rev.formattedAddress || `${lat.toFixed(5)}, ${lng.toFixed(5)}`)
      );
    } catch {
      setResolvedLoc((prev) => ({ ...prev, lat, lng }));
      setStatusMsg(`✅ Nuqta belgilandi: ${lat.toFixed(5)}, ${lng.toFixed(5)}`);
    } finally {
      setBusy(false);
    }
  }, []);

  const useGpsHere = useCallback(
    async (silent = false) => {
      if (!navigator.geolocation) {
        if (!silent) setStatusMsg('⚠️ Brauzeringizda GPS aniqlash mavjud emas.');
        return;
      }
      setBusy(true);
      if (!silent) setStatusMsg('⏳ GPS orqali joriy joylashuv olinmoqda...');
      try {
        const pos = await getBestGeoPosition();
        setZoomTarget(15);
        await pickCoords(pos.coords.latitude, pos.coords.longitude);
      } catch (err: unknown) {
        setBusy(false);
        if (!silent) {
          const code = (err as { code?: number } | null)?.code;
          setStatusMsg(
            code === 1
              ? '⚠️ GPS ruxsati berilmadi. Xaritadan qo‘lda tanlang.'
              : '⚠️ GPS aniqlanmadi. Xarita ustidan qo‘lda bosing.'
          );
        } else {
          setStatusMsg('Xaritadan aniq joylashuvni bosing yoki yuqoridan qidiring.');
        }
      }
    },
    [pickCoords]
  );

  useEffect(() => {
    if (autoGpsSeq > 0 && opts) {
      void useGpsHere(true);
    }
  }, [autoGpsSeq, opts, useGpsHere]);

  const osmMarkers: OsmMarkerItem[] = useMemo(() => {
    const list: OsmMarkerItem[] = searchPins.map((p, idx) => ({
      id: `sp:${p.id}`,
      lat: p.lat,
      lng: p.lng,
      title: `${idx + 1}. ${p.name}`,
      locText: p.formattedAddress,
      color: selectedSearchId === p.id ? '#f59e0b' : '#ef4444',
      badge: String(idx + 1),
    }));
    list.push({
      id: 'picked-point',
      lat: pinPos.lat,
      lng: pinPos.lng,
      title: resolvedLoc.formattedAddress || 'Tanlangan nuqta',
      color: '#7c3aed',
      scale: 1.2,
    });
    return list;
  }, [searchPins, selectedSearchId, pinPos.lat, pinPos.lng, resolvedLoc.formattedAddress]);

  const fitPoints = useMemo(
    () => searchPins.map((p) => ({ lat: p.lat, lng: p.lng })),
    [searchPins]
  );

  if (!opts) return null;

  const close = () => setOpts(null);

  const chooseCandidate = async (place: MapPlaceCandidate) => {
    setDropdownOpen(false);
    setSelectedSearchId(place.id);
    setPinPos({ lat: place.lat, lng: place.lng });
    setZoomTarget(15);
    setSearchText(place.name);
    setResolvedLoc((prev) => ({
      ...prev,
      region: place.region || prev.region || '',
      district: place.district || prev.district || '',
      city: place.city || prev.city || '',
      mahalla: place.mahalla || prev.mahalla || '',
      street: place.street || prev.street || '',
      lat: place.lat,
      lng: place.lng,
      formattedAddress: place.formattedAddress || place.name,
    }));
    setStatusMsg('✅ Tanlandi: ' + (place.formattedAddress || place.name));
    if (!place.region || !place.district) {
      try {
        const rev = await reverseGeocodeCoords(place.lat, place.lng);
        setResolvedLoc((prev) => ({
          ...prev,
          region: rev.region || prev.region || '',
          district: rev.district || prev.district || '',
          city: rev.city || prev.city || '',
          mahalla: rev.mahalla || prev.mahalla || '',
          street: rev.street || prev.street || '',
          lat: place.lat,
          lng: place.lng,
          formattedAddress: place.formattedAddress || rev.formattedAddress || place.name,
        }));
      } catch {
        // ignore
      }
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchText.trim();
    if (!q) return;
    setDropdownOpen(false);
    setBusy(true);
    setStatusMsg('⏳ Manzil bo‘yicha nuqtalar qidirilmoqda...');
    try {
      const list = await searchMapPlaces({
        query: q,
        lat: pinPos.lat,
        lng: pinPos.lng,
        limit: 5,
      });
      if (!list.length) {
        setStatusMsg('⚠️ Manzil topilmadi. Xarita ustidan qo‘lda bosing.');
        return;
      }
      setSearchPins(list);
      setSuggestions(list);
      setSelectedSearchId(list[0].id);
      setPinPos({ lat: list[0].lat, lng: list[0].lng });
      if (list.length > 1) {
        setFitSeq((s) => s + 1);
        setStatusMsg(`✅ ${list.length} ta mos nuqta topildi — keraklisini bosing.`);
      } else {
        setZoomTarget(15);
        await chooseCandidate(list[0]);
      }
    } catch (err: unknown) {
      setStatusMsg(
        '⚠️ ' +
          (err instanceof Error
            ? err.message
            : 'Manzil xaritadan topilmadi. Xarita ustidan qo‘lda bosing.')
      );
    } finally {
      setBusy(false);
    }
  };

  const confirm = () => {
    opts.onSelect({
      ...resolvedLoc,
      lat: pinPos.lat,
      lng: pinPos.lng,
    });
    close();
  };

  return (
    <div
      className="auth-overlay"
      style={{ zIndex: 9600 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <section
        className="auth-box"
        style={{ maxWidth: 680, width: '95vw', textAlign: 'left' }}
      >
        <button
          className="auth-close"
          type="button"
          onClick={close}
          aria-label="Yopish"
        >
          <X size={18} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <MapPin size={20} style={{ color: 'var(--cyan)' }} />
          <h2 style={{ margin: 0, fontSize: 18 }}>Xaritadan joylashuvni tanlash</h2>
        </div>

        <form ref={searchWrapRef} onSubmit={handleSearch} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8, position: 'relative' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <Search
              size={15}
              style={{
                position: 'absolute',
                left: 11,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--muted)',
              }}
            />
            <input
              type="text"
              value={searchText}
              onFocus={() => {
                if (suggestions.length > 0) setDropdownOpen(true);
              }}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Manzil, mahalla yoki maktab yozing (4–5 ta nuqta chiqadi)..."
              style={{ width: '100%', paddingLeft: 32, paddingRight: searchText ? 30 : 12 }}
            />
            {searchText && (
              <button
                type="button"
                onClick={() => {
                  setSearchText('');
                  setSuggestions([]);
                  setSearchPins([]);
                  setSelectedSearchId(null);
                  setDropdownOpen(false);
                }}
                aria-label="Tozalash"
                style={{
                  position: 'absolute',
                  right: 7,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  border: 0,
                  background: 'transparent',
                  color: 'var(--muted)',
                  cursor: 'pointer',
                  padding: 3,
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <X size={14} />
              </button>
            )}

            {dropdownOpen && suggestions.length > 0 && (
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: 'calc(100% + 5px)',
                  zIndex: 50,
                  background: 'var(--panel)',
                  border: '1px solid var(--line)',
                  borderRadius: 12,
                  boxShadow: '0 18px 40px rgba(0,0,0,0.48)',
                  overflow: 'hidden',
                  maxHeight: 240,
                  overflowY: 'auto',
                }}
              >
                {suggestions.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => void chooseCandidate(item)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '8px 10px',
                      border: 0,
                      borderBottom: idx < suggestions.length - 1 ? '1px solid var(--line)' : 0,
                      background: selectedSearchId === item.id ? 'rgba(239,68,68,0.12)' : 'transparent',
                      color: 'var(--text)',
                      textAlign: 'left',
                      cursor: 'pointer',
                      font: 'inherit',
                    }}
                  >
                    <span
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: 999,
                        background: '#ef4444',
                        color: '#fff',
                        fontWeight: 800,
                        fontSize: 11.5,
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {idx + 1}
                    </span>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {item.formattedAddress}
                      </div>
                    </div>
                    {typeof item.distanceKm === 'number' && (
                      <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--cyan)', flexShrink: 0 }}>
                        {item.distanceKm} km
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button type="submit" className="btn secondary" disabled={busy}>
            Qidirish
          </button>
          <button
            type="button"
            className="btn secondary"
            onClick={() => useGpsHere(false)}
            disabled={busy}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <Navigation size={14} /> GPS
          </button>
        </form>

        {searchPins.length > 0 && (
          <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginBottom: 8 }}>
            {searchPins.map((p, idx) => {
              const active = selectedSearchId === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => void chooseCandidate(p)}
                  style={{
                    border: active ? '1px solid #f59e0b' : '1px solid var(--line)',
                    background: active ? 'rgba(245,158,11,0.18)' : 'rgba(255,255,255,0.05)',
                    color: 'var(--text)',
                    borderRadius: 999,
                    padding: '3px 9px',
                    fontSize: 11.5,
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <span
                    style={{
                      width: 16,
                      height: 16,
                      borderRadius: 999,
                      background: active ? '#f59e0b' : '#ef4444',
                      color: '#fff',
                      fontSize: 10,
                      fontWeight: 800,
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    {idx + 1}
                  </span>
                  <span>{p.name}</span>
                </button>
              );
            })}
          </div>
        )}

        <div
          style={{
            height: 330,
            borderRadius: 14,
            overflow: 'hidden',
            border: '1px solid var(--line)',
            background: 'var(--panel)',
          }}
        >
          {keyLoading ? (
            <div className="kc-nearby-placeholder" style={{ height: 330 }}>
              Xarita yuklanmoqda...
            </div>
          ) : !mapsKey || gmpError ? (
            <OsmFallbackMap
              center={pinPos}
              zoom={zoomTarget}
              height={330}
              markers={osmMarkers}
              selectedMarkerId={selectedSearchId ? `sp:${selectedSearchId}` : 'picked-point'}
              fitPoints={fitPoints}
              fitSeq={fitSeq}
              onMarkerClick={(id) => {
                if (id.startsWith('sp:')) {
                  const found = searchPins.find((x) => x.id === id.slice(3));
                  if (found) void chooseCandidate(found);
                }
              }}
              onMapClick={(lat, lng) => pickCoords(lat, lng)}
            />
          ) : (
            <APIProvider apiKey={mapsKey} language="uz" region="UZ" onError={() => setGmpError(true)}>
              <GoogleMap
                mapId="DEMO_MAP_ID"
                internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                defaultCenter={pinPos}
                defaultZoom={zoomTarget}
                gestureHandling="greedy"
                style={{ width: '100%', height: '100%' }}
                onClick={(ev) => {
                  const latLng = ev.detail?.latLng;
                  if (latLng) {
                    pickCoords(latLng.lat, latLng.lng);
                  }
                }}
              >
                <PickerViewport
                  center={pinPos}
                  zoomLevel={zoomTarget}
                  fitPoints={fitPoints}
                  fitSeq={fitSeq}
                />
                {searchPins.map((p, idx) => {
                  const active = selectedSearchId === p.id;
                  return (
                    <AdvancedMarker
                      key={`pk_${p.id}`}
                      position={{ lat: p.lat, lng: p.lng }}
                      title={`${idx + 1}. ${p.name}`}
                      onClick={() => void chooseCandidate(p)}
                    >
                      <div
                        style={{
                          width: active ? 34 : 28,
                          height: active ? 34 : 28,
                          borderRadius: '50%',
                          background: active ? '#f59e0b' : '#ef4444',
                          color: '#ffffff',
                          border: '2.5px solid #ffffff',
                          boxShadow: '0 4px 12px rgba(0,0,0,0.45)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 800,
                          fontSize: active ? 14 : 12,
                        }}
                      >
                        {idx + 1}
                      </div>
                    </AdvancedMarker>
                  );
                })}
                <AdvancedMarker position={pinPos} title="Tanlangan nuqta">
                  <Pin background="#7c3aed" borderColor="#ffffff" glyphColor="#ffffff" />
                </AdvancedMarker>
              </GoogleMap>
            </APIProvider>
          )}
        </div>

        <p style={{ margin: '10px 0', fontSize: 12.5, color: 'var(--muted)' }}>
          {statusMsg}
        </p>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <button type="button" className="btn secondary" onClick={close}>
            Bekor qilish
          </button>
          <button type="button" className="btn primary" onClick={confirm} disabled={busy}>
            ✅ Shu nuqtani saqlash
          </button>
        </div>
      </section>
    </div>
  );
};
