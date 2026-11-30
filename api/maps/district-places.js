const SOLUTION_ID = 'gmp_mcp_codeassist_v1_aistudio';
const districtPlacesCache = new Map();
const DISTRICT_PLACES_TTL_MS = 60 * 60 * 1000;

function cleanPlaceLabel(raw) {
  return String(raw || '')
    .replace(/\s+/g, ' ')
    .replace(/^["'«]+|["'»]+$/g, '')
    .trim();
}

function isJunkPlaceLabel(val, region, district) {
  if (!val || val.length < 2) return true;
  const low = val.toLowerCase();
  if (/^[23456789cfghjmpqrvwx]{4}\+[23456789cfghjmpqrvwx]{2,}/i.test(val)) return true;
  if (/^\d{5,6}$/.test(val)) return true;
  if (/unnamed\s+road/i.test(low)) return true;
  const lowNorm = low.replace(/[‘’'`´ʼʻ]/g, "'");
  if (
    lowNorm === 'mahalla' ||
    lowNorm === 'mfy' ||
    lowNorm === 'maktab' ||
    lowNorm === "ko'cha" ||
    lowNorm === "o'zbekiston" ||
    lowNorm === 'uzbekistan' ||
    lowNorm === "mahalla fuqarolar yig'ini" ||
    lowNorm === 'mahalla mfy' ||
    lowNorm === 'mahalla guzari' ||
    lowNorm === 'guzar'
  ) {
    return true;
  }
  const norm = (s) =>
    String(s || '')
      .toLowerCase()
      .replace(/[‘’'`´ʼ]/g, '')
      .replace(/\b(tumani|shahri|viloyati|respublikasi)\b/g, '')
      .trim();
  if (region && norm(val) === norm(region)) return true;
  if (district && norm(val) === norm(district)) return true;
  return false;
}

function sortPlaceList(items, numericFirst = false) {
  const seen = new Set();
  const unique = [];
  for (const raw of items) {
    const cleaned = cleanPlaceLabel(raw);
    if (!cleaned) continue;
    const key = cleaned.toLowerCase().replace(/[‘’'`´ʼ]/g, "'");
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(cleaned);
  }
  return unique.sort((a, b) => {
    if (numericFirst) {
      const na = a.match(/^(\d+)/);
      const nb = b.match(/^(\d+)/);
      if (na && nb) return Number(na[1]) - Number(nb);
      if (na) return -1;
      if (nb) return 1;
    }
    return a.localeCompare(b, 'uz');
  });
}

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
  const lat = Number(body.lat);
  const lng = Number(body.lng);

  if (!region && !district) {
    return res.status(200).json({ cities: [], mahallas: [], streets: [], schools: [] });
  }

  const cacheKey = `${region.toLowerCase()}|${district.toLowerCase()}`;
  const cached = districtPlacesCache.get(cacheKey);
  if (cached && Date.now() - cached.ts < DISTRICT_PLACES_TTL_MS) {
    return res.status(200).json({ ...cached.data, cached: true });
  }

  const cities = [];
  const mahallas = [];
  const streets = [];
  const schools = [];

  if (region === 'Toshkent shahri') {
    cities.push('Toshkent');
  } else if (district && /shahri$/i.test(district)) {
    cities.push(district.replace(/\s+shahri$/i, '').trim());
  }

  const areaLabel = [district, region, "O'zbekiston"].filter(Boolean).join(', ');
  const apiKey = (
    process.env.VITE_GOOGLE_MAPS_API_KEY ||
    process.env.GOOGLE_MAPS_API_KEY ||
    ''
  ).trim();
  let quotaHit = false;

  const runPlacesSearch = async (textQuery) => {
    if (!apiKey || apiKey === 'MY_GOOGLE_MAPS_API_KEY') return [];
    const payloadBody = {
      textQuery,
      languageCode: 'uz',
      regionCode: 'uz',
      pageSize: 20,
    };
    if (Number.isFinite(lat) && Number.isFinite(lng) && (lat !== 0 || lng !== 0)) {
      payloadBody.locationBias = {
        circle: {
          center: { latitude: lat, longitude: lng },
          radius: 20000.0,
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
          'X-Goog-FieldMask': 'places.displayName,places.formattedAddress,places.addressComponents,places.types',
        },
        body: JSON.stringify(payloadBody),
      });
      const data = await r.json().catch(() => ({}));
      if (r.status === 429 || data?.error?.status === 'RESOURCE_EXHAUSTED') {
        quotaHit = true;
        return [];
      }
      return Array.isArray(data.places) ? data.places : [];
    } catch {
      return [];
    }
  };

  const collectAddressComponents = (item) => {
    for (const c of item.addressComponents || []) {
      const types = c.types || [];
      const txt = cleanPlaceLabel(c.longText || c.shortText);
      if (!txt || isJunkPlaceLabel(txt, region, district)) continue;
      if (types.includes('locality')) {
        cities.push(txt);
      } else if (
        types.includes('sublocality') ||
        types.includes('sublocality_level_1') ||
        types.includes('sublocality_level_2') ||
        types.includes('neighborhood')
      ) {
        mahallas.push(txt);
      } else if (types.includes('route')) {
        streets.push(txt);
      }
    }
  };

  if (apiKey && apiKey !== 'MY_GOOGLE_MAPS_API_KEY') {
    const [mahallaRes, streetRes, schoolRes, cityRes] = await Promise.all([
      runPlacesSearch(`mahalla MFY, ${areaLabel}`),
      runPlacesSearch(`ko'chasi, ${areaLabel}`),
      runPlacesSearch(`maktab, ${areaLabel}`),
      runPlacesSearch(`qishloq shaharcha, ${areaLabel}`),
    ]);

    for (const item of mahallaRes) {
      collectAddressComponents(item);
      const name = cleanPlaceLabel(item.displayName?.text);
      if (name && !isJunkPlaceLabel(name, region, district)) mahallas.push(name);
    }
    for (const item of streetRes) {
      collectAddressComponents(item);
      const name = cleanPlaceLabel(item.displayName?.text);
      if (name && !isJunkPlaceLabel(name, region, district)) {
        if (/ko['‘`’]?cha|prospekt|avenue|street|st\b|tor\b|mavze|shoh/i.test(name) || (item.types || []).includes('route')) {
          streets.push(name);
        }
      }
    }
    for (const item of schoolRes) {
      collectAddressComponents(item);
      const name = cleanPlaceLabel(item.displayName?.text);
      if (!name || isJunkPlaceLabel(name, region, district)) continue;
      const low = name.toLowerCase();
      if (/(vazirli|boshqarma|hokimiyat)/i.test(low) && !/maktab|litsey|gimnaz/i.test(low)) continue;
      const types = item.types || [];
      if (
        types.includes('school') ||
        types.includes('secondary_school') ||
        types.includes('primary_school') ||
        /maktab|litsey|gimnaz|idum|shkola|школа|school|\d+\s*-/i.test(low)
      ) {
        schools.push(name);
      }
    }
    for (const item of cityRes) {
      collectAddressComponents(item);
      const name = cleanPlaceLabel(item.displayName?.text);
      if (name && !isJunkPlaceLabel(name, region, district)) {
        const types = item.types || [];
        if (
          types.includes('locality') ||
          types.includes('administrative_area_level_3') ||
          types.includes('sublocality') ||
          /qishloq|shahar|shaharcha|poselka|ovul/i.test(name)
        ) {
          cities.push(name);
        }
      }
    }
  }

  if (!schools.length && !streets.length && !mahallas.length && !quotaHit) {
    const osmQuery = async (q) => {
      try {
        const u = `https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=15&countrycodes=uz&accept-language=uz,ru,en&q=${encodeURIComponent(q)}`;
        const r = await fetch(u, {
          headers: { 'User-Agent': 'KitobCoin/1.0 (https://kitobcoin.vercel.app)', Accept: 'application/json' },
        });
        if (!r.ok) return [];
        const arr = await r.json().catch(() => []);
        return Array.isArray(arr) ? arr : [];
      } catch {
        return [];
      }
    };

    const [osmMah, osmStr, osmSch] = await Promise.all([
      osmQuery(`mahalla, ${areaLabel}`),
      osmQuery(`ko'cha, ${areaLabel}`),
      osmQuery(`maktab, ${areaLabel}`),
    ]);

    for (const row of osmMah) {
      const a = row.address || {};
      if (a.city || a.town || a.village) cities.push(a.city || a.town || a.village);
      const m = row.name || a.neighbourhood || a.suburb || a.quarter || '';
      if (m && !isJunkPlaceLabel(m, region, district)) mahallas.push(m);
    }
    for (const row of osmStr) {
      const a = row.address || {};
      const st = row.name || a.road || '';
      if (st && !isJunkPlaceLabel(st, region, district)) streets.push(st);
    }
    for (const row of osmSch) {
      const sc = row.name || (row.display_name ? row.display_name.split(',')[0] : '');
      if (sc && !isJunkPlaceLabel(sc, region, district)) schools.push(sc);
    }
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
    cities: sortPlaceList(cities).slice(0, 40),
    mahallas: sortPlaceList(mahallas).slice(0, 50),
    streets: sortPlaceList(streets).slice(0, 50),
    schools: sortPlaceList(schools, true).slice(0, 60),
  };

  if (result.cities.length || result.mahallas.length || result.streets.length || result.schools.length) {
    districtPlacesCache.set(cacheKey, { ts: Date.now(), data: result });
  }

  return res.status(200).json(result);
}
