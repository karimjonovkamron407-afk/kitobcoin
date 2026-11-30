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
    if (types.includes('administrative_area_level_1') && !region) region = name;
    else if (types.includes('administrative_area_level_2') && !district) district = name;
    else if (types.includes('locality') && !city) city = name;
    else if ((types.includes('sublocality') || types.includes('sublocality_level_1') || types.includes('neighborhood')) && !mahalla) mahalla = name;
    else if (types.includes('route') && !street) street = name;
  }
  return { region, district, city, mahalla, street };
}

async function nominatimReverse(lat, lng) {
  const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(String(lat))}&lon=${encodeURIComponent(String(lng))}&accept-language=uz,ru,en`;
  const r = await fetch(url, {
    headers: {
      'User-Agent': 'KitobCoin/1.0 (https://kitobcoin.vercel.app)',
      'Accept': 'application/json',
    },
  });
  if (!r.ok) return null;
  const data = await r.json().catch(() => null);
  if (!data) return null;
  const a = data.address || {};
  const region = a.state || a.region || (a.city && String(a.city).toLowerCase().includes('toshkent') ? 'Toshkent shahri' : '');
  const district = a.city_district || a.county || a.district || '';
  const city = a.city || a.town || a.village || '';
  const mahalla = a.neighbourhood || a.suburb || a.quarter || a.residential || '';
  const street = [a.road, a.house_number].filter(Boolean).join(', ');
  return {
    lat,
    lng,
    formattedAddress: data.display_name || '',
    placeId: data.place_id ? String(data.place_id) : '',
    region,
    district,
    city,
    mahalla,
    street,
  };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const apiKey = (
    process.env.VITE_GOOGLE_MAPS_API_KEY ||
    process.env.GOOGLE_MAPS_API_KEY ||
    ''
  ).trim();

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { return res.status(400).json({ error: 'Invalid JSON' }); }
  }
  body = body || {};

  const lat = Number(body.lat);
  const lng = Number(body.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
    return res.status(400).json({ error: 'Koordinatalar noto‘g‘ri.' });
  }

  if (apiKey && apiKey !== 'MY_GOOGLE_MAPS_API_KEY') {
    const url = `https://geocode.googleapis.com/v4/geocode/location?location.latitude=${encodeURIComponent(String(lat))}&location.longitude=${encodeURIComponent(String(lng))}&languageCode=uz`;
    try {
      const response = await fetch(url, {
        headers: {
          'X-Goog-Api-Key': apiKey,
          'X-Goog-Maps-Solution-ID': SOLUTION_ID,
          'X-Goog-FieldMask': 'results.placeId,results.location,results.formattedAddress,results.addressComponents',
        },
      });
      const payload = await response.json().catch(() => ({}));
      if (response.ok) {
        const first = payload.results?.[0];
        if (first) {
          const parts = extractUzParts(first.addressComponents || []);
          return res.status(200).json({
            lat,
            lng,
            formattedAddress: first.formattedAddress || '',
            placeId: first.placeId || '',
            ...parts,
          });
        }
      } else {
        const statusStr = payload?.error?.status || '';
        const isQuota = response.status === 429 || statusStr === 'RESOURCE_EXHAUSTED';
        if (isQuota) {
          return res.status(429).json({
            error: payload?.error?.message || 'Xarita kvotasi tugadi.',
            quotaExceeded: true,
            status: statusStr,
          });
        }
      }
    } catch {
      // Fall through to Nominatim fallback below
    }
  }

  try {
    const osm = await nominatimReverse(lat, lng);
    if (osm) return res.status(200).json(osm);
    return res.status(404).json({ error: 'Ushbu nuqta bo‘yicha manzil topilmadi.' });
  } catch {
    return res.status(500).json({ error: 'Manzilni teskari aniqlashda xatolik.' });
  }
}
