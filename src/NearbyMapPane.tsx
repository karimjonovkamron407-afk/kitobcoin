import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useMap,
} from '@vis.gl/react-google-maps';
import {
  MapPin,
  Navigation,
  RefreshCw,
  MessageCircle,
  BookOpen,
  School,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  type LegacyBook,
  type MapPlaceCandidate,
  type OwnerLocation,
  fetchMapsApiKey,
  formatLocationLine,
  getBestGeoPosition,
  getLocationCoords,
  hasRealLocation,
  haversineKm,
  reverseGeocodeCoords,
  searchMapPlaces,
  sameLocationText,
} from './locationUtils';
import { OsmFallbackMap, type OsmMarkerItem } from './OsmFallbackMap';

interface BookWithDistance {
  book: LegacyBook;
  lat: number;
  lng: number;
  distanceKm: number;
  locText: string;
}

const MapViewportController: React.FC<{
  center: { lat: number; lng: number };
  selectedPos: { lat: number; lng: number } | null;
  hasGpsFix: boolean;
  fitPoints: Array<{ lat: number; lng: number }>;
  fitSeq: number;
}> = ({ center, selectedPos, hasGpsFix, fitPoints, fitSeq }) => {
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
        map.fitBounds(bounds as unknown as Parameters<typeof map.fitBounds>[0], 46);
        return;
      } catch {
        // fall through
      }
    }

    if (selectedPos) {
      map.panTo(selectedPos);
      map.setZoom(15);
    } else {
      map.setCenter(center);
      if (hasGpsFix) {
        map.setZoom(14);
      }
    }
  }, [map, center, selectedPos, hasGpsFix, fitPoints, fitSeq]);
  return null;
};

interface KcWin {
  visibleBooks?: () => LegacyBook[];
  kitobCoinCurrentUser?: { uid: string; displayName?: string } | null;
  kitobCoinProfile?: {
    uid?: string;
    nickname?: string;
    ownerLocation?: OwnerLocation | null;
  } | null;
  openExchange?: (id: string) => void;
  openBook?: (id: string) => void;
  startChatWith?: (uid: string, nick: string) => void;
  __kcRefreshNearby?: () => void;
}

export const NearbyMapPane: React.FC = () => {
  const kcWin = window as unknown as KcWin;

  const [books, setBooks] = useState<LegacyBook[]>(() =>
    typeof kcWin.visibleBooks === 'function' ? kcWin.visibleBooks() : []
  );
  const [profileLoc, setProfileLoc] = useState<OwnerLocation | null>(
    () => kcWin.kitobCoinProfile?.ownerLocation || null
  );
  const [myUid, setMyUid] = useState<string>(
    () => kcWin.kitobCoinCurrentUser?.uid || ''
  );

  const [mapsKey, setMapsKey] = useState<string>('');
  const [keyLoading, setKeyLoading] = useState(true);
  const [gmpError, setGmpError] = useState(false);
  const mapBoxRef = useRef<HTMLDivElement | null>(null);
  const [paneVisible, setPaneVisible] = useState(false);

  useEffect(() => {
    const el = mapBoxRef.current;
    if (!el) return;
    const check = () => {
      if (el.offsetWidth > 0 && el.offsetHeight > 0) {
        setPaneVisible(true);
      }
    };
    check();
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(check);
      ro.observe(el);
    }
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('resize', check);
      if (ro) ro.disconnect();
    };
  }, []);

  const syncFromWindow = useCallback(() => {
    if (typeof kcWin.visibleBooks === 'function') {
      setBooks([...kcWin.visibleBooks()]);
    }
    setProfileLoc(kcWin.kitobCoinProfile?.ownerLocation || null);
    setMyUid(kcWin.kitobCoinCurrentUser?.uid || '');
  }, [kcWin]);

  useEffect(() => {
    syncFromWindow();
    kcWin.__kcRefreshNearby = syncFromWindow;
    window.addEventListener('kitobcoin-books-updated', syncFromWindow);
    window.addEventListener('kitobcoin-auth-updated', syncFromWindow);
    return () => {
      window.removeEventListener('kitobcoin-books-updated', syncFromWindow);
      window.removeEventListener('kitobcoin-auth-updated', syncFromWindow);
    };
  }, [kcWin, syncFromWindow]);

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

  const defaultCenter = useMemo(() => {
    const c = getLocationCoords(profileLoc);
    return { lat: c.lat, lng: c.lng };
  }, [profileLoc]);

  const [userPos, setUserPos] = useState<{ lat: number; lng: number }>(defaultCenter);
  const [hasGpsFix, setHasGpsFix] = useState<boolean>(false);
  const [posLabel, setPosLabel] = useState<string>(() => {
    const line = formatLocationLine(profileLoc);
    return line || 'GPS yoki manzilingizni kiriting';
  });
  const [addressQuery, setAddressQuery] = useState('');
  const [suggestions, setSuggestions] = useState<MapPlaceCandidate[]>([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchPins, setSearchPins] = useState<MapPlaceCandidate[]>([]);
  const [selectedSearchId, setSelectedSearchId] = useState<string | null>(null);
  const [fitSeq, setFitSeq] = useState(0);
  const [locating, setLocating] = useState(false);
  const [locError, setLocError] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const searchWrapRef = useRef<HTMLFormElement | null>(null);
  const suggestSeqRef = useRef(0);

  useEffect(() => {
    if (!hasGpsFix) {
      setUserPos(defaultCenter);
    }
    const line = formatLocationLine(profileLoc);
    if (line && !hasGpsFix) setPosLabel(line);
  }, [defaultCenter, profileLoc, hasGpsFix]);

  // Close live suggestion dropdown when clicking outside
  useEffect(() => {
    const onDocDown = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocDown);
    return () => document.removeEventListener('mousedown', onDocDown);
  }, []);

  // Debounced Yandex-style live suggestions (4-6 points as user types)
  useEffect(() => {
    const q = addressQuery.trim();
    if (q.length < 2) {
      setSuggestions([]);
      setDropdownOpen(false);
      return;
    }
    const seq = ++suggestSeqRef.current;
    const timer = window.setTimeout(async () => {
      const list = await searchMapPlaces({
        query: q,
        lat: userPos.lat,
        lng: userPos.lng,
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
  }, [addressQuery, userPos.lat, userPos.lng]);

  // Only include books that actually have a real ownerLocation (no guessed Chilonzor fake addresses!)
  const nearbyList: BookWithDistance[] = useMemo(() => {
    const candidates = books.filter(
      (b) =>
        b &&
        b.approved === true &&
        !b.exchanged &&
        (!myUid || b.ownerUid !== myUid) &&
        hasRealLocation(b.ownerLocation)
    );

    const idHash = (s: string) => {
      let h = 0;
      for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
      return Math.abs(h);
    };

    const userHasExact = hasGpsFix || (typeof profileLoc?.lat === 'number' && typeof profileLoc?.lng === 'number');
    const seenCoordBuckets = new Map<string, number>();

    return candidates
      .map((book) => {
        const loc = book.ownerLocation!;
        const resolved = getLocationCoords(loc);
        const baseLat = resolved.lat;
        const baseLng = resolved.lng;

        let distanceKm = haversineKm(userPos.lat, userPos.lng, baseLat, baseLng);
        if (!hasGpsFix && sameLocationText(profileLoc, loc)) {
          if (!userHasExact || resolved.precision !== 'gps' || distanceKm < 1.5) {
            distanceKm = 0;
          }
        }

        const bucketKey = `${baseLat.toFixed(4)},${baseLng.toFixed(4)}`;
        const countInBucket = seenCoordBuckets.get(bucketKey) || 0;
        seenCoordBuckets.set(bucketKey, countInBucket + 1);
        let lat = baseLat;
        let lng = baseLng;
        if (countInBucket > 0) {
          const h = idHash(book.id || book.title || 'bk');
          const angle = ((h % 360) * Math.PI) / 180;
          const radius = 0.00025 * Math.min(countInBucket, 6);
          lat = baseLat + Math.sin(angle) * radius;
          lng = baseLng + Math.cos(angle) * radius;
        }

        return {
          book,
          lat,
          lng,
          distanceKm,
          locText: formatLocationLine(loc),
        };
      })
      .sort((a, b) => a.distanceKm - b.distanceKm);
  }, [books, myUid, userPos, profileLoc, hasGpsFix]);

  const osmMarkers: OsmMarkerItem[] = useMemo(() => {
    const bookMarkers: OsmMarkerItem[] = nearbyList.map((item, idx) => ({
      id: item.book.id,
      lat: item.lat,
      lng: item.lng,
      title: item.book.title,
      ownerNick: item.book.ownerNick || 'Kitobxon',
      distanceKm: item.distanceKm,
      locText: item.locText,
      color: selectedId === item.book.id ? '#f59e0b' : idx === 0 ? '#10b981' : '#7c3aed',
      scale: idx === 0 || selectedId === item.book.id ? 1.2 : 1,
    }));

    const placeMarkers: OsmMarkerItem[] = searchPins.map((p, idx) => ({
      id: `sp:${p.id}`,
      lat: p.lat,
      lng: p.lng,
      title: `${idx + 1}. ${p.name}`,
      locText: p.formattedAddress,
      distanceKm: p.distanceKm,
      color: selectedSearchId === p.id ? '#f59e0b' : '#ef4444',
      badge: String(idx + 1),
    }));

    return [...bookMarkers, ...placeMarkers];
  }, [nearbyList, selectedId, searchPins, selectedSearchId]);

  const nearest = nearbyList[0] || null;
  const selectedItem = nearbyList.find((x) => x.book.id === selectedId) || null;
  const selectedSearchItem = searchPins.find((x) => x.id === selectedSearchId) || null;
  const activeSelectedOsmId = selectedId || (selectedSearchId ? `sp:${selectedSearchId}` : null);
  const totalVisible = books.filter((b) => b.approved === true && !b.exchanged && (!myUid || b.ownerUid !== myUid)).length;
  const withoutLocationCount = Math.max(0, totalVisible - nearbyList.length);

  const autoGpsTriedRef = useRef(false);

  const detectCurrentLocation = useCallback(async (silent = false) => {
    if (!silent) setLocError('');
    if (!navigator.geolocation) {
      if (!silent) setLocError('Brauzeringizda GPS aniqlash mavjud emas.');
      return;
    }
    setLocating(true);
    try {
      const pos = await getBestGeoPosition();
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      setHasGpsFix(true);
      setSelectedId(null);
      setSelectedSearchId(null);
      setUserPos({ lat, lng });
      try {
        const rev = await reverseGeocodeCoords(lat, lng);
        setPosLabel(
          rev.formattedAddress || `GPS nuqta (${lat.toFixed(4)}, ${lng.toFixed(4)})`
        );
      } catch {
        setPosLabel(`GPS nuqta (${lat.toFixed(4)}, ${lng.toFixed(4)})`);
      }
    } catch (err: unknown) {
      if (!silent) {
        const code = (err as { code?: number } | null)?.code;
        setLocError(
          code === 1
            ? 'GPS ruxsati berilmadi. Brauzer manzil satridan Joylashuv (Location) ruxsatini yoqing yoki manzilni yozib qidiring.'
            : 'GPS hozircha ishlamadi. Yuqoridagi maydonga tuman/manzilni yozib qidiring.'
        );
      }
    } finally {
      setLocating(false);
    }
  }, []);

  useEffect(() => {
    if (paneVisible && !hasGpsFix && !autoGpsTriedRef.current) {
      autoGpsTriedRef.current = true;
      void detectCurrentLocation(true);
    }
  }, [paneVisible, hasGpsFix, detectCurrentLocation]);

  const chooseCandidatePlace = (place: MapPlaceCandidate) => {
    setDropdownOpen(false);
    setSelectedId(null);
    setSelectedSearchId(place.id);
    setAddressQuery(place.name);
    setUserPos({ lat: place.lat, lng: place.lng });
    setPosLabel(place.formattedAddress || place.name);
    setHasGpsFix(true);
  };

  const clearSearchPins = () => {
    setAddressQuery('');
    setSuggestions([]);
    setSearchPins([]);
    setSelectedSearchId(null);
    setDropdownOpen(false);
  };

  const handleSearchAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = addressQuery.trim();
    if (!q) return;
    setLocError('');
    setDropdownOpen(false);
    setLocating(true);
    try {
      const list = await searchMapPlaces({
        query: q,
        lat: userPos.lat,
        lng: userPos.lng,
        limit: 5,
      });
      if (!list.length) {
        setLocError('Kiritilgan manzil bo‘yicha nuqta topilmadi. Boshqa nom bilan urinib ko‘ring.');
        return;
      }
      setSearchPins(list);
      setSuggestions(list);
      setSelectedId(null);
      setSelectedSearchId(list[0].id);
      if (list.length === 1) {
        setUserPos({ lat: list[0].lat, lng: list[0].lng });
        setPosLabel(list[0].formattedAddress || list[0].name);
      } else {
        setFitSeq((s) => s + 1);
      }
    } catch (err: unknown) {
      setLocError(
        err instanceof Error ? err.message : 'Manzilni xaritadan topib bo‘lmadi.'
      );
    } finally {
      setLocating(false);
    }
  };

  const fitPoints = useMemo(
    () => searchPins.map((p) => ({ lat: p.lat, lng: p.lng })),
    [searchPins]
  );

  const selectedPos = selectedItem
    ? { lat: selectedItem.lat, lng: selectedItem.lng }
    : selectedSearchItem
      ? { lat: selectedSearchItem.lat, lng: selectedSearchItem.lng }
      : null;

  return (
    <div className="kc-nearby-wrap">
      <div className="card kc-nearby-head">
        <div className="kc-nearby-head-top">
          <div>
            <h2 className="kc-nearby-title">
              <MapPin size={18} style={{ color: 'var(--cyan)' }} />
              <span>Menga eng yaqin nuqta (Xarita)</span>
            </h2>
            <p className="kc-nearby-sub">
              Joriy nuqtangiz: <b>{posLabel}</b>
            </p>
          </div>
          <button
            type="button"
            className="btn primary"
            onClick={() => detectCurrentLocation(false)}
            disabled={locating}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
          >
            {locating ? <RefreshCw size={16} className="kc-spin" /> : <Navigation size={16} />}
            <span>Lokatsiyamni aniqlash</span>
          </button>
        </div>

        <form ref={searchWrapRef} onSubmit={handleSearchAddress} className="kc-nearby-search" style={{ position: 'relative' }}>
          <div className="kc-nearby-input-wrap" style={{ position: 'relative' }}>
            <Search size={16} className="kc-nearby-search-ic" />
            <input
              type="text"
              value={addressQuery}
              onFocus={() => {
                if (suggestions.length > 0) setDropdownOpen(true);
              }}
              onChange={(e) => setAddressQuery(e.target.value)}
              placeholder="Manzil, mahalla, ko‘cha yoki maktab yozing (4–5 ta nuqta chiqadi)..."
              style={addressQuery ? { paddingRight: 34 } : undefined}
            />
            {addressQuery && (
              <button
                type="button"
                onClick={clearSearchPins}
                aria-label="Tozalash"
                style={{
                  position: 'absolute',
                  right: 8,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  border: 0,
                  background: 'transparent',
                  color: 'var(--muted)',
                  cursor: 'pointer',
                  padding: 4,
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <X size={15} />
              </button>
            )}

            {dropdownOpen && suggestions.length > 0 && (
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: 'calc(100% + 6px)',
                  zIndex: 40,
                  background: 'var(--panel)',
                  border: '1px solid var(--line)',
                  borderRadius: 14,
                  boxShadow: '0 18px 40px rgba(0,0,0,0.42)',
                  overflow: 'hidden',
                  maxHeight: 290,
                  overflowY: 'auto',
                }}
              >
                {suggestions.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => chooseCandidatePlace(item)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '10px 12px',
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
                        width: 24,
                        height: 24,
                        borderRadius: 999,
                        background: '#ef4444',
                        color: '#fff',
                        fontWeight: 800,
                        fontSize: 12,
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {idx + 1}
                    </span>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 13.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: 11.5, color: 'var(--muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {item.formattedAddress}
                      </div>
                    </div>
                    {typeof item.distanceKm === 'number' && (
                      <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--cyan)', flexShrink: 0 }}>
                        {item.distanceKm} km
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button type="submit" className="btn secondary" disabled={locating}>
            Xaritadan topish
          </button>
        </form>

        {searchPins.length > 0 && (
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 600 }}>
              Topilgan nuqtalar ({searchPins.length}):
            </span>
            {searchPins.map((p, idx) => {
              const active = selectedSearchId === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => chooseCandidatePlace(p)}
                  style={{
                    border: active ? '1px solid #f59e0b' : '1px solid var(--line)',
                    background: active ? 'rgba(245,158,11,0.18)' : 'rgba(255,255,255,0.05)',
                    color: 'var(--text)',
                    borderRadius: 999,
                    padding: '4px 10px',
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                  }}
                >
                  <span
                    style={{
                      width: 17,
                      height: 17,
                      borderRadius: 999,
                      background: active ? '#f59e0b' : '#ef4444',
                      color: '#fff',
                      fontSize: 10.5,
                      fontWeight: 800,
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    {idx + 1}
                  </span>
                  <span>{p.name}</span>
                  {typeof p.distanceKm === 'number' && (
                    <span style={{ color: 'var(--muted)', fontSize: 11 }}>{p.distanceKm} km</span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={clearSearchPins}
              style={{
                border: 0,
                background: 'transparent',
                color: 'var(--muted)',
                fontSize: 12,
                cursor: 'pointer',
                textDecoration: 'underline',
              }}
            >
              Tozalash
            </button>
          </div>
        )}

        {locError && <div className="kc-nearby-warn">{locError}</div>}
      </div>

      {nearest && (
        <div className="card kc-nearest-banner">
          <div className="kc-nearest-info">
            <span className="kc-nearest-tag">
              <Sparkles size={13} /> SIZGA ENG YAQIN ODAM · {nearest.distanceKm} km uzoqlikda
            </span>
            <div className="kc-nearest-name">
              <strong>{nearest.book.ownerNick || 'Kitobxon'}</strong> — «{nearest.book.title}» ({nearest.book.author})
            </div>
            <p className="kc-nearest-loc">
              <School size={14} style={{ flexShrink: 0, color: 'var(--purple)' }} />
              <span>{nearest.locText}</span>
            </p>
          </div>
          <div className="kc-nearest-actions">
            <button
              type="button"
              className="btn primary"
              onClick={() => kcWin.openExchange?.(nearest.book.id)}
            >
              🔄 Shu odam bilan almashish
            </button>
            {nearest.book.ownerUid && kcWin.startChatWith && (
              <button
                type="button"
                className="btn secondary"
                onClick={() =>
                  kcWin.startChatWith?.(nearest.book.ownerUid!, nearest.book.ownerNick || '')
                }
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              >
                <MessageCircle size={15} /> Yozish
              </button>
            )}
            <button
              type="button"
              className="btn secondary"
              onClick={() => {
                setSelectedSearchId(null);
                setSelectedId(nearest.book.id);
              }}
            >
              📍 Xaritada ko‘rish
            </button>
          </div>
        </div>
      )}

      <div className="kc-nearby-grid">
        <div className="kc-nearby-map-box" ref={mapBoxRef} style={{ position: 'relative' }}>
          <button
            type="button"
            onClick={() => detectCurrentLocation(false)}
            title="Hozirgi joylashuvimga qaytish"
            style={{
              position: 'absolute',
              right: 12,
              bottom: 18,
              zIndex: 15,
              border: '1px solid var(--line)',
              borderRadius: 999,
              background: 'var(--panel)',
              color: 'var(--text)',
              boxShadow: '0 6px 20px rgba(0,0,0,0.35)',
              padding: '8px 12px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 12.5,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            <Navigation size={14} style={{ color: '#3b82f6' }} />
            <span>Men</span>
          </button>

          {keyLoading || !paneVisible ? (
            <div className="kc-nearby-placeholder">Xarita yuklanmoqda...</div>
          ) : !mapsKey || gmpError ? (
            <div style={{ width: '100%', height: '450px' }}>
              <OsmFallbackMap
                center={userPos}
                zoom={hasGpsFix ? 14 : 11}
                height={450}
                userPos={userPos}
                selectedMarkerId={activeSelectedOsmId}
                markers={osmMarkers}
                fitPoints={fitPoints}
                fitSeq={fitSeq}
                onMarkerClick={(id) => {
                  if (id.startsWith('sp:')) {
                    const pid = id.slice(3);
                    const found = searchPins.find((x) => x.id === pid);
                    if (found) chooseCandidatePlace(found);
                  } else {
                    setSelectedSearchId(null);
                    setSelectedId(id);
                  }
                }}
                onActionExchange={(id) => kcWin.openExchange?.(id)}
                onActionDetail={(id) => kcWin.openBook?.(id)}
              />
            </div>
          ) : (
            <div style={{ width: '100%', height: '450px' }}>
              <APIProvider apiKey={mapsKey} language="uz" region="UZ" onError={() => setGmpError(true)}>
                <GoogleMap
                  mapId="DEMO_MAP_ID"
                  internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                  defaultCenter={userPos}
                  defaultZoom={hasGpsFix ? 14 : 11}
                  gestureHandling="greedy"
                  disableDefaultUI={false}
                  style={{ width: '100%', height: '100%' }}
                >
                  <MapViewportController
                    center={userPos}
                    selectedPos={selectedPos}
                    hasGpsFix={hasGpsFix}
                    fitPoints={fitPoints}
                    fitSeq={fitSeq}
                  />
                  <AdvancedMarker position={userPos} title="Sizning joylashuvingiz">
                    <div
                      style={{
                        position: 'relative',
                        width: 28,
                        height: 28,
                        display: 'grid',
                        placeItems: 'center',
                      }}
                    >
                      <span
                        style={{
                          position: 'absolute',
                          inset: 0,
                          borderRadius: '50%',
                          background: 'rgba(37, 99, 235, 0.25)',
                          border: '1px solid rgba(59, 130, 246, 0.5)',
                        }}
                      />
                      <span
                        style={{
                          width: 14,
                          height: 14,
                          borderRadius: '50%',
                          background: '#2563eb',
                          border: '2.5px solid #ffffff',
                          boxShadow: '0 2px 6px rgba(0,0,0,0.45)',
                        }}
                      />
                    </div>
                  </AdvancedMarker>

                  {searchPins.map((p, idx) => {
                    const isSel = selectedSearchId === p.id;
                    return (
                      <AdvancedMarker
                        key={`search_${p.id}`}
                        position={{ lat: p.lat, lng: p.lng }}
                        title={`${idx + 1}. ${p.name}`}
                        onClick={() => chooseCandidatePlace(p)}
                      >
                        <div
                          style={{
                            width: isSel ? 34 : 28,
                            height: isSel ? 34 : 28,
                            borderRadius: '50%',
                            background: isSel ? '#f59e0b' : '#ef4444',
                            color: '#ffffff',
                            border: '2.5px solid #ffffff',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.45)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 800,
                            fontSize: isSel ? 14 : 12,
                          }}
                        >
                          {idx + 1}
                        </div>
                      </AdvancedMarker>
                    );
                  })}

                  {nearbyList.map((item, idx) => {
                    const isNearest = idx === 0;
                    const isSelected = selectedId === item.book.id;
                    return (
                      <AdvancedMarker
                        key={item.book.id}
                        position={{ lat: item.lat, lng: item.lng }}
                        title={`${item.book.title} — ${item.book.ownerNick || 'Kitobxon'}`}
                        onClick={() => {
                          setSelectedSearchId(null);
                          setSelectedId(item.book.id);
                        }}
                      >
                        <Pin
                          background={isSelected ? '#f59e0b' : isNearest ? '#10b981' : '#7c3aed'}
                          borderColor="#ffffff"
                          glyphColor="#ffffff"
                          scale={isNearest || isSelected ? 1.2 : 1}
                        />
                      </AdvancedMarker>
                    );
                  })}

                  {selectedSearchItem && !selectedItem && (
                    <InfoWindow
                      position={{ lat: selectedSearchItem.lat, lng: selectedSearchItem.lng }}
                      onCloseClick={() => setSelectedSearchId(null)}
                    >
                      <div style={{ maxWidth: 230, color: '#0f172a', fontSize: 13 }}>
                        <div style={{ fontWeight: 800, fontSize: 14 }}>{selectedSearchItem.name}</div>
                        <div style={{ fontSize: 12, color: '#475569', marginTop: 3 }}>
                          {selectedSearchItem.formattedAddress}
                        </div>
                        {typeof selectedSearchItem.distanceKm === 'number' && (
                          <div style={{ fontSize: 11.5, color: '#047857', fontWeight: 700, marginTop: 4 }}>
                            📍 {selectedSearchItem.distanceKm} km
                          </div>
                        )}
                      </div>
                    </InfoWindow>
                  )}

                  {selectedItem && (
                    <InfoWindow
                      position={{ lat: selectedItem.lat, lng: selectedItem.lng }}
                      onCloseClick={() => setSelectedId(null)}
                    >
                      <div style={{ maxWidth: 230, color: '#0f172a', fontSize: 13 }}>
                        <div style={{ fontWeight: 700, color: '#047857', marginBottom: 4 }}>
                          📍 {selectedItem.distanceKm} km uzoqlikda
                        </div>
                        <div style={{ fontWeight: 800, fontSize: 14 }}>{selectedItem.book.title}</div>
                        <div style={{ fontSize: 12, color: '#475569', marginTop: 2 }}>
                          Egasi: <b>{selectedItem.book.ownerNick || 'Kitobxon'}</b>
                        </div>
                        <div style={{ fontSize: 11.5, color: '#475569', marginTop: 4 }}>
                          {selectedItem.locText}
                        </div>
                        <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                          <button
                            type="button"
                            onClick={() => kcWin.openExchange?.(selectedItem.book.id)}
                            style={{
                              flex: 1,
                              border: 0,
                              borderRadius: 8,
                              background: '#7c3aed',
                              color: '#fff',
                              padding: '6px 10px',
                              fontWeight: 700,
                              cursor: 'pointer',
                              fontSize: 12,
                            }}
                          >
                            Almashish
                          </button>
                          <button
                            type="button"
                            onClick={() => kcWin.openBook?.(selectedItem.book.id)}
                            style={{
                              border: '1px solid #cbd5e1',
                              borderRadius: 8,
                              background: '#fff',
                              color: '#1e293b',
                              padding: '6px 10px',
                              fontWeight: 600,
                              cursor: 'pointer',
                              fontSize: 12,
                            }}
                          >
                            Batafsil
                          </button>
                        </div>
                      </div>
                    </InfoWindow>
                  )}
                </GoogleMap>
              </APIProvider>
            </div>
          )}
        </div>

        <div className="kc-nearby-list">
          {nearbyList.length === 0 ? (
            <div className="card" style={{ padding: 20, textAlign: 'center', color: 'var(--muted)' }}>
              <p style={{ margin: '0 0 6px', fontWeight: 600, color: 'var(--text)' }}>
                Hozircha joylashuvi kiritilgan kitob topilmadi.
              </p>
              <small>
                Faqat haqiqiy manzil (viloyat, tuman, maktab yoki GPS) bilan joylangan kitoblar xaritada ko‘rsatiladi.
              </small>
            </div>
          ) : (
            nearbyList.map((item, idx) => {
              const isSelected = selectedId === item.book.id;
              return (
                <div
                  key={item.book.id}
                  onClick={() => {
                    setSelectedSearchId(null);
                    setSelectedId(item.book.id);
                  }}
                  className={`card kc-nearby-item${isSelected ? ' selected' : ''}${idx === 0 ? ' nearest' : ''}`}
                >
                  <div className="kc-nearby-item-badges">
                    <span className="kc-dist-pill">#{idx + 1} · {item.distanceKm} km</span>
                    {idx === 0 && <span className="kc-best-pill">Eng yaqin</span>}
                  </div>
                  <h4 style={{ margin: '6px 0 2px', fontSize: 15 }}>{item.book.title}</h4>
                  <p style={{ margin: 0, fontSize: 12.5, color: 'var(--muted)' }}>
                    {item.book.author} · Egasi: <b style={{ color: 'var(--text)' }}>{item.book.ownerNick || 'Kitobxon'}</b>
                  </p>
                  <p style={{ margin: '6px 0 0', fontSize: 12, color: 'var(--muted)' }}>
                    📍 {item.locText}
                  </p>
                  <div className="kc-nearby-item-btns" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      className="btn primary"
                      style={{ flex: 1, padding: '8px 12px', fontSize: 12.5 }}
                      onClick={() => kcWin.openExchange?.(item.book.id)}
                    >
                      🔄 Almashish
                    </button>
                    {item.book.ownerUid && kcWin.startChatWith && (
                      <button
                        type="button"
                        className="btn secondary"
                        style={{ padding: '8px 10px', fontSize: 12.5 }}
                        onClick={() =>
                          kcWin.startChatWith?.(item.book.ownerUid!, item.book.ownerNick || '')
                        }
                      >
                        💬
                      </button>
                    )}
                    <button
                      type="button"
                      className="btn secondary"
                      style={{ padding: '8px 10px', fontSize: 12.5 }}
                      onClick={() => kcWin.openBook?.(item.book.id)}
                    >
                      <BookOpen size={14} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
          {withoutLocationCount > 0 && (
            <div style={{ fontSize: 12, color: 'var(--muted)', padding: '6px 4px' }}>
              ℹ️ Katalogdagi {withoutLocationCount} ta eski kitobda manzil kiritilmagan (taxminiy joylashuv qo‘yilmaydi).
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
