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

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const apiKey = (
    process.env.VITE_GOOGLE_MAPS_API_KEY ||
    process.env.GOOGLE_MAPS_API_KEY ||
    ''
  ).trim();
  if (!apiKey) {
    return res.status(503).json({ error: 'Google Maps API kaliti sozlanmagan.' });
  }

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
    if (!response.ok) {
      const statusStr = payload?.error?.status || '';
      const isQuota = response.status === 429 || statusStr === 'RESOURCE_EXHAUSTED';
      return res.status(response.status).json({
        error: payload?.error?.message || 'Joylashuv aniqlanmadi.',
        quotaExceeded: isQuota,
        status: statusStr,
      });
    }
    const first = payload.results?.[0];
    if (!first) {
      return res.status(404).json({ error: 'Ushbu nuqta bo‘yicha manzil topilmadi.' });
    }
    const parts = extractUzParts(first.addressComponents || []);
    return res.status(200).json({
      lat,
      lng,
      formattedAddress: first.formattedAddress || '',
      placeId: first.placeId || '',
      ...parts,
    });
  } catch (err) {
    return res.status(500).json({ error: 'Manzilni teskari aniqlashda xatolik.' });
  }
}
