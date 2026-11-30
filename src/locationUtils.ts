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

export const UZ_DISTRICTS: Record<string, string[]> = {
  'Toshkent shahri': [
    'Bektemir tumani', 'Chilonzor tumani', 'Mirzo Ulug‘bek tumani', 'Mirobod tumani',
    'Olmazor tumani', 'Sergeli tumani', 'Shayxontohur tumani', 'Uchtepa tumani',
    'Yakkasaroy tumani', 'Yangihayot tumani', 'Yashnobod tumani', 'Yunusobod tumani',
  ],
  'Toshkent viloyati': [
    'Nurafshon shahri', 'Angren shahri', 'Bekobod shahri', 'Chirchiq shahri', 'Olmaliq shahri',
    'Ohangaron shahri', 'Yangiyo‘l shahri', 'Bekobod tumani', 'Bo‘ka tumani', 'Bo‘stonliq tumani',
    'Chinoz tumani', 'Oqqo‘rg‘on tumani', 'Ohangaron tumani', 'Parkent tumani', 'Piskent tumani',
    'Qibray tumani', 'Quyi Chirchiq tumani', 'O‘rta Chirchiq tumani', 'Toshkent tumani',
    'Yangiyo‘l tumani', 'Yuqori Chirchiq tumani', 'Zangiota tumani',
  ],
  'Samarqand viloyati': [
    'Samarqand shahri', 'Kattaqo‘rg‘on shahri', 'Bulung‘ur tumani', 'Ishtixon tumani',
    'Jomboy tumani', 'Kattaqo‘rg‘on tumani', 'Narpay tumani', 'Nurobod tumani',
    'Oqdaryo tumani', 'Paxtachi tumani', 'Payariq tumani', 'Pastdarg‘om tumani',
    'Qo‘shrabot tumani', 'Samarqand tumani', 'Toyloq tumani', 'Urgut tumani',
  ],
  'Farg‘ona viloyati': [
    'Farg‘ona shahri', 'Marg‘ilon shahri', 'Qo‘qon shahri', 'Quvasoy shahri',
    'Bag‘dod tumani', 'Beshariq tumani', 'Buvayda tumani', 'Dang‘ara tumani',
    'Farg‘ona tumani', 'Furqat tumani', 'Oltiariq tumani', 'O‘zbekiston tumani',
    'Qo‘shtepa tumani', 'Quva tumani', 'Rishton tumani', 'So‘x tumani',
    'Toshloq tumani', 'Uchko‘prik tumani', 'Yozyovon tumani',
  ],
  'Andijon viloyati': [
    'Andijon shahri', 'Xonobod shahri', 'Andijon tumani', 'Asaka tumani',
    'Baliqchi tumani', 'Bo‘ston tumani', 'Buloqboshi tumani', 'Izboskan tumani',
    'Jalaquduq tumani', 'Marhamat tumani', 'Oltinko‘l tumani', 'Paxtaobod tumani',
    'Qo‘rg‘ontepa tumani', 'Shahrixon tumani', 'Ulug‘nor tumani', 'Xo‘jaobod tumani',
  ],
  'Namangan viloyati': [
    'Namangan shahri', 'Chortoq tumani', 'Chust tumani', 'Davlatobod tumani',
    'Kosonsoy tumani', 'Mingbuloq tumani', 'Namangan tumani', 'Norin tumani',
    'Pop tumani', 'To‘raqo‘rg‘on tumani', 'Uchqo‘rg‘on tumani', 'Uychi tumani',
    'Yangi Namangan tumani', 'Yangiqo‘rg‘on tumani',
  ],
  'Buxoro viloyati': [
    'Buxoro shahri', 'Kogon shahri', 'Buxoro tumani', 'G‘ijduvon tumani',
    'Jondor tumani', 'Kogon tumani', 'Olot tumani', 'Peshku tumani',
    'Qorako‘l tumani', 'Qorovulbozor tumani', 'Romitan tumani', 'Shofirkon tumani',
    'Vobkent tumani',
  ],
  'Xorazm viloyati': [
    'Urganch shahri', 'Xiva shahri', 'Bog‘ot tumani', 'Gurlan tumani',
    'Hazorasp tumani', 'Qo‘shko‘pir tumani', 'Shovot tumani', 'Tuproqqal‘a tumani',
    'Urganch tumani', 'Xiva tumani', 'Xonqa tumani', 'Yangiariq tumani', 'Yangibozor tumani',
  ],
  'Qashqadaryo viloyati': [
    'Qarshi shahri', 'Shahrisabz shahri', 'Chiroqchi tumani', 'Dehqonobod tumani',
    'G‘uzor tumani', 'Kasbi tumani', 'Kitob tumani', 'Ko‘kdala tumani',
    'Koson tumani', 'Mirishkor tumani', 'Muborak tumani', 'Nishon tumani',
    'Qamashi tumani', 'Qarshi tumani', 'Shahrisabz tumani', 'Yakkabog‘ tumani',
  ],
  'Surxondaryo viloyati': [
    'Termiz shahri', 'Angor tumani', 'Bandixon tumani', 'Boysun tumani',
    'Denov tumani', 'Jarqo‘rg‘on tumani', 'Muzrabot tumani', 'Oltinsoy tumani',
    'Qiziriq tumani', 'Qumqo‘rg‘on tumani', 'Sariosiyo tumani', 'Sherobod tumani',
    'Sho‘rchi tumani', 'Termiz tumani', 'Uzun tumani',
  ],
  'Navoiy viloyati': [
    'Navoiy shahri', 'Zarafshon shahri', 'G‘ozg‘on shahri', 'Karmana tumani',
    'Konimex tumani', 'Navbahor tumani', 'Nurota tumani', 'Qiziltepa tumani',
    'Tomdi tumani', 'Uchquduq tumani', 'Xatirchi tumani',
  ],
  'Jizzax viloyati': [
    'Jizzax shahri', 'Arnasoy tumani', 'Baxmal tumani', 'Do‘stlik tumani',
    'Forish tumani', 'G‘allaorol tumani', 'Mirzacho‘l tumani', 'Paxtakor tumani',
    'Sharof Rashidov tumani', 'Yangiobod tumani', 'Zafarobod tumani', 'Zarbdor tumani', 'Zomin tumani',
  ],
  'Sirdaryo viloyati': [
    'Guliston shahri', 'Shirin shahri', 'Yangiyer shahri', 'Boyovut tumani',
    'Guliston tumani', 'Mirzaobod tumani', 'Oqoltin tumani', 'Sardoba tumani',
    'Sayxunobod tumani', 'Sirdaryo tumani', 'Xovos tumani',
  ],
  'Qoraqalpog‘iston Respublikasi': [
    'Nukus shahri', 'Amudaryo tumani', 'Beruniy tumani', 'Bo‘zatov tumani',
    'Chimboy tumani', 'Ellikqal‘a tumani', 'Kegeyli tumani', 'Mo‘ynoq tumani',
    'Nukus tumani', 'Qanliko‘l tumani', 'Qo‘ng‘irot tumani', 'Qorao‘zak tumani',
    'Shumanay tumani', 'Taxiatosh tumani', 'Taxtako‘pir tumani', 'To‘rtko‘l tumani', 'Xo‘jayli tumani',
  ],
};

export const UZ_REGION_COORDS: Record<string, { lat: number; lng: number }> = {
  'Toshkent shahri': { lat: 41.2995, lng: 69.2401 },
  'Toshkent viloyati': { lat: 41.0333, lng: 69.3667 },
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

export const UZ_DISTRICT_COORDS: Record<string, { lat: number; lng: number }> = {
  'bektemir': { lat: 41.2136, lng: 69.3356 },
  'chilonzor': { lat: 41.2752, lng: 69.2044 },
  'mirzo ulugbek': { lat: 41.3372, lng: 69.3324 },
  'mirobod': { lat: 41.2896, lng: 69.2775 },
  'olmazor': { lat: 41.3478, lng: 69.2186 },
  'sergeli': { lat: 41.2242, lng: 69.2211 },
  'shayxontohur': { lat: 41.3208, lng: 69.2286 },
  'uchtepa': { lat: 41.2889, lng: 69.1778 },
  'yakkasaroy': { lat: 41.2797, lng: 69.2547 },
  'yangihayot': { lat: 41.1995, lng: 69.1986 },
  'yashnobod': { lat: 41.2917, lng: 69.3358 },
  'yunusobod': { lat: 41.3636, lng: 69.2869 },
  'chirchiq': { lat: 41.4689, lng: 69.5822 },
  'olmaliq': { lat: 40.8447, lng: 69.5983 },
  'angren': { lat: 41.0167, lng: 70.1436 },
  'bekobod': { lat: 40.2208, lng: 69.2697 },
  'yangiyol': { lat: 41.1122, lng: 69.0472 },
  'nurafshon': { lat: 41.0358, lng: 69.3547 },
  'urgut': { lat: 39.4022, lng: 67.2431 },
  'kattaqorgon': { lat: 39.8989, lng: 66.2561 },
  'qoqon': { lat: 40.5286, lng: 70.9425 },
  'margilon': { lat: 40.4711, lng: 71.7247 },
  'quvasoy': { lat: 40.2972, lng: 71.9803 },
  'asaka': { lat: 40.6417, lng: 72.2386 },
  'shahrixon': { lat: 40.7133, lng: 72.0572 },
  'chust': { lat: 41.0033, lng: 71.2378 },
  'kosonsoy': { lat: 41.2492, lng: 71.5472 },
  'gijduvon': { lat: 40.1003, lng: 64.6836 },
  'kogon': { lat: 39.7228, lng: 64.5517 },
  'urganch': { lat: 41.5503, lng: 60.6319 },
  'xiva': { lat: 41.3783, lng: 60.3639 },
  'hazorasp': { lat: 41.3144, lng: 61.0742 },
  'gurlan': { lat: 41.8444, lng: 60.3917 },
  'shovot': { lat: 41.6556, lng: 60.3022 },
  'xonqa': { lat: 41.4778, lng: 60.7778 },
  'shahrisabz': { lat: 39.0578, lng: 66.8342 },
  'kitob': { lat: 39.0844, lng: 66.8331 },
  'denov': { lat: 38.2675, lng: 67.8989 },
  'zarafshon': { lat: 41.5756, lng: 64.2056 },
  'zomin': { lat: 39.9606, lng: 68.3958 },
  'yangiyer': { lat: 40.275, lng: 68.8225 },
  'beruniy': { lat: 41.6911, lng: 60.7525 },
  'tortkol': { lat: 41.5503, lng: 61.0003 },
  'qongirot': { lat: 43.0425, lng: 58.8503 },
  'xojayli': { lat: 42.4008, lng: 59.4503 },
};

function normKey(s?: string): string {
  return String(s || '')
    .toLowerCase()
    .replace(/[‘’'`´ʼ]/g, '')
    .replace(/\b(tumani|shahri|viloyati|respublikasi|tuman|shahar)\b/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getDistrictsForRegion(region?: string): string[] {
  const matched = matchUzRegion(region);
  return matched && UZ_DISTRICTS[matched] ? UZ_DISTRICTS[matched] : [];
}

export function matchUzRegion(rawRegion?: string): string {
  const r = normKey(rawRegion);
  if (!r) return '';
  for (const reg of UZ_REGIONS) {
    if (normKey(reg) === r || reg.toLowerCase() === String(rawRegion || '').trim().toLowerCase()) {
      return reg;
    }
  }
  if (r.includes('tashkent city') || r === 'tashkent' || r === 'toshkent' || r.includes('тошкент ш')) return 'Toshkent shahri';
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
  if (r.includes('karakalpak') || r.includes('qoraqalpo') || r.includes('каракалпак')) return 'Qoraqalpog‘iston Respublikasi';
  return String(rawRegion || '').trim();
}

export function matchUzDistrict(region?: string, rawDistrict?: string): string {
  const clean = String(rawDistrict || '').trim();
  if (!clean) return '';
  const list = getDistrictsForRegion(region);
  if (!list.length) return clean;
  const target = normKey(clean);
  const exact = list.find((d) => normKey(d) === target);
  if (exact) return exact;
  const partial = list.find((d) => {
    const dk = normKey(d);
    return dk.includes(target) || target.includes(dk);
  });
  return partial || clean;
}

export function getRegionCoords(region?: string): { lat: number; lng: number } {
  if (!region) return UZ_REGION_COORDS['Toshkent shahri'];
  const matched = matchUzRegion(region);
  if (matched && UZ_REGION_COORDS[matched]) return UZ_REGION_COORDS[matched];
  return UZ_REGION_COORDS['Toshkent shahri'];
}

export function getLocationCoords(loc?: OwnerLocation | null): {
  lat: number;
  lng: number;
  precision: 'gps' | 'district' | 'region';
} {
  if (loc && typeof loc.lat === 'number' && typeof loc.lng === 'number' && Number.isFinite(loc.lat) && Number.isFinite(loc.lng)) {
    return { lat: loc.lat, lng: loc.lng, precision: 'gps' };
  }
  const dk = normKey(loc?.district);
  if (dk && UZ_DISTRICT_COORDS[dk]) {
    return { ...UZ_DISTRICT_COORDS[dk], precision: 'district' };
  }
  const ck = normKey(loc?.city);
  if (ck && UZ_DISTRICT_COORDS[ck]) {
    return { ...UZ_DISTRICT_COORDS[ck], precision: 'district' };
  }
  return { ...getRegionCoords(loc?.region), precision: 'region' };
}

export function sameLocationText(a?: OwnerLocation | null, b?: OwnerLocation | null): boolean {
  if (!a || !b) return false;
  const regA = normKey(matchUzRegion(a.region));
  const regB = normKey(matchUzRegion(b.region));
  if (!regA || regA !== regB) return false;

  const distA = normKey(a.district);
  const distB = normKey(b.district);
  if (distA && distB && distA !== distB) return false;

  const cityA = normKey(a.city);
  const cityB = normKey(b.city);
  if (cityA && cityB && cityA !== cityB) return false;

  const mahA = normKey(a.mahalla);
  const mahB = normKey(b.mahalla);
  if (mahA && mahB && mahA !== mahB) return false;

  const strA = normKey(a.street);
  const strB = normKey(b.street);
  if (strA && strB && strA !== strB) return false;

  const schA = normKey(a.school);
  const schB = normKey(b.school);
  if (schA && schB && schA !== schB) return false;

  return Boolean(distA && distB) || Boolean(cityA && cityB) || Boolean(schA && schB);
}

export function cleanMahalla(raw?: string): string {
  const s = String(raw || '').trim().replace(/\s+/g, ' ');
  if (!s) return '';
  return s.replace(/(\bMFY)(\s+MFY)+$/i, 'MFY').trim();
}

export function normalizeOwnerLocation(loc?: OwnerLocation | null): OwnerLocation | null {
  if (!loc || typeof loc !== 'object') return null;
  const region = matchUzRegion(loc.region);
  const district = matchUzDistrict(region, loc.district);
  const cleaned: OwnerLocation = {
    region,
    district,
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

export async function getBestGeoPosition(): Promise<GeolocationPosition> {
  if (!navigator.geolocation) {
    throw new Error('Brauzeringizda GPS aniqlash mavjud emas.');
  }
  const ask = (opts: PositionOptions) =>
    new Promise<GeolocationPosition>((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, opts);
    });

  try {
    return await ask({ enableHighAccuracy: true, timeout: 7000, maximumAge: 60000 });
  } catch (err: unknown) {
    const code = (err as { code?: number } | null)?.code;
    if (code === 1) throw err; // Permission denied: don't prompt twice
    return await ask({ enableHighAccuracy: false, timeout: 12000, maximumAge: 300000 });
  }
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

async function nominatimSearch(queryText: string) {
  const osmRes = await fetch(
    `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=uz&accept-language=uz,ru,en&q=${encodeURIComponent(queryText)}`
  );
  if (!osmRes.ok) return null;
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
  return null;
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
  } catch {
    // Fallback below
  }

  if (!parts.length) {
    throw new Error('Manzil maydonlari bo‘sh.');
  }

  // Progressive Nominatim queries (from most specific down to district/region)
  const tiers: string[][] = payload.address?.trim()
    ? [[payload.address.trim()]]
    : [
        [payload.school, payload.street, payload.mahalla, payload.city, payload.district, payload.region],
        [payload.street, payload.mahalla, payload.city, payload.district, payload.region],
        [payload.mahalla, payload.city, payload.district, payload.region],
        [payload.city, payload.district, payload.region],
        [payload.district, payload.region],
        [payload.region],
      ].map((arr) => arr.map((s) => (s || '').trim()).filter(Boolean));

  const seenQueries = new Set<string>();
  for (const tier of tiers) {
    if (!tier.length) continue;
    const raw = tier.join(', ');
    const q = raw + (raw.toLowerCase().includes('zbekiston') ? '' : ", O'zbekiston");
    if (seenQueries.has(q)) continue;
    seenQueries.add(q);
    try {
      const hit = await nominatimSearch(q);
      if (hit) return hit;
    } catch {
      // try broader query
    }
  }

  // Known district/region center fallback so same-district books never jump to wrong city center
  if (payload.region || payload.district || payload.city) {
    const c = getLocationCoords(payload);
    return {
      lat: c.lat,
      lng: c.lng,
      formattedAddress: parts.join(', '),
      placeId: '',
    };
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
      const reg = matchUzRegion(data.region || '');
      return {
        lat: data.lat ?? lat,
        lng: data.lng ?? lng,
        formattedAddress: data.formattedAddress || '',
        region: reg,
        district: matchUzDistrict(reg, data.district || ''),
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
      const region = matchUzRegion(
        a.state ||
          a.region ||
          (a.city && a.city.toLowerCase().includes('toshkent') ? 'Toshkent shahri' : '')
      );
      return {
        lat,
        lng,
        formattedAddress: data.display_name || '',
        region,
        district: matchUzDistrict(region, a.city_district || a.county || a.district || ''),
        city: a.city || a.town || a.village || '',
        mahalla: cleanMahalla(a.neighbourhood || a.suburb || a.quarter || a.residential || ''),
        street: [a.road, a.house_number].filter(Boolean).join(', '),
      };
    }
  }
  throw new Error('Manzil aniqlanmadi.');
}

export interface DistrictPlacesResult {
  cities: string[];
  mahallas: string[];
  streets: string[];
  schools: string[];
}

const districtPlacesClientCache = new Map<string, Promise<DistrictPlacesResult>>();

export async function fetchDistrictPlaces(payload: {
  region?: string;
  district?: string;
  lat?: number;
  lng?: number;
}): Promise<DistrictPlacesResult> {
  const region = (payload.region || '').trim();
  const district = (payload.district || '').trim();
  if (!region && !district) {
    return { cities: [], mahallas: [], streets: [], schools: [] };
  }

  const key = `${region.toLowerCase()}|${district.toLowerCase()}`;
  const existing = districtPlacesClientCache.get(key);
  if (existing) return existing;

  const promise = (async (): Promise<DistrictPlacesResult> => {
    try {
      const coords =
        typeof payload.lat === 'number' && typeof payload.lng === 'number' && Number.isFinite(payload.lat) && Number.isFinite(payload.lng)
          ? { lat: payload.lat, lng: payload.lng }
          : getLocationCoords({ region, district });

      const res = await fetch('/api/maps/district-places', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          region,
          district,
          lat: coords.lat,
          lng: coords.lng,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as Partial<DistrictPlacesResult> & {
        quotaExceeded?: boolean;
      };
      if (res.status === 429 || data.quotaExceeded) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      }
      if (res.ok) {
        return {
          cities: Array.isArray(data.cities) ? data.cities : [],
          mahallas: Array.isArray(data.mahallas) ? data.mahallas : [],
          streets: Array.isArray(data.streets) ? data.streets : [],
          schools: Array.isArray(data.schools) ? data.schools : [],
        };
      }
    } catch {
      // Fallback below
    }
    districtPlacesClientCache.delete(key);
    return {
      cities:
        region === 'Toshkent shahri'
          ? ['Toshkent']
          : district && /shahri$/i.test(district)
            ? [district.replace(/\s+shahri$/i, '').trim()]
            : [],
      mahallas: [],
      streets: [],
      schools: [],
    };
  })();

  districtPlacesClientCache.set(key, promise);
  return promise;
}

