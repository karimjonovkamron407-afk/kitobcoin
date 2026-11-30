export interface OwnerLocation {
  region?: string;
  district?: string;
  city?: string;
  mahalla?: string;
  street?: string;
  school?: string;
  lat?: number;
  lng?: number;
  formattedAddress?: string;
  placeId?: string;
}

export interface LegacyBook {
  id: string;
  title: string;
  author: string;
  condition?: string;
  category?: string;
  telegram?: string;
  description?: string;
  image?: string;
  ownerUid?: string;
  ownerNick?: string;
  approved?: boolean | 'rejected';
  exchanged?: boolean;
  pageCount?: number;
  ownerLocation?: OwnerLocation | null;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const UZ_REGIONS: string[] = [
  'Toshkent shahri',
  'Toshkent viloyati',
  'Samarqand viloyati',
  'Farg‘ona viloyati',
  'Andijon viloyati',
  'Namangan viloyati',
  'Buxoro viloyati',
  'Xorazm viloyati',
  'Qashqadaryo viloyati',
  'Surxondaryo viloyati',
  'Navoiy viloyati',
  'Jizzax viloyati',
  'Sirdaryo viloyati',
  'Qoraqalpog‘iston Respublikasi',
];

export const UZ_REGION_COORDS: Record<string, { lat: number; lng: number }> = {
  'Toshkent shahri': { lat: 41.2995, lng: 69.2401 },
  'Toshkent viloyati': { lat: 41.1167, lng: 69.5667 },
  'Samarqand viloyati': { lat: 39.6542, lng: 66.9597 },
  'Farg‘ona viloyati': { lat: 40.3864, lng: 71.7864 },
  'Andijon viloyati': { lat: 40.7821, lng: 72.3442 },
  'Namangan viloyati': { lat: 41.0011, lng: 71.6683 },
  'Buxoro viloyati': { lat: 39.7747, lng: 64.4286 },
  'Xorazm viloyati': { lat: 41.55, lng: 60.6333 },
  'Qashqadaryo viloyati': { lat: 38.8606, lng: 65.7891 },
  'Surxondaryo viloyati': { lat: 37.2242, lng: 67.2783 },
  'Navoiy viloyati': { lat: 40.1039, lng: 65.3688 },
  'Jizzax viloyati': { lat: 40.1158, lng: 67.8422 },
  'Sirdaryo viloyati': { lat: 40.4897, lng: 68.7842 },
  'Qoraqalpog‘iston Respublikasi': { lat: 42.4619, lng: 59.6166 },
};

export function getRegionCoords(region?: string): { lat: number; lng: number } {
  if (!region) return UZ_REGION_COORDS['Toshkent shahri'];
  if (UZ_REGION_COORDS[region]) return UZ_REGION_COORDS[region];
  const lower = region.toLowerCase();
  const matched = Object.keys(UZ_REGION_COORDS).find((k) =>
    lower.includes(k.split(' ')[0].toLowerCase())
  );
  return matched ? UZ_REGION_COORDS[matched] : UZ_REGION_COORDS['Toshkent shahri'];
}

export function cleanMahalla(raw?: string): string {
  const s = String(raw || '').trim().replace(/\s+/g, ' ');
  if (!s) return '';
  // Collapse accidental repeated "MFY MFY" at the end
  return s.replace(/(\bMFY)(\s+MFY)+$/i, 'MFY').trim();
}

export function normalizeOwnerLocation(loc?: OwnerLocation | null): OwnerLocation | null {
  if (!loc || typeof loc !== 'object') return null;
  const cleaned: OwnerLocation = {
    region: String(loc.region || '').trim(),
    district: String(loc.district || '').trim(),
    city: String(loc.city || '').trim(),
    mahalla: cleanMahalla(loc.mahalla),
    street: String(loc.street || '').trim(),
    school: String(loc.school || '').trim(),
    formattedAddress: String(loc.formattedAddress || '').trim(),
    placeId: String(loc.placeId || '').trim(),
  };
  if (typeof loc.lat === 'number' && Number.isFinite(loc.lat)) cleaned.lat = loc.lat;
  if (typeof loc.lng === 'number' && Number.isFinite(loc.lng)) cleaned.lng = loc.lng;

  const hasText = Boolean(
    cleaned.region ||
      cleaned.district ||
      cleaned.city ||
      cleaned.mahalla ||
      cleaned.street ||
      cleaned.school ||
      cleaned.formattedAddress
  );
  const hasCoords = typeof cleaned.lat === 'number' && typeof cleaned.lng === 'number';
  return hasText || hasCoords ? cleaned : null;
}

export function hasRealLocation(loc?: OwnerLocation | null): boolean {
  const n = normalizeOwnerLocation(loc);
  return Boolean(n);
}

export function formatLocationLine(loc?: OwnerLocation | null): string {
  const n = normalizeOwnerLocation(loc);
  if (!n) return '';
  const parts: string[] = [];
  if (n.region) parts.push(n.region);
  if (n.district) parts.push(n.district);
  if (n.city && n.city.toLowerCase() !== n.region?.toLowerCase()) parts.push(n.city);
  if (n.mahalla) parts.push(n.mahalla);
  if (n.street) parts.push(n.street);
  if (n.school) parts.push(n.school);
  const joined = parts.filter(Boolean).join(', ');
  return joined || n.formattedAddress || '';
}

export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

export async function fetchMapsApiKey(): Promise<string> {
  const envKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '').trim();
  if (envKey && envKey !== 'MY_GOOGLE_MAPS_API_KEY') {
    return envKey;
  }
  try {
    const res = await fetch('/api/maps/config');
    if (res.ok) {
      const data = (await res.json()) as { apiKey?: string };
      return (data.apiKey || '').trim();
    }
  } catch {
    // Fallback below
  }
  return '';
}

export async function geocodeAddress(payload: {
  address?: string;
  region?: string;
  district?: string;
  city?: string;
  mahalla?: string;
  street?: string;
  school?: string;
}): Promise<{ lat: number; lng: number; formattedAddress: string; placeId?: string }> {
  const parts = payload.address?.trim()
    ? [payload.address.trim()]
    : [payload.school, payload.street, payload.mahalla, payload.city, payload.district, payload.region]
        .map((s) => (s || '').trim())
        .filter(Boolean);
  const queryText =
    parts.join(', ') +
    (parts.join(', ').toLowerCase().includes('zbekiston') ? '' : ", O'zbekiston");

  try {
    const res = await fetch('/api/maps/geocode', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = (await res.json().catch(() => ({}))) as {
      lat?: number;
      lng?: number;
      formattedAddress?: string;
      placeId?: string;
      error?: string;
      quotaExceeded?: boolean;
    };
    if (res.status === 429 || data.quotaExceeded) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    }
    if (res.ok && typeof data.lat === 'number' && typeof data.lng === 'number') {
      return {
        lat: data.lat,
        lng: data.lng,
        formattedAddress: data.formattedAddress || '',
        placeId: data.placeId,
      };
    }
    if (res.status === 404 && data.error) {
      throw new Error(data.error);
    }
  } catch (err) {
    if (err instanceof Error && err.message.includes('topilmadi')) throw err;
  }

  // Client-side OpenStreetMap Nominatim fallback if /api/maps/geocode isn't reachable
  if (!parts.length) {
    throw new Error('Manzil maydonlari bo‘sh.');
  }
  const osmRes = await fetch(
    `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=uz&accept-language=uz,ru,en&q=${encodeURIComponent(queryText)}`
  );
  if (osmRes.ok) {
    const arr = (await osmRes.json().catch(() => [])) as Array<{
      lat?: string;
      lon?: string;
      display_name?: string;
      place_id?: number;
    }>;
    const first = Array.isArray(arr) ? arr[0] : null;
    const lat = first ? Number(first.lat) : NaN;
    const lng = first ? Number(first.lon) : NaN;
    if (first && Number.isFinite(lat) && Number.isFinite(lng)) {
      return {
        lat,
        lng,
        formattedAddress: first.display_name || queryText,
        placeId: first.place_id ? String(first.place_id) : '',
      };
    }
  }
  throw new Error('Manzilni xaritadan aniqlab bo‘lmadi.');
}

export async function reverseGeocodeCoords(
  lat: number,
  lng: number
): Promise<{
  lat: number;
  lng: number;
  formattedAddress: string;
  region?: string;
  district?: string;
  city?: string;
  mahalla?: string;
  street?: string;
}> {
  try {
    const res = await fetch('/api/maps/reverse-geocode', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lat, lng }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      lat?: number;
      lng?: number;
      formattedAddress?: string;
      region?: string;
      district?: string;
      city?: string;
      mahalla?: string;
      street?: string;
      error?: string;
      quotaExceeded?: boolean;
    };
    if (res.status === 429 || data.quotaExceeded) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    }
    if (res.ok) {
      return {
        lat: data.lat ?? lat,
        lng: data.lng ?? lng,
        formattedAddress: data.formattedAddress || '',
        region: data.region || '',
        district: data.district || '',
        city: data.city || '',
        mahalla: cleanMahalla(data.mahalla || ''),
        street: data.street || '',
      };
    }
  } catch {
    // Fall back to direct Nominatim below
  }

  const osmRes = await fetch(
    `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(String(lat))}&lon=${encodeURIComponent(String(lng))}&accept-language=uz,ru,en`
  );
  if (osmRes.ok) {
    const data = (await osmRes.json().catch(() => null)) as {
      display_name?: string;
      address?: Record<string, string>;
    } | null;
    if (data) {
      const a = data.address || {};
      const region =
        a.state ||
        a.region ||
        (a.city && a.city.toLowerCase().includes('toshkent') ? 'Toshkent shahri' : '');
      return {
        lat,
        lng,
        formattedAddress: data.display_name || '',
        region,
        district: a.city_district || a.county || a.district || '',
        city: a.city || a.town || a.village || '',
        mahalla: cleanMahalla(a.neighbourhood || a.suburb || a.quarter || a.residential || ''),
        street: [a.road, a.house_number].filter(Boolean).join(', '),
      };
    }
  }
  throw new Error('Manzil aniqlanmadi.');
}
