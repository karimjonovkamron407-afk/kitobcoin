const SOLUTION_ID = 'gmp_mcp_codeassist_v1_aistudio';

async function nominatimGeocode(queryText) {
  const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=uz&accept-language=uz,ru,en&q=${encodeURIComponent(queryText)}`;
  const r = await fetch(url, {
    headers: {
      'User-Agent': 'KitobCoin/1.0 (https://kitobcoin.vercel.app)',
      'Accept': 'application/json',
    },
  });
  if (!r.ok) return null;
  const arr = await r.json().catch(() => []);
  const first = Array.isArray(arr) ? arr[0] : null;
  if (!first) return null;
  const lat = Number(first.lat);
  const lng = Number(first.lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  return {
    lat,
    lng,
    formattedAddress: first.display_name || queryText,
    placeId: first.place_id ? String(first.place_id) : '',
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

  const rawAddress = typeof body.address === 'string' ? body.address.trim() : '';
  const region = typeof body.region === 'string' ? body.region.trim() : '';
  const district = typeof body.district === 'string' ? body.district.trim() : '';
  const city = typeof body.city === 'string' ? body.city.trim() : '';
  const mahalla = typeof body.mahalla === 'string' ? body.mahalla.trim() : '';
  const street = typeof body.street === 'string' ? body.street.trim() : '';
  const school = typeof body.school === 'string' ? body.school.trim() : '';

  const parts = rawAddress
    ? [rawAddress]
    : [school, street, mahalla, city, district, region].filter(Boolean);

  if (!parts.length) {
    return res.status(400).json({ error: 'Manzil maydonlari bo‘sh.' });
  }

  const queryText = parts.join(', ') + (parts.join(', ').toLowerCase().includes('zbekiston') ? '' : ", O'zbekiston");

  if (apiKey && apiKey !== 'MY_GOOGLE_MAPS_API_KEY') {
    const url = `https://geocode.googleapis.com/v4/geocode/address/${encodeURIComponent(queryText)}?regionCode=uz&languageCode=uz`;
    try {
      const response = await fetch(url, {
        headers: {
          'X-Goog-Api-Key': apiKey,
          'X-Goog-Maps-Solution-ID': SOLUTION_ID,
          'X-Goog-FieldMask': 'results.placeId,results.location,results.formattedAddress',
        },
      });
      const payload = await response.json().catch(() => ({}));
      if (response.ok) {
        const first = payload.results?.[0];
        if (first?.location && typeof first.location.latitude === 'number' && typeof first.location.longitude === 'number') {
          return res.status(200).json({
            lat: first.location.latitude,
            lng: first.location.longitude,
            formattedAddress: first.formattedAddress || queryText,
            placeId: first.placeId || '',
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
    const tiers = rawAddress
      ? [[rawAddress]]
      : [
          [school, street, mahalla, city, district, region],
          [street, mahalla, city, district, region],
          [mahalla, city, district, region],
          [city, district, region],
          [district, region],
          [region],
        ].map((arr) => arr.filter(Boolean));

    const tried = new Set();
    for (const tier of tiers) {
      if (!tier.length) continue;
      const raw = tier.join(', ');
      const q = raw + (raw.toLowerCase().includes('zbekiston') ? '' : ", O'zbekiston");
      if (tried.has(q)) continue;
      tried.add(q);
      const osm = await nominatimGeocode(q);
      if (osm) return res.status(200).json(osm);
    }
    return res.status(404).json({ error: 'Ko‘rsatilgan manzil xaritadan topilmadi.' });
  } catch {
    return res.status(500).json({ error: 'Xarita xizmatiga ulanishda xatolik.' });
  }
}
