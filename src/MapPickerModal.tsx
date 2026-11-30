import React, { useCallback, useEffect, useState } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  useMap,
} from '@vis.gl/react-google-maps';
import { MapPin, Navigation, Search, X } from 'lucide-react';
import {
  type OwnerLocation,
  fetchMapsApiKey,
  geocodeAddress,
  getBestGeoPosition,
  getLocationCoords,
  reverseGeocodeCoords,
} from './locationUtils';
import { OsmFallbackMap } from './OsmFallbackMap';

export interface MapPickerOptions {
  initialLoc?: OwnerLocation | null;
  onSelect: (loc: OwnerLocation) => void;
}

interface KcPickerWin {
  openMapPicker?: (opts: MapPickerOptions) => void;
}

const PickerViewport: React.FC<{ center: { lat: number; lng: number }; zoomLevel: number }> = ({ center, zoomLevel }) => {
  const map = useMap();
  useEffect(() => {
    if (!map) return;
    try {
      const g = (window as unknown as { google?: { maps?: { event?: { trigger: (m: unknown, ev: string) => void } } } }).google;
      g?.maps?.event?.trigger(map, 'resize');
    } catch {
      // ignore
    }
    map.panTo(center);
    if (zoomLevel > 0) {
      map.setZoom(Math.max(map.getZoom() || 12, zoomLevel));
    }
  }, [map, center, zoomLevel]);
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
  const [busy, setBusy] = useState<boolean>(false);
  const [statusMsg, setStatusMsg] = useState<string>(
    'Xaritadan kerakli nuqtani bosing yoki manzilni qidiring.'
  );
  const [autoGpsSeq, setAutoGpsSeq] = useState<number>(0);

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
    kcWin.openMapPicker = (incoming: MapPickerOptions) => {
      setOpts(incoming);
      const init = incoming.initialLoc;
      const startCoords = getLocationCoords(init);
      setPinPos({ lat: startCoords.lat, lng: startCoords.lng });
      setZoomTarget(startCoords.precision === 'gps' ? 14 : 12);
      setResolvedLoc(init || {});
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

  const pickCoords = useCallback(async (lat: number, lng: number) => {
    setPinPos({ lat, lng });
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

  if (!opts) return null;

  const close = () => setOpts(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchText.trim()) return;
    setBusy(true);
    setStatusMsg('⏳ Manzil xaritadan qidirilmoqda...');
    try {
      const geo = await geocodeAddress({ address: searchText.trim() });
      setPinPos({ lat: geo.lat, lng: geo.lng });
      setZoomTarget(14);
      setResolvedLoc((prev) => ({
        ...prev,
        lat: geo.lat,
        lng: geo.lng,
        formattedAddress: geo.formattedAddress,
        placeId: geo.placeId,
      }));
      setStatusMsg('✅ Topildi: ' + (geo.formattedAddress || searchText.trim()));
      try {
        const rev = await reverseGeocodeCoords(geo.lat, geo.lng);
        setResolvedLoc((prev) => ({
          ...prev,
          region: rev.region || prev.region || '',
          district: rev.district || prev.district || '',
          city: rev.city || prev.city || '',
          mahalla: rev.mahalla || prev.mahalla || '',
          street: rev.street || prev.street || '',
          lat: geo.lat,
          lng: geo.lng,
          formattedAddress: geo.formattedAddress || rev.formattedAddress,
        }));
      } catch {
        // Keep forward geocode coordinates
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

        <form onSubmit={handleSearch} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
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
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Manzil yoki maktab nomini yozing..."
              style={{ width: '100%', paddingLeft: 32 }}
            />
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
              markers={[
                {
                  id: 'picked-point',
                  lat: pinPos.lat,
                  lng: pinPos.lng,
                  title: resolvedLoc.formattedAddress || 'Tanlangan nuqta',
                  color: '#7c3aed',
                  scale: 1.2,
                },
              ]}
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
                <PickerViewport center={pinPos} zoomLevel={zoomTarget} />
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
