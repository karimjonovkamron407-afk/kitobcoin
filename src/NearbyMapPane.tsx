import React, { useEffect, useMemo, useState } from 'react';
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
  type BookItem,
  type UserProfile,
  fetchMapsApiKey,
  formatLocationLine,
  geocodeAddress,
  getRegionCoords,
  haversineKm,
  reverseGeocodeCoords,
} from './store';

interface NearbyMapPaneProps {
  books: BookItem[];
  currentUser: UserProfile | null;
  onExchange: (bookId: string) => void;
  onOpenBook: (bookId: string) => void;
  onStartChat: (uid: string, nick: string) => void;
}

interface BookWithDistance {
  book: BookItem;
  lat: number;
  lng: number;
  distanceKm: number;
}

const MapViewportController: React.FC<{
  center: { lat: number; lng: number };
  selectedPos: { lat: number; lng: number } | null;
}> = ({ center, selectedPos }) => {
  const map = useMap();
  useEffect(() => {
    if (!map) return;
    if (selectedPos) {
      map.panTo(selectedPos);
      map.setZoom(14);
    } else {
      map.panTo(center);
    }
  }, [map, center, selectedPos]);
  return null;
};

export const NearbyMapPane: React.FC<NearbyMapPaneProps> = ({
  books,
  currentUser,
  onExchange,
  onOpenBook,
  onStartChat,
}) => {
  const [mapsKey, setMapsKey] = useState<string>('');
  const [keyLoading, setKeyLoading] = useState(true);

  const defaultCenter = useMemo(() => {
    if (
      currentUser &&
      typeof currentUser.lat === 'number' &&
      typeof currentUser.lng === 'number'
    ) {
      return { lat: currentUser.lat, lng: currentUser.lng };
    }
    return getRegionCoords(currentUser?.region || 'Toshkent shahri');
  }, [currentUser]);

  const [userPos, setUserPos] = useState<{ lat: number; lng: number }>(defaultCenter);
  const [posLabel, setPosLabel] = useState<string>(
    currentUser
      ? formatLocationLine(currentUser)
      : 'Toshkent markazi (GPS yoki manzil kiriting)'
  );
  const [addressQuery, setAddressQuery] = useState('');
  const [locating, setLocating] = useState(false);
  const [locError, setLocError] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchMapsApiKey().then((k) => {
      if (active) {
        setMapsKey(k);
        setKeyLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    setUserPos(defaultCenter);
    if (currentUser) setPosLabel(formatLocationLine(currentUser));
  }, [defaultCenter, currentUser]);

  const nearbyList: BookWithDistance[] = useMemo(() => {
    const candidates = books.filter(
      (b) =>
        b.approved === true &&
        !b.exchanged &&
        (!currentUser || b.ownerUid !== currentUser.uid)
    );

    return candidates
      .map((book, idx) => {
        const fallback = getRegionCoords(book.ownerLocation?.region);
        const jitterLat = ((idx % 5) - 2) * 0.0025;
        const jitterLng = (((idx * 3) % 5) - 2) * 0.0025;
        const lat =
          typeof book.ownerLocation?.lat === 'number'
            ? book.ownerLocation.lat
            : fallback.lat + jitterLat;
        const lng =
          typeof book.ownerLocation?.lng === 'number'
            ? book.ownerLocation.lng
            : fallback.lng + jitterLng;
        const distanceKm = haversineKm(userPos.lat, userPos.lng, lat, lng);
        return { book, lat, lng, distanceKm };
      })
      .sort((a, b) => a.distanceKm - b.distanceKm);
  }, [books, currentUser, userPos]);

  const nearest = nearbyList[0] || null;
  const selectedItem = nearbyList.find((x) => x.book.id === selectedId) || null;

  const detectCurrentLocation = () => {
    setLocError('');
    if (!navigator.geolocation) {
      setLocError('Brauzeringizda GPS aniqlash mavjud emas.');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        setUserPos({ lat, lng });
        try {
          const rev = await reverseGeocodeCoords(lat, lng);
          setPosLabel(
            rev.formattedAddress || `GPS nuqta (${lat.toFixed(4)}, ${lng.toFixed(4)})`
          );
        } catch {
          setPosLabel(`GPS nuqta (${lat.toFixed(4)}, ${lng.toFixed(4)})`);
        } finally {
          setLocating(false);
        }
      },
      () => {
        setLocating(false);
        setLocError(
          'GPS ruxsati berilmadi. Yuqoridagi maydonga manzilingizni yozib qidiring.'
        );
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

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
    <div className="space-y-5">
      <div className="rounded-2xl border border-white/10 bg-[#0f1629]/90 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <MapPin className="h-5 w-5 text-cyan-400" />
              Menga eng yaqin nuqta (Google Xarita)
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Joriy nuqtangiz: <span className="text-cyan-300 font-medium">{posLabel}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={detectCurrentLocation}
            disabled={locating}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-lg shadow-violet-600/20 hover:opacity-95 disabled:opacity-60"
          >
            {locating ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Navigation className="h-4 w-4" />}
            Lokatsiyamni Google Xaritada aniqlash
          </button>
        </div>

        <form onSubmit={handleSearchAddress} className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={addressQuery}
              onChange={(e) => setAddressQuery(e.target.value)}
              placeholder="Manzil kiriting: masalan, Chilonzor 103-maktab yoki Samarqand Registon..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950/80 py-2.5 pl-9 pr-3 text-sm text-white outline-none focus:border-cyan-400"
            />
          </div>
          <button
            type="submit"
            disabled={locating}
            className="rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/15"
          >
            Xaritadan topish
          </button>
        </form>

        {locError && (
          <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
            {locError}
          </div>
        )}
      </div>

      {nearest && (
        <div className="rounded-2xl border border-emerald-400/35 bg-gradient-to-r from-emerald-950/60 via-[#0f1c36] to-violet-950/60 p-4 sm:p-5 shadow-lg">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/20 px-2.5 py-1 text-xs font-bold text-emerald-300 border border-emerald-400/30">
                <Sparkles className="h-3.5 w-3.5" />
                SIZGA ENG YAQIN ODAM · <span className="tabular-nums">{nearest.distanceKm} km</span> uzoqlikda
              </div>
              <div className="flex flex-wrap items-baseline gap-2">
                <h3 className="font-display text-xl font-extrabold text-white">
                  {nearest.book.ownerNick || 'Kitobxon'}
                </h3>
                <span className="text-sm text-slate-300">
                  — «<b className="text-cyan-300">{nearest.book.title}</b>» ({nearest.book.author})
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 flex items-start gap-1.5">
                <School className="h-4 w-4 text-violet-300 shrink-0 mt-0.5" />
                <span>{formatLocationLine(nearest.book.ownerLocation)}</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onExchange(nearest.book.id)}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/20 hover:opacity-95"
              >
                🔄 Shu odam bilan almashish
              </button>
              <button
                type="button"
                onClick={() => onStartChat(nearest.book.ownerUid, nearest.book.ownerNick)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-white/15"
              >
                <MessageCircle className="h-4 w-4" />
                Yozish
              </button>
              <button
                type="button"
                onClick={() => setSelectedId(nearest.book.id)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-2.5 text-sm font-semibold text-cyan-200 hover:bg-cyan-500/20"
              >
                📍 Xaritada ko‘rish
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-white/15 bg-slate-950 shadow-xl">
          {keyLoading ? (
            <div className="h-[460px] flex items-center justify-center text-sm text-slate-400">
              Google Xarita yuklanmoqda...
            </div>
          ) : !mapsKey ? (
            <div className="h-[460px] flex flex-col items-center justify-center p-6 text-center space-y-2">
              <MapPin className="h-10 w-10 text-amber-400" />
              <p className="font-semibold text-white">Google Maps kaliti kutilmoqda</p>
              <p className="text-xs text-slate-400 max-w-sm">
                O‘ng tomondagi masofa ro‘yxati orqali sizga eng yaqin odamni ko‘rib almashishingiz mumkin.
              </p>
            </div>
          ) : (
            <div className="h-[460px] w-full">
              <APIProvider apiKey={mapsKey} language="uz" region="UZ">
                <GoogleMap
                  mapId="DEMO_MAP_ID"
                  internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                  defaultCenter={userPos}
                  defaultZoom={11}
                  gestureHandling="greedy"
                  disableDefaultUI={false}
                  style={{ width: '100%', height: '100%' }}
                  className="h-full w-full"
                >
                  <MapViewportController
                    center={userPos}
                    selectedPos={selectedItem ? { lat: selectedItem.lat, lng: selectedItem.lng } : null}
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
                        title={`${item.book.title} — ${item.book.ownerNick}`}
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
                      <div className="max-w-[240px] p-1 text-slate-900 space-y-1.5">
                        <div className="text-xs font-bold text-emerald-700">
                          📍 {selectedItem.distanceKm} km uzoqlikda
                        </div>
                        <div className="font-bold text-sm leading-tight">{selectedItem.book.title}</div>
                        <div className="text-xs text-slate-600">
                          Egasi: <b>{selectedItem.book.ownerNick}</b>
                        </div>
                        <div className="text-[11px] text-slate-600">
                          {formatLocationLine(selectedItem.book.ownerLocation)}
                        </div>
                        <div className="flex gap-1.5 pt-1">
                          <button
                            type="button"
                            onClick={() => onExchange(selectedItem.book.id)}
                            className="flex-1 rounded-lg bg-violet-600 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-violet-700"
                          >
                            Almashish
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenBook(selectedItem.book.id)}
                            className="rounded-lg border border-slate-300 px-2 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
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

        <div className="lg:col-span-5 flex flex-col gap-3 max-h-[460px] overflow-y-auto pr-1">
          {nearbyList.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#0f1629] p-6 text-center text-sm text-slate-400">
              Hozircha yaqin atrofda almashish uchun kitob topilmadi.
            </div>
          ) : (
            nearbyList.map((item, idx) => {
              const isSelected = selectedId === item.book.id;
              return (
                <div
                  key={item.book.id}
                  onClick={() => setSelectedId(item.book.id)}
                  className={`cursor-pointer rounded-2xl border p-3.5 transition ${
                    isSelected
                      ? 'border-amber-400/60 bg-amber-500/10'
                      : idx === 0
                      ? 'border-emerald-400/40 bg-emerald-500/10 hover:border-emerald-400/70'
                      : 'border-white/10 bg-[#0f1629] hover:border-violet-400/40'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-bold text-cyan-300 tabular-nums">
                        #{idx + 1} · {item.distanceKm} km
                      </span>
                      {idx === 0 && (
                        <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 text-[11px] font-bold text-emerald-300">
                          Eng yaqin
                        </span>
                      )}
                    </div>
                    <h4 className="mt-1.5 font-display font-bold text-white truncate">
                      {item.book.title}
                    </h4>
                    <p className="text-xs text-slate-400">
                      {item.book.author} · Egasi: <b className="text-slate-200">{item.book.ownerNick}</b>
                    </p>
                    <p className="mt-1 text-xs text-slate-400 line-clamp-2">
                      📍 {formatLocationLine(item.book.ownerLocation)}
                    </p>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      onClick={() => onExchange(item.book.id)}
                      className="flex-1 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-3 py-2 text-xs font-bold text-white hover:opacity-95"
                    >
                      🔄 Almashish
                    </button>
                    <button
                      type="button"
                      onClick={() => onStartChat(item.book.ownerUid, item.book.ownerNick)}
                      className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10"
                    >
                      💬 Yozish
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenBook(item.book.id)}
                      className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};