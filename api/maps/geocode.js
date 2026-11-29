const SOLUTION_ID = 'gmp_mcp_codeassist_v1_aistudio';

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
    if (!response.ok) {
      const statusStr = payload?.error?.status || '';
      const isQuota = response.status === 429 || statusStr === 'RESOURCE_EXHAUSTED';
      return res.status(response.status).json({
        error: payload?.error?.message || 'Manzilni aniqlab bo‘lmadi.',
        quotaExceeded: isQuota,
        status: statusStr,
      });
    }
    const first = payload.results?.[0];
    if (!first?.location || typeof first.location.latitude !== 'number' || typeof first.location.longitude !== 'number') {
      return res.status(404).json({ error: 'Ko‘rsatilgan manzil xaritadan topilmadi.' });
    }
    return res.status(200).json({
      lat: first.location.latitude,
      lng: first.location.longitude,
      formattedAddress: first.formattedAddress || queryText,
      placeId: first.placeId || '',
    });
  } catch (err) {
    return res.status(500).json({ error: 'Xarita xizmatiga ulanishda xatolik.' });
  }
}
