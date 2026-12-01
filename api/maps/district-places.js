import {
  getBuiltInDistrictPlaces,
  cleanPlaceLabel,
  sortPlaceList,
  belongsToArea,
  isValidCityLabel,
  isValidMahallaLabel,
  isValidStreetLabel,
  isValidSchoolLabel,
} from './uz-places-data.js';

const SOLUTION_ID = 'gmp_mcp_codeassist_v1_aistudio';
const districtPlacesCache = new Map();
const DISTRICT_PLACES_TTL_MS = 6 * 60 * 60 * 1000;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON' });
    }
  }
  body = body || {};

  const region = typeof body.region === 'string' ? body.region.trim() : '';
  const district = typeof body.district === 'string' ? body.district.trim() : '';
  const city = typeof body.city === 'string' ? body.city.trim() : '';
  const lat = Number(body.lat);
  const lng = Number(body.lng);

  if (!region && !district) {
    return res.status(200).json({ cities: [], mahallas: [], streets: [], schools: [] });
  }

  const cacheKey = `${region.toLowerCase()}|${district.toLowerCase()}|${city.toLowerCase()}`;
  const cached = districtPlacesCache.get(cacheKey);
  if (cached && Date.now() - cached.ts < DISTRICT_PLACES_TTL_MS) {
    return res.status(200).json({ ...cached.data, cached: true });
  }

  const builtIn = getBuiltInDistrictPlaces(region, district);
  const cities = [...builtIn.cities];
  const mahallas = [...builtIn.mahallas];
  const streets = [...builtIn.streets];
  const schools = [...builtIn.schools];

  const isTashkentCity = region.toLowerCase().includes('toshkent shah');

  if (isTashkentCity) {
    cities.push('Toshkent');
  } else if (district && /shahri$/i.test(district)) {
    cities.push(district.replace(/\s+shahri$/i, '').trim());
  }
  if (city && !isTashkentCity) cities.push(city);

  const areaLabel = [city, district, region, "O'zbekiston"].filter(Boolean).join(', ');
  const apiKey = (
    process.env.VITE_GOOGLE_MAPS_API_KEY ||
    process.env.GOOGLE_MAPS_API_KEY ||
    ''
  ).trim();
  let quotaHit = false;

  const runPlacesSearch = async (textQuery, maxPages = 2) => {
    if (!apiKey || apiKey === 'MY_GOOGLE_MAPS_API_KEY') return [];
    const collected = [];
    let pageToken;

    for (let page = 0; page < maxPages; page++) {
      const payloadBody = {
        textQuery,
        languageCode: 'uz',
        regionCode: 'uz',
        pageSize: 20,
      };
      if (pageToken) payloadBody.pageToken = pageToken;
      if (Number.isFinite(lat) && Number.isFinite(lng) && (lat !== 0 || lng !== 0)) {
        payloadBody.locationBias = {
          circle: {
            center: { latitude: lat, longitude: lng },
            radius: isTashkentCity ? 7000.0 : 20000.0,
          },
        };
      }
      try {
        const r = await fetch('https://places.googleapis.com/v1/places:searchText', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Goog-Api-Key': apiKey,
            'X-Goog-Maps-Solution-ID': SOLUTION_ID,
            'X-Goog-FieldMask':
              'places.displayName,places.formattedAddress,places.addressComponents,places.types,nextPageToken',
          },
          body: JSON.stringify(payloadBody),
        });
        const data = await r.json().catch(() => ({}));
        if (r.status === 429 || data?.error?.status === 'RESOURCE_EXHAUSTED') {
          quotaHit = true;
          break;
        }
        if (Array.isArray(data.places)) {
          collected.push(...data.places);
        }
        if (!data.nextPageToken || !Array.isArray(data.places) || data.places.length < 15) {
          break;
        }
        pageToken = data.nextPageToken;
      } catch {
        break;
      }
    }
    return collected;
  };

  const collectAddressComponents = (item) => {
    if (!belongsToArea(item.formattedAddress, item.addressComponents, region, district)) return;
    for (const c of item.addressComponents || []) {
      const types = c.types || [];
      const txt = cleanPlaceLabel(c.longText || c.shortText);
      if (!txt) continue;
      if (types.includes('locality')) {
        if (!isTashkentCity && isValidCityLabel(txt, region, district)) cities.push(txt);
      } else if (
        types.includes('sublocality') ||
        types.includes('sublocality_level_1') ||
        types.includes('sublocality_level_2') ||
        types.includes('neighborhood')
      ) {
        if (isValidMahallaLabel(txt, region, district)) mahallas.push(txt);
      } else if (types.includes('route')) {
        if (isValidStreetLabel(txt, region, district)) streets.push(txt);
      }
    }
  };

  const osmQuery = async (q) => {
    try {
      const u = `https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=40&countrycodes=uz&accept-language=uz,ru,en&q=${encodeURIComponent(q)}`;
      const r = await fetch(u, {
        headers: { 'User-Agent': 'KitobCoin/1.0 (https://kitobcoin.vercel.app)', Accept: 'application/json' },
        signal: AbortSignal.timeout(4500),
      });
      if (!r.ok) return [];
      const arr = await r.json().catch(() => []);
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  };

  const placesTask =
    apiKey && apiKey !== 'MY_GOOGLE_MAPS_API_KEY'
      ? Promise.all([
          runPlacesSearch(`mahalla MFY, ${areaLabel}`, 3),
          runPlacesSearch(`mahalla fuqarolar yig'ini, ${areaLabel}`, 2),
          runPlacesSearch(`ko'chasi, ${areaLabel}`, 3),
          runPlacesSearch(`ulitsa street shoh ko'chasi, ${areaLabel}`, 2),
          runPlacesSearch(`maktab, ${areaLabel}`, 3),
          runPlacesSearch(`umumiy o'rta ta'lim maktabi, ${areaLabel}`, 2),
          runPlacesSearch(`ixtisoslashtirilgan maktab IDUM litsey gimnaziya, ${areaLabel}`, 2),
          isTashkentCity ? Promise.resolve([]) : runPlacesSearch(`qishloq shaharcha QFY, ${areaLabel}`, 2),
        ])
      : Promise.resolve([[], [], [], [], [], [], [], []]);

  const osmTask = Promise.all([
    osmQuery(`mahalla, ${areaLabel}`),
    osmQuery(`ko'cha, ${areaLabel}`),
    osmQuery(`maktab, ${areaLabel}`),
    isTashkentCity ? Promise.resolve([]) : osmQuery(`qishloq, ${areaLabel}`),
  ]);

  const [placesResults, osmResults] = await Promise.all([placesTask, osmTask]);
  const [mahRes1, mahRes2, strRes1, strRes2, schRes1, schRes2, schRes3, cityRes] = placesResults;
  const [osmMah, osmStr, osmSch, osmCity] = osmResults;

  for (const item of [...mahRes1, ...mahRes2]) {
    if (!belongsToArea(item.formattedAddress, item.addressComponents, region, district)) continue;
    collectAddressComponents(item);
    const name = cleanPlaceLabel(item.displayName?.text);
    if (isValidMahallaLabel(name, region, district)) mahallas.push(name);
  }
  for (const item of [...strRes1, ...strRes2]) {
    if (!belongsToArea(item.formattedAddress, item.addressComponents, region, district)) continue;
    collectAddressComponents(item);
    const name = cleanPlaceLabel(item.displayName?.text);
    if (
      isValidStreetLabel(name, region, district) &&
      (/ko['‘`’]?cha|prospekt|avenue|street|tor\b|berk\b|mavze|shoh|yo['‘`’]?li|xiyobon|daha|massiv|guzar/i.test(name) ||
        (item.types || []).includes('route'))
    ) {
      streets.push(name);
    }
  }
  for (const item of [...schRes1, ...schRes2, ...schRes3]) {
    if (!belongsToArea(item.formattedAddress, item.addressComponents, region, district)) continue;
    collectAddressComponents(item);
    const name = cleanPlaceLabel(item.displayName?.text);
    const types = item.types || [];
    if (
      isValidSchoolLabel(name, region, district) &&
      (types.includes('school') ||
        types.includes('secondary_school') ||
        types.includes('primary_school') ||
        /maktab|litsey|gimnaz|idum|imi|ixtisos|internat|prezident|ijod|school|\d+\s*-/i.test(name))
    ) {
      schools.push(name);
    }
  }
  for (const item of cityRes) {
    if (isTashkentCity || !belongsToArea(item.formattedAddress, item.addressComponents, region, district)) continue;
    collectAddressComponents(item);
    const name = cleanPlaceLabel(item.displayName?.text);
    const types = item.types || [];
    if (
      isValidCityLabel(name, region, district) &&
      (types.includes('locality') ||
        types.includes('administrative_area_level_3') ||
        /qishloq|shahar|shaharcha|poselka|ovul/i.test(name))
    ) {
      cities.push(name);
    }
  }

  for (const row of [...osmMah, ...osmCity]) {
    if (row.display_name && !belongsToArea(row.display_name, null, region, district)) continue;
    const a = row.address || {};
    const cName = cleanPlaceLabel(a.city || a.town || a.village || a.hamlet || '');
    if (!isTashkentCity && isValidCityLabel(cName, region, district)) cities.push(cName);
    const m = cleanPlaceLabel(row.name || a.neighbourhood || a.suburb || a.quarter || '');
    if (isValidMahallaLabel(m, region, district)) mahallas.push(m);
  }
  for (const row of osmStr) {
    if (row.display_name && !belongsToArea(row.display_name, null, region, district)) continue;
    const a = row.address || {};
    const st = cleanPlaceLabel(row.name || a.road || '');
    if (isValidStreetLabel(st, region, district)) streets.push(st);
  }
  for (const row of osmSch) {
    if (row.display_name && !belongsToArea(row.display_name, null, region, district)) continue;
    const sc = cleanPlaceLabel(row.name || (row.display_name ? row.display_name.split(',')[0] : ''));
    if (isValidSchoolLabel(sc, region, district)) schools.push(sc);
  }

  if (quotaHit && !schools.length && !streets.length && !mahallas.length) {
    return res.status(429).json({
      error: 'Xarita qidiruv kvotasi tugadi.',
      quotaExceeded: true,
      cities: sortPlaceList(cities),
      mahallas: [],
      streets: [],
      schools: [],
    });
  }

  const result = {
    cities: sortPlaceList(cities).slice(0, 200),
    mahallas: sortPlaceList(mahallas).slice(0, 350),
    streets: sortPlaceList(streets).slice(0, 350),
    schools: sortPlaceList(schools, true).slice(0, 350),
  };

  if (result.cities.length || result.mahallas.length || result.streets.length || result.schools.length) {
    districtPlacesCache.set(cacheKey, { ts: Date.now(), data: result });
  }

  return res.status(200).json(result);
}
