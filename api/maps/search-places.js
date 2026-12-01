const SOLUTION_ID = 'gmp_mcp_codeassist_v1_aistudio';

function extractUzParts(components = []) {
  let region = '';
  let district = '';
  let city = '';
  let mahalla = '';
  let street = '';

  for (const c of components) {
    const types = c.types || [];
    const name = c.longText || c.shortText || '';
    if (!name) continue;
    if (types.includes('administrative_area_level_1') && !region) {
      region = name;
    } else if (types.includes('administrative_area_level_2') && !district) {
      district = name;
    } else if (types.includes('locality') && !city) {
      city = name;
    } else if (
      (types.includes('sublocality') ||
        types.includes('sublocality_level_1') ||
        types.includes('neighborhood')) &&
      !mahalla
    ) {
      mahalla = name;
    } else if (types.includes('route') && !street) {
      street = name;
    }
  }
  return { region, district, city, mahalla, street };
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

  const rawQuery = typeof body.query === 'string' ? body.query.trim() : '';
  const biasLat = Number(body.lat);
  const biasLng = Number(body.lng);
  const limit = Math.max(1, Math.min(8, Number(body.limit) || 6));

  if (rawQuery.length < 2) {
    return res.status(200).json({ places: [] });
  }

  const apiKey = (
    process.env.VITE_GOOGLE_MAPS_API_KEY ||
    process.env.GOOGLE_MAPS_API_KEY ||
    ''
  ).trim();
  const queryText = rawQuery.toLowerCase().includes('zbekiston') ? rawQuery : `${rawQuery}, O'zbekiston`;

  const out = [];
  const seen = new Set();
  const addCandidate = (item) => {
    if (!Number.isFinite(item.lat) || !Number.isFinite(item.lng)) return;
    const key = `${item.name.toLowerCase()}|${item.lat.toFixed(4)}|${item.lng.toFixed(4)}`;
    if (seen.has(key)) return;
    seen.add(key);
    out.push(item);
  };

  if (apiKey && apiKey !== 'MY_GOOGLE_MAPS_API_KEY') {
    const payloadBody = {
      textQuery: rawQuery,
      languageCode: 'uz',
      regionCode: 'uz',
      pageSize: Math.min(10, limit + 2),
    };
    if (Number.isFinite(biasLat) && Number.isFinite(biasLng) && (biasLat !== 0 || biasLng !== 0)) {
      payloadBody.locationBias = {
        circle: {
          center: { latitude: biasLat, longitude: biasLng },
          radius: 35000.0,
        },
      };
    }
    try {
      const response = await fetch('https://places.googleapis.com/v1/places:searchText', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': apiKey,
          'X-Goog-Maps-Solution-ID': SOLUTION_ID,
          'X-Goog-FieldMask':
            'places.id,places.displayName,places.formattedAddress,places.location,places.addressComponents,places.types',
        },
        body: JSON.stringify(payloadBody),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok && Array.isArray(data.places)) {
        for (let i = 0; i < data.places.length; i++) {
          const p = data.places[i];
          const lat = Number(p.location?.latitude);
          const lng = Number(p.location?.longitude);
          if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;
          const parts = extractUzParts(p.addressComponents || []);
          const name = (p.displayName?.text || '').trim() || (p.formattedAddress || rawQuery).split(',')[0].trim();
          addCandidate({
            id: p.id || `gp_${i}_${lat.toFixed(4)}`,
            name,
            formattedAddress: p.formattedAddress || name,
            lat,
            lng,
            ...parts,
          });
          if (out.length >= limit) break;
        }
        if (out.length > 0) {
          return res.status(200).json({ places: out });
        }
      } else {
        const statusStr = data?.error?.status || '';
        if (response.status === 429 || statusStr === 'RESOURCE_EXHAUSTED') {
          return res.status(429).json({
            error: data?.error?.message || 'Qidiruv kvotasi tugadi.',
            quotaExceeded: true,
            places: [],
          });
        }
      }
    } catch {
      // Fall through to Nominatim
    }
  }

  try {
    const osmUrl = `https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=${limit}&countrycodes=uz&accept-language=uz,ru,en&q=${encodeURIComponent(queryText)}`;
    const r = await fetch(osmUrl, {
      headers: { 'User-Agent': 'KitobCoin/1.0 (https://kitobcoin.vercel.app)', Accept: 'application/json' },
    });
    const arr = await r.json().catch(() => []);
    if (Array.isArray(arr)) {
      for (let i = 0; i < arr.length; i++) {
        const row = arr[i];
        const lat = Number(row.lat);
        const lng = Number(row.lon);
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;
        const a = row.address || {};
        const region = a.state || a.region || (a.city && a.city.toLowerCase().includes('toshkent') ? 'Toshkent shahri' : '');
        const district = a.city_district || a.county || a.district || '';
        const city = a.city || a.town || a.village || '';
        const mahalla = a.neighbourhood || a.suburb || a.quarter || a.residential || '';
        const street = [a.road, a.house_number].filter(Boolean).join(', ');
        const name = (row.name || (row.display_name || '').split(',')[0] || rawQuery).trim();
        addCandidate({
          id: row.place_id ? String(row.place_id) : `osm_${i}`,
          name,
          formattedAddress: row.display_name || name,
          lat,
          lng,
          region,
          district,
          city,
          mahalla,
          street,
        });
      }
    }
    return res.status(200).json({ places: out.slice(0, limit) });
  } catch {
    return res.status(200).json({ places: [] });
  }
}
