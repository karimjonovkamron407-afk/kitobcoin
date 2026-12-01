import {
  getBuiltInDistrictPlaces,
  sortPlaceList,
  normPlaceKey,
  cleanPlaceLabel,
} from '../api/maps/uz-places-data.js';

export interface OwnerLocation {
  region?: string;
  district?: string;
  city?: string;
  mahalla?: string;
  street?: string;
  school?: string;
  formattedAddress?: string;
  placeId?: string;
  lat?: number;
  lng?: number;
}

export interface LegacyBook {
  id: string;
  title: string;
  author: string;
  category?: string;
  description?: string;
  approved?: boolean;
  exchanged?: boolean;
  ownerUid?: string;
  ownerNick?: string;
  ownerLocation?: OwnerLocation | null;
  [key: string]: unknown;
}

export interface MapPlaceCandidate {
  id: string;
  name: string;
  formattedAddress: string;
  lat: number;
  lng: number;
  region?: string;
  district?: string;
  city?: string;
  mahalla?: string;
  street?: string;
  distanceKm?: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface DistrictPlacesResult {
  cities: string[];
  mahallas: string[];
  streets: string[];
  schools: string[];
  cached?: boolean;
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

export const UZ_DISTRICTS: Record<string, string[]> = {
  'Toshkent shahri': [
    'Bektemir tumani',
    'Chilonzor tumani',
    'Mirobod tumani',
    'Mirzo Ulug‘bek tumani',
    'Olmazor tumani',
    'Sergeli tumani',
    'Shayxontohur tumani',
    'Uchtepa tumani',
    'Yakkasaroy tumani',
    'Yangihayot tumani',
    'Yashnobod tumani',
    'Yunusobod tumani',
  ],
  'Toshkent viloyati': [
    'Nurafshon shahri',
    'Angren shahri',
    'Bekobod shahri',
    'Chirchiq shahri',
    'Ohangaron shahri',
    'Olmaliq shahri',
    'Yangiyo‘l shahri',
    'Bekobod tumani',
    'Bo‘ka tumani',
    'Bo‘stonliq tumani',
    'Chinoz tumani',
    'Ohangaron tumani',
    'Oqqo‘rg‘on tumani',
    'O‘rta Chirchiq tumani',
    'Parkent tumani',
    'Piskent tumani',
    'Qibray tumani',
    'Quyi Chirchiq tumani',
    'Toshkent tumani',
    'Yangiyo‘l tumani',
    'Yuqori Chirchiq tumani',
    'Zangiota tumani',
  ],
  'Samarqand viloyati': [
    'Samarqand shahri',
    'Kattaqo‘rg‘on shahri',
    'Bulung‘ur tumani',
    'Ishtixon tumani',
    'Jomboy tumani',
    'Kattaqo‘rg‘on tumani',
    'Narpay tumani',
    'Nurobod tumani',
    'Oqdaryo tumani',
    'Pastdarg‘om tumani',
    'Paxtachi tumani',
    'Payariq tumani',
    'Qo‘shrabot tumani',
    'Samarqand tumani',
    'Toyloq tumani',
    'Urgut tumani',
  ],
  'Farg‘ona viloyati': [
    'Farg‘ona shahri',
    'Marg‘ilon shahri',
    'Qo‘qon shahri',
    'Quvasoy shahri',
    'Bag‘dod tumani',
    'Beshariq tumani',
    'Buvayda tumani',
    'Dang‘ara tumani',
    'Farg‘ona tumani',
    'Furqat tumani',
    'Oltiariq tumani',
    'O‘zbekiston tumani',
    'Qo‘shtepa tumani',
    'Quva tumani',
    'Rishton tumani',
    'So‘x tumani',
    'Toshloq tumani',
    'Uchko‘prik tumani',
    'Yozyovon tumani',
  ],
  'Andijon viloyati': [
    'Andijon shahri',
    'Xonobod shahri',
    'Andijon tumani',
    'Asaka tumani',
    'Baliqchi tumani',
    'Bo‘ston tumani',
    'Buloqboshi tumani',
    'Izboskan tumani',
    'Jalaquduq tumani',
    'Marhamat tumani',
    'Oltinko‘l tumani',
    'Paxtaobod tumani',
    'Qo‘rg‘ontepa tumani',
    'Shahrixon tumani',
    'Ulug‘nor tumani',
    'Xo‘jaobod tumani',
  ],
  'Namangan viloyati': [
    'Namangan shahri',
    'Davlatobod tumani',
    'Yangi Namangan tumani',
    'Chortoq tumani',
    'Chust tumani',
    'Kosonsoy tumani',
    'Mingbuloq tumani',
    'Namangan tumani',
    'Norin tumani',
    'Pop tumani',
    'To‘raqo‘rg‘on tumani',
    'Uchqo‘rg‘on tumani',
    'Uychi tumani',
    'Yangiqo‘rg‘on tumani',
  ],
  'Buxoro viloyati': [
    'Buxoro shahri',
    'Kogon shahri',
    'Buxoro tumani',
    'G‘ijduvon tumani',
    'Jondor tumani',
    'Kogon tumani',
    'Olot tumani',
    'Peshku tumani',
    'Qorako‘l tumani',
    'Qorovulbozor tumani',
    'Romitan tumani',
    'Shofirkon tumani',
    'Vobkent tumani',
  ],
  'Xorazm viloyati': [
    'Urganch shahri',
    'Xiva shahri',
    'Bog‘ot tumani',
    'Gurlan tumani',
    'Hazorasp tumani',
    'Qo‘shko‘pir tumani',
    'Shovot tumani',
    'Tuproqqal‘a tumani',
    'Urganch tumani',
    'Xiva tumani',
    'Xonqa tumani',
    'Yangiariq tumani',
    'Yangibozor tumani',
  ],
  'Qashqadaryo viloyati': [
    'Qarshi shahri',
    'Shahrisabz shahri',
    'Chiroqchi tumani',
    'Dehqonobod tumani',
    'G‘uzor tumani',
    'Kasbi tumani',
    'Kitob tumani',
    'Ko‘kdala tumani',
    'Koson tumani',
    'Mirishkor tumani',
    'Muborak tumani',
    'Nishon tumani',
    'Qamashi tumani',
    'Qarshi tumani',
    'Shahrisabz tumani',
    'Yakkabog‘ tumani',
  ],
  'Surxondaryo viloyati': [
    'Termiz shahri',
    'Angor tumani',
    'Bandixon tumani',
    'Boysun tumani',
    'Denov tumani',
    'Jarqo‘rg‘on tumani',
    'Muzrabot tumani',
    'Oltinsoy tumani',
    'Qiziriq tumani',
    'Qumqo‘rg‘on tumani',
    'Sariosiyo tumani',
    'Sherobod tumani',
    'Sho‘rchi tumani',
    'Termiz tumani',
    'Uzun tumani',
  ],
  'Navoiy viloyati': [
    'Navoiy shahri',
    'Zarafshon shahri',
    'G‘ozg‘on shahri',
    'Karmana tumani',
    'Konimex tumani',
    'Navbahor tumani',
    'Nurota tumani',
    'Qiziltepa tumani',
    'Tomdi tumani',
    'Uchquduq tumani',
    'Xatirchi tumani',
  ],
  'Jizzax viloyati': [
    'Jizzax shahri',
    'Arnasoy tumani',
    'Baxmal tumani',
    'Do‘stlik tumani',
    'Forish tumani',
    'G‘allaorol tumani',
    'Mirzacho‘l tumani',
    'Paxtakor tumani',
    'Sharof Rashidov tumani',
    'Yangiobod tumani',
    'Zafarobod tumani',
    'Zarbdor tumani',
    'Zomin tumani',
  ],
  'Sirdaryo viloyati': [
    'Guliston shahri',
    'Shirin shahri',
    'Yangiyer shahri',
    'Boyovut tumani',
    'Guliston tumani',
    'Mirzaobod tumani',
    'Oqoltin tumani',
    'Sardoba tumani',
    'Sayxunobod tumani',
    'Sirdaryo tumani',
    'Xovos tumani',
  ],
  'Qoraqalpog‘iston Respublikasi': [
    'Nukus shahri',
    'Amudaryo tumani',
    'Beruniy tumani',
    'Bo‘zatov tumani',
    'Chimboy tumani',
    'Ellikqal‘a tumani',
    'Kegeyli tumani',
    'Mo‘ynoq tumani',
    'Nukus tumani',
    'Qanliko‘l tumani',
    'Qo‘ng‘irot tumani',
    'Qorao‘zak tumani',
    'Shumanay tumani',
    'Taxiatosh tumani',
    'Taxtako‘pir tumani',
    'To‘rtko‘l tumani',
    'Xo‘jayli tumani',
  ],
};

const REGION_COORDS: Record<string, { lat: number; lng: number }> = {
  'Toshkent shahri': { lat: 41.2995, lng: 69.2401 },
  'Toshkent viloyati': { lat: 41.0285, lng: 69.3422 },
  'Samarqand viloyati': { lat: 39.6542, lng: 66.9597 },
  'Farg‘ona viloyati': { lat: 40.3864, lng: 71.7864 },
  'Andijon viloyati': { lat: 40.7821, lng: 72.3442 },
  'Namangan viloyati': { lat: 40.9983, lng: 71.6726 },
  'Buxoro viloyati': { lat: 39.7747, lng: 64.4286 },
  'Xorazm viloyati': { lat: 41.5504, lng: 60.6315 },
  'Qashqadaryo viloyati': { lat: 38.8606, lng: 65.7891 },
  'Surxondaryo viloyati': { lat: 37.2242, lng: 67.2783 },
  'Navoiy viloyati': { lat: 40.0844, lng: 65.3792 },
  'Jizzax viloyati': { lat: 40.1158, lng: 67.8422 },
  'Sirdaryo viloyati': { lat: 40.4915, lng: 68.7811 },
  'Qoraqalpog‘iston Respublikasi': { lat: 42.4619, lng: 59.6166 },
};

const TASHKENT_DISTRICT_COORDS: Record<string, { lat: number; lng: number }> = {
  bektemir: { lat: 41.2089, lng: 69.3338 },
  chilonzor: { lat: 41.2768, lng: 69.2036 },
  mirobod: { lat: 41.2886, lng: 69.2794 },
  'mirzo ulugbek': { lat: 41.3396, lng: 69.3369 },
  olmazor: { lat: 41.3519, lng: 69.2156 },
  sergeli: { lat: 41.2244, lng: 69.2225 },
  shayxontohur: { lat: 41.3259, lng: 69.2392 },
  uchtepa: { lat: 41.2903, lng: 69.1764 },
  yakkasaroy: { lat: 41.2804, lng: 69.2543 },
  yangihayot: { lat: 41.2017, lng: 69.2165 },
  yashnobod: { lat: 41.2925, lng: 69.3274 },
  yunusobod: { lat: 41.3652, lng: 69.2932 },
};

export function matchUzRegion(rawRegion?: string | null): string {
  const r = String(rawRegion || '').trim().toLowerCase();
  if (!r) return '';
  if (r.includes('tashkent city') || r === 'tashkent' || r === 'toshkent' || r.includes('toshkent shah') || r.includes('тошкент ш')) {
    return 'Toshkent shahri';
  }
  if (r.includes('tashkent') || r.includes('toshkent') || r.includes('тошкент')) return 'Toshkent viloyati';
  if (r.includes('samarkand') || r.includes('samarqand') || r.includes('самарканд')) return 'Samarqand viloyati';
  if (r.includes('fergana') || r.includes('farg') || r.includes('ферган')) return 'Farg‘ona viloyati';
  if (r.includes('andijan') || r.includes('andijon') || r.includes('андиж')) return 'Andijon viloyati';
  if (r.includes('namangan') || r.includes('наманган')) return 'Namangan viloyati';
  if (r.includes('bukhara') || r.includes('buxoro') || r.includes('бухар')) return 'Buxoro viloyati';
  if (r.includes('khorezm') || r.includes('xorazm') || r.includes('хорезм')) return 'Xorazm viloyati';
  if (r.includes('kashkadarya') || r.includes('qashqadaryo') || r.includes('кашкадар')) return 'Qashqadaryo viloyati';
  if (r.includes('surkhandarya') || r.includes('surxondaryo') || r.includes('сурхандар')) return 'Surxondaryo viloyati';
  if (r.includes('navoi') || r.includes('навои')) return 'Navoiy viloyati';
  if (r.includes('jizzakh') || r.includes('jizzax') || r.includes('джизак')) return 'Jizzax viloyati';
  if (r.includes('sirdary') || r.includes('syrdarya') || r.includes('сырдар')) return 'Sirdaryo viloyati';
  if (r.includes('karakalpak') || r.includes('qoraqalpo') || r.includes('каракалпак')) {
    return 'Qoraqalpog‘iston Respublikasi';
  }
  const matched = UZ_REGIONS.find((reg) => normPlaceKey(reg) === normPlaceKey(r));
  return matched || String(rawRegion || '').trim();
}

export function getDistrictsForRegion(region?: string | null): string[] {
  const matchedReg = matchUzRegion(region);
  return matchedReg && UZ_DISTRICTS[matchedReg] ? [...UZ_DISTRICTS[matchedReg]] : [];
}

export function matchUzDistrict(region?: string | null, rawDistrict?: string | null): string {
  const raw = String(rawDistrict || '').trim();
  if (!raw) return '';
  const list = getDistrictsForRegion(region);
  if (!list.length) return raw;

  const exact = list.find((d) => d.toLowerCase() === raw.toLowerCase());
  if (exact) return exact;

  const targetKey = normPlaceKey(raw);
  const byKey = list.find((d) => normPlaceKey(d) === targetKey);
  if (byKey) return byKey;

  const targetNoCity = targetKey.replace(/\b(shahri|shahar|city)\b/g, '').trim();
  const byPartial = list.find((d) => {
    const k = normPlaceKey(d).replace(/\b(shahri|shahar|city)\b/g, '').trim();
    return k === targetNoCity || (targetNoCity.length >= 4 && (k.includes(targetNoCity) || targetNoCity.includes(k)));
  });
  return byPartial || raw;
}

export function cleanMahalla(raw?: string | null): string {
  return cleanPlaceLabel(raw || '')
    .replace(/\s*\(mfy\)/gi, ' MFY')
    .replace(/\s+/g, ' ')
    .trim();
}

export function normalizeOwnerLocation(raw?: OwnerLocation | null): OwnerLocation | null {
  if (!raw || typeof raw !== 'object') return null;
  const region = matchUzRegion(raw.region);
  const district = matchUzDistrict(region, raw.district);
  const city = cleanPlaceLabel(raw.city || '');
  const mahalla = cleanMahalla(raw.mahalla || '');
  const street = cleanPlaceLabel(raw.street || '');
  const school = cleanPlaceLabel(raw.school || '');
  const formattedAddress = String(raw.formattedAddress || '').trim();
  const placeId = String(raw.placeId || '').trim();
  const lat = typeof raw.lat === 'number' && Number.isFinite(raw.lat) ? raw.lat : undefined;
  const lng = typeof raw.lng === 'number' && Number.isFinite(raw.lng) ? raw.lng : undefined;

  if (!region && !district && !city && !mahalla && !street && !school && lat === undefined) {
    return null;
  }

  const out: OwnerLocation = {};
  if (region) out.region = region;
  if (district) out.district = district;
  if (city) out.city = city;
  if (mahalla) out.mahalla = mahalla;
  if (street) out.street = street;
  if (school) out.school = school;
  if (formattedAddress) out.formattedAddress = formattedAddress;
  if (placeId) out.placeId = placeId;
  if (lat !== undefined && lng !== undefined && (lat !== 0 || lng !== 0)) {
    out.lat = lat;
    out.lng = lng;
  }
  return out;
}

export function hasRealLocation(loc?: OwnerLocation | null): boolean {
  if (!loc) return false;
  return Boolean(
    loc.region ||
      loc.district ||
      loc.city ||
      loc.mahalla ||
      loc.street ||
      loc.school ||
      (typeof loc.lat === 'number' && typeof loc.lng === 'number' && (loc.lat !== 0 || loc.lng !== 0))
  );
}

export function formatLocationLine(loc?: OwnerLocation | null): string {
  if (!loc) return '';
  const parts = [
    loc.region,
    loc.district,
    loc.city && loc.city !== loc.district?.replace(/\s+shahri$/i, '') ? loc.city : '',
    loc.mahalla,
    loc.street,
    loc.school,
  ]
    .map((s) => String(s || '').trim())
    .filter(Boolean);

  if (!parts.length && loc.formattedAddress) return loc.formattedAddress;
  const deduped: string[] = [];
  const seen = new Set<string>();
  for (const p of parts) {
    const k = p.toLowerCase();
    if (!seen.has(k)) {
      seen.add(k);
      deduped.push(p);
    }
  }
  return deduped.join(', ');
}

export function getLocationCoords(loc?: OwnerLocation | null): {
  lat: number;
  lng: number;
  precision: 'gps' | 'district' | 'region' | 'default';
} {
  if (loc && typeof loc.lat === 'number' && typeof loc.lng === 'number' && Number.isFinite(loc.lat) && Number.isFinite(loc.lng) && (loc.lat !== 0 || loc.lng !== 0)) {
    return { lat: loc.lat, lng: loc.lng, precision: 'gps' };
  }
  const reg = matchUzRegion(loc?.region);
  const distKey = normPlaceKey(loc?.district || '');
  if (reg === 'Toshkent shahri' && distKey && TASHKENT_DISTRICT_COORDS[distKey]) {
    return { ...TASHKENT_DISTRICT_COORDS[distKey], precision: 'district' };
  }
  if (reg && REGION_COORDS[reg]) {
    return { ...REGION_COORDS[reg], precision: 'region' };
  }
  return { lat: 41.2995, lng: 69.2401, precision: 'default' };
}

export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const km = 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(km * 10) / 10;
}

export function sameLocationText(a?: OwnerLocation | null, b?: OwnerLocation | null): boolean {
  if (!a || !b) return false;
  const fa = formatLocationLine(a).toLowerCase();
  const fb = formatLocationLine(b).toLowerCase();
  if (fa && fb && fa === fb) return true;
  if (a.school && b.school && a.school.toLowerCase() === b.school.toLowerCase() && normPlaceKey(a.district) === normPlaceKey(b.district)) {
    return true;
  }
  if (a.mahalla && b.mahalla && a.mahalla.toLowerCase() === b.mahalla.toLowerCase() && normPlaceKey(a.district) === normPlaceKey(b.district)) {
    return true;
  }
  return false;
}

export async function getBestGeoPosition(): Promise<GeolocationPosition> {
  if (!navigator.geolocation) {
    throw new Error('Geolocation not supported');
  }
  return await new Promise<GeolocationPosition>((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      resolve,
      (err) => {
        if (err && err.code === 1) {
          reject(err);
          return;
        }
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: false,
          timeout: 12000,
          maximumAge: 300000,
        });
      },
      { enableHighAccuracy: true, timeout: 7000, maximumAge: 60000 }
    );
  });
}

let cachedMapsKeyPromise: Promise<string> | null = null;

export async function fetchMapsApiKey(): Promise<string> {
  const envKey = String((import.meta as unknown as { env?: Record<string, string> }).env?.VITE_GOOGLE_MAPS_API_KEY || '').trim();
  if (envKey && envKey !== 'MY_GOOGLE_MAPS_API_KEY') return envKey;
  if (!cachedMapsKeyPromise) {
    cachedMapsKeyPromise = fetch('/api/maps/config')
      .then((r) => (r.ok ? r.json() : { apiKey: '' }))
      .then((d: { apiKey?: string }) => String(d?.apiKey || '').trim())
      .catch(() => '');
  }
  return cachedMapsKeyPromise;
}

export async function geocodeAddress(loc: OwnerLocation): Promise<{
  lat: number;
  lng: number;
  formattedAddress: string;
  placeId: string;
}> {
  const res = await fetch('/api/maps/geocode', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(loc),
  });
  const data = (await res.json().catch(() => ({}))) as {
    lat?: number;
    lng?: number;
    formattedAddress?: string;
    placeId?: string;
    quotaExceeded?: boolean;
    error?: string;
  };
  if (res.status === 429 || data.quotaExceeded) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
  if (!res.ok || typeof data.lat !== 'number' || typeof data.lng !== 'number') {
    throw new Error(data.error || 'Manzil xaritadan topilmadi.');
  }
  return {
    lat: data.lat,
    lng: data.lng,
    formattedAddress: data.formattedAddress || formatLocationLine(loc),
    placeId: data.placeId || '',
  };
}

export async function reverseGeocodeCoords(lat: number, lng: number): Promise<OwnerLocation> {
  const res = await fetch('/api/maps/reverse-geocode', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ lat, lng }),
  });
  const data = (await res.json().catch(() => ({}))) as OwnerLocation & {
    quotaExceeded?: boolean;
    error?: string;
  };
  if (res.status === 429 || data.quotaExceeded) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
  if (!res.ok) {
    throw new Error(data.error || 'Manzilni aniqlab bo‘lmadi.');
  }
  const region = matchUzRegion(data.region);
  const district = matchUzDistrict(region, data.district);
  return {
    region,
    district,
    city: cleanPlaceLabel(data.city || ''),
    mahalla: cleanMahalla(data.mahalla || ''),
    street: cleanPlaceLabel(data.street || ''),
    formattedAddress: data.formattedAddress || '',
    placeId: data.placeId || '',
    lat,
    lng,
  };
}

export async function searchMapPlaces(params: {
  query: string;
  lat?: number;
  lng?: number;
  limit?: number;
}): Promise<MapPlaceCandidate[]> {
  const res = await fetch('/api/maps/search-places', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  const data = (await res.json().catch(() => ({}))) as {
    places?: MapPlaceCandidate[];
    quotaExceeded?: boolean;
  };
  if (res.status === 429 || data.quotaExceeded) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
  const places = Array.isArray(data.places) ? data.places : [];
  return places.map((p) => ({
    ...p,
    region: matchUzRegion(p.region),
    district: matchUzDistrict(p.region, p.district),
    mahalla: cleanMahalla(p.mahalla),
    distanceKm:
      typeof params.lat === 'number' && typeof params.lng === 'number'
        ? haversineKm(params.lat, params.lng, p.lat, p.lng)
        : p.distanceKm,
  }));
}

export async function fetchDistrictPlaces(params: {
  region?: string;
  district?: string;
  city?: string;
  lat?: number;
  lng?: number;
}): Promise<DistrictPlacesResult> {
  const builtIn = getBuiltInDistrictPlaces(params.region || '', params.district || '');
  try {
    const res = await fetch('/api/maps/district-places', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    const data = (await res.json().catch(() => ({}))) as Partial<DistrictPlacesResult> & {
      quotaExceeded?: boolean;
    };
    if (res.status === 429 || data.quotaExceeded) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    }
    return {
      cities: sortPlaceList([...(builtIn.cities || []), ...(data.cities || [])]),
      mahallas: sortPlaceList([...(builtIn.mahallas || []), ...(data.mahallas || [])]),
      streets: sortPlaceList([...(builtIn.streets || []), ...(data.streets || [])]),
      schools: sortPlaceList([...(builtIn.schools || []), ...(data.schools || [])], true),
    };
  } catch {
    return {
      cities: sortPlaceList(builtIn.cities || []),
      mahallas: sortPlaceList(builtIn.mahallas || []),
      streets: sortPlaceList(builtIn.streets || []),
      schools: sortPlaceList(builtIn.schools || [], true),
    };
  }
}
