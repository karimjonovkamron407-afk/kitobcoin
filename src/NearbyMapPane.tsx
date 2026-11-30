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
} from 'lucide-react';
import {
  type LegacyBook,
  type OwnerLocation,
  fetchMapsApiKey,
  formatLocationLine,
  geocodeAddress,
  getBestGeoPosition,
  getLocationCoords,
  hasRealLocation,
  haversineKm,
  reverseGeocodeCoords,
  sameLocationText,
} from './locationUtils';
import { OsmFallbackMap } from './OsmFallbackMap';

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
}> = ({ center, selectedPos, hasGpsFix }) => {
  const map = useMap();
  useEffect(() => {
    if (!map) return;
    try {
      const g = (window as unknown as { google?: { maps?: { event?: { trigger: (m: unknown, ev: string) => void } } } }).google;
      g?.maps?.event?.trigger(map, 'resize');
    } catch {
      // ignore
    }
    if (selectedPos) {
      map.panTo(selectedPos);
      map.setZoom(14);
    } else {
      map.setCenter(center);
      if (hasGpsFix) {
        map.setZoom(14);
      }
    }
  }, [map, center, selectedPos, hasGpsFix]);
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
  const [locating, setLocating] = useState(false);
  const [locError, setLocError] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    if (!hasGpsFix) {
      setUserPos(defaultCenter);
    }
    const line = formatLocationLine(profileLoc);
    if (line && !hasGpsFix) setPosLabel(line);
  }, [defaultCenter, profileLoc, hasGpsFix]);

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

        // Calculate real distance BEFORE applying tiny visual pin offset
        let distanceKm = haversineKm(userPos.lat, userPos.lng, baseLat, baseLng);
        if (!hasGpsFix && sameLocationText(profileLoc, loc)) {
          if (!userHasExact || resolved.precision !== 'gps' || distanceKm < 1.5) {
            distanceKm = 0;
          }
        }

        // Only spread overlapping pins slightly on map so multiple books at same place remain clickable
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

  const osmMarkers = useMemo(
    () =>
      nearbyList.map((item, idx) => ({
        id: item.book.id,
        lat: item.lat,
        lng: item.lng,
        title: item.book.title,
        ownerNick: item.book.ownerNick || 'Kitobxon',
        distanceKm: item.distanceKm,
        locText: item.locText,
        color: selectedId === item.book.id ? '#f59e0b' : idx === 0 ? '#10b981' : '#7c3aed',
        scale: idx === 0 || selectedId === item.book.id ? 1.2 : 1,
      })),
    [nearbyList, selectedId]
  );

  const nearest = nearbyList[0] || null;
  const selectedItem = nearbyList.find((x) => x.book.id === selectedId) || null;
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

  const handleSearchAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!addressQuery.trim()) return;
    setLocError('');
    setLocating(true);
    try {
      const geo = await geocodeAddress({ address: addressQuery.trim() });
      setUserPos({ lat: geo.lat, lng: geo.lng });
      setPosLabel(geo.formattedAddress || addressQuery.trim());
    } catch (err: unknown) {
      setLocError(
        err instanceof Error ? err.message : 'Manzilni xaritadan topib bo‘lmadi.'
      );
    } finally {
      setLocating(false);
    }
  };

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

        <form onSubmit={handleSearchAddress} className="kc-nearby-search">
          <div className="kc-nearby-input-wrap">
            <Search size={16} className="kc-nearby-search-ic" />
            <input
              type="text"
              value={addressQuery}
              onChange={(e) => setAddressQuery(e.target.value)}
              placeholder="Manzilingizni yozing: viloyat, tuman, ko‘cha yoki maktab..."
            />
          </div>
          <button type="submit" className="btn secondary" disabled={locating}>
            Xaritadan topish
          </button>
        </form>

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
              onClick={() => setSelectedId(nearest.book.id)}
            >
              📍 Xaritada ko‘rish
            </button>
          </div>
        </div>
      )}

      <div className="kc-nearby-grid">
        <div className="kc-nearby-map-box" ref={mapBoxRef}>
          {keyLoading || !paneVisible ? (
            <div className="kc-nearby-placeholder">Xarita yuklanmoqda...</div>
          ) : !mapsKey || gmpError ? (
            <div style={{ width: '100%', height: '450px' }}>
              <OsmFallbackMap
                center={userPos}
                zoom={hasGpsFix ? 14 : 11}
                height={450}
                userPos={userPos}
                selectedMarkerId={selectedId}
                markers={osmMarkers}
                onMarkerClick={(id) => setSelectedId(id)}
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
                    selectedPos={selectedItem ? { lat: selectedItem.lat, lng: selectedItem.lng } : null}
                    hasGpsFix={hasGpsFix}
                  />
                  <AdvancedMarker position={userPos} title="Sizning joylashuvingiz">
                    <Pin background="#06b6d4" borderColor="#ecfeff" glyphColor="#083344" />
                  </AdvancedMarker>
                  {nearbyList.map((item, idx) => {
                    const isNearest = idx === 0;
                    const isSelected = selectedId === item.book.id;
                    return (
                      <AdvancedMarker
                        key={item.book.id}
                        position={{ lat: item.lat, lng: item.lng }}
                        title={`${item.book.title} — ${item.book.ownerNick || 'Kitobxon'}`}
                        onClick={() => setSelectedId(item.book.id)}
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
                  onClick={() => setSelectedId(item.book.id)}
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
