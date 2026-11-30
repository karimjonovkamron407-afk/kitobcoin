import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SOLUTION_ID = 'gmp_mcp_codeassist_v1_aistudio';
const PORT = Number(process.env.PORT || 3000);

function getMapsApiKey(): string {
  return (
    process.env.VITE_GOOGLE_MAPS_API_KEY ||
    process.env.GOOGLE_MAPS_API_KEY ||
    ''
  ).trim();
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

interface AddressComponent {
  longText?: string;
  shortText?: string;
  types?: string[];
}

interface GeocodeResult {
  placeId?: string;
  formattedAddress?: string;
  location?: {
    latitude?: number;
    longitude?: number;
  };
  addressComponents?: AddressComponent[];
}

function extractUzParts(components: AddressComponent[] = []) {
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

function buildFallbackQuiz(
  title: string,
  author: string,
  category: string,
  description: string,
  questionCount: number
) {
  const cleanDesc = (description || '').trim();
  const basePool = [
    {
      question: `«${title}» kitobining muallifi kim?`,
      options: [author || 'Noma’lum muallif', 'Alisher Navoiy', 'Erkin Vohidov', 'Chingiz Aytmatov'],
      correctIndex: 0,
      explanation: `Kitob muallifi: ${author || 'ko‘rsatilmagan'}.`,
    },
    {
      question: `«${title}» asari qaysi toifa (janr)ga kiradi?`,
      options: [category || 'Badiiy adabiyot', 'Fizika qo‘llanmasi', 'Huquq kodeksi', 'Kulinariya'],
      correctIndex: 0,
      explanation: `Ushbu kitob «${category || 'Badiiy adabiyot'}» toifasiga mansub.`,
    },
    {
      question: `«${title}» asarini o‘qishda asosiy g‘oya nimaga qaratilgan?`,
      options: [
        cleanDesc
          ? cleanDesc.slice(0, 90) + (cleanDesc.length > 90 ? '…' : '')
          : 'Insoniy qadriyatlar, bilim va hayotiy tajribani boyitish',
        'Faqat matematik formulalarni yodlash',
        'Avtomobil ta’mirlash qoidalari',
        'Sport musobaqalari jadvali',
      ],
      correctIndex: 0,
      explanation: `Asarning asosiy mazmuni: ${cleanDesc || 'kitobning bosh mavzusi bilan bog‘liq'}.`,
    },
  ];

  const questions = [];
  for (let i = 0; i < questionCount; i++) {
    const tpl = basePool[i % basePool.length];
    const suffix = i >= basePool.length ? ` (${i + 1}-savol)` : '';
    // Deduplicate options if needed
    const seen = new Set<string>();
    const opts = tpl.options.map((opt, idx) => {
      let val = opt.trim() || `Variant ${idx + 1}`;
      if (seen.has(val.toLowerCase())) {
        val = `${val} (${idx + 1})`;
      }
      seen.add(val.toLowerCase());
      return val;
    });
    questions.push({
      id: `q_${i + 1}`,
      question: `${tpl.question}${suffix}`,
      options: opts,
      correctIndex: tpl.correctIndex,
      explanation: tpl.explanation,
    });
  }
  return questions;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '6mb' }));

  // Client maps configuration endpoint (never exposes GEMINI_API_KEY)
  app.get('/api/maps/config', (_req: Request, res: Response) => {
    res.json({ apiKey: getMapsApiKey() });
  });

  // Forward Geocoding via Google Maps Geocoding API v4 (with Nominatim fallback if key absent)
  app.post('/api/maps/geocode', async (req: Request, res: Response) => {
    const apiKey = getMapsApiKey();
    const body = (req.body || {}) as Record<string, unknown>;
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

    const queryText = parts.join(', ') + (parts.join(', ').toLowerCase().includes('zbekiston') ? '' : ', O\'zbekiston');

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
        const payload = (await response.json()) as {
          results?: GeocodeResult[];
          error?: { status?: string; message?: string; code?: number };
        };
        if (response.ok) {
          const first = payload.results?.[0];
          if (first?.location && typeof first.location.latitude === 'number' && typeof first.location.longitude === 'number') {
            return res.json({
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
              error: payload?.error?.message || 'Manzilni aniqlab bo‘lmadi.',
              quotaExceeded: true,
              status: statusStr,
            });
          }
        }
      } catch {
        // Fall through to Nominatim
      }
    }

    try {
      const tiers: string[][] = rawAddress
        ? [[rawAddress]]
        : [
            [school, street, mahalla, city, district, region],
            [street, mahalla, city, district, region],
            [mahalla, city, district, region],
            [city, district, region],
            [district, region],
            [region],
          ].map((arr) => arr.filter(Boolean));

      const tried = new Set<string>();
      for (const tier of tiers) {
        if (!tier.length) continue;
        const raw = tier.join(', ');
        const q = raw + (raw.toLowerCase().includes('zbekiston') ? '' : ", O'zbekiston");
        if (tried.has(q)) continue;
        tried.add(q);
        const osmUrl = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=uz&accept-language=uz,ru,en&q=${encodeURIComponent(q)}`;
        const r = await fetch(osmUrl, {
          headers: { 'User-Agent': 'KitobCoin/1.0 (https://kitobcoin.vercel.app)', 'Accept': 'application/json' },
        });
        const arr = (await r.json().catch(() => [])) as Array<{ lat?: string; lon?: string; display_name?: string; place_id?: number }>;
        const first = Array.isArray(arr) ? arr[0] : null;
        const lat = first ? Number(first.lat) : NaN;
        const lng = first ? Number(first.lon) : NaN;
        if (first && Number.isFinite(lat) && Number.isFinite(lng)) {
          return res.json({
            lat,
            lng,
            formattedAddress: first.display_name || q,
            placeId: first.place_id ? String(first.place_id) : '',
          });
        }
      }
      return res.status(404).json({ error: 'Ko‘rsatilgan manzil xaritadan topilmadi.' });
    } catch (err) {
      console.error('Geocode xatosi:', err);
      return res.status(500).json({ error: 'Xarita xizmatiga ulanishda xatolik.' });
    }
  });

  // Reverse Geocoding via Google Maps Geocoding API v4 (with Nominatim fallback if key absent)
  app.post('/api/maps/reverse-geocode', async (req: Request, res: Response) => {
    const apiKey = getMapsApiKey();
    const body = (req.body || {}) as { lat?: unknown; lng?: unknown };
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
        const payload = (await response.json()) as {
          results?: GeocodeResult[];
          error?: { status?: string; message?: string };
        };
        if (response.ok) {
          const first = payload.results?.[0];
          if (first) {
            const parts = extractUzParts(first.addressComponents || []);
            return res.json({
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
              error: payload?.error?.message || 'Joylashuv aniqlanmadi.',
              quotaExceeded: true,
              status: statusStr,
            });
          }
        }
      } catch {
        // Fall through to Nominatim
      }
    }

    try {
      const osmUrl = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(String(lat))}&lon=${encodeURIComponent(String(lng))}&accept-language=uz,ru,en`;
      const r = await fetch(osmUrl, {
        headers: { 'User-Agent': 'KitobCoin/1.0 (https://kitobcoin.vercel.app)', 'Accept': 'application/json' },
      });
      const data = (await r.json().catch(() => null)) as {
        display_name?: string;
        place_id?: number;
        address?: Record<string, string>;
      } | null;
      if (!data) {
        return res.status(404).json({ error: 'Ushbu nuqta bo‘yicha manzil topilmadi.' });
      }
      const a = data.address || {};
      const region = a.state || a.region || (a.city && a.city.toLowerCase().includes('toshkent') ? 'Toshkent shahri' : '');
      const district = a.city_district || a.county || a.district || '';
      const city = a.city || a.town || a.village || '';
      const mahalla = a.neighbourhood || a.suburb || a.quarter || a.residential || '';
      const street = [a.road, a.house_number].filter(Boolean).join(', ');
      return res.json({
        lat,
        lng,
        formattedAddress: data.display_name || '',
        placeId: data.place_id ? String(data.place_id) : '',
        region,
        district,
        city,
        mahalla,
        street,
      });
    } catch (err) {
      console.error('Reverse geocode xatosi:', err);
      return res.status(500).json({ error: 'Manzilni teskari aniqlashda xatolik.' });
    }
  });

  // District Places Discovery (Cities/Villages, Mahallas, Streets, Schools) via Places API (New)
  const districtPlacesCache = new Map<
    string,
    { ts: number; data: { cities: string[]; mahallas: string[]; streets: string[]; schools: string[] } }
  >();
  const DISTRICT_PLACES_TTL_MS = 60 * 60 * 1000; // 1 hour

  function cleanPlaceLabel(raw?: string): string {
    return String(raw || '')
      .replace(/\s+/g, ' ')
      .replace(/^["'«]+|["'»]+$/g, '')
      .trim();
  }

  function isJunkPlaceLabel(val: string, region: string, district: string): boolean {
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
    const norm = (s: string) =>
      s
        .toLowerCase()
        .replace(/[‘’'`´ʼ]/g, '')
        .replace(/\b(tumani|shahri|viloyati|respublikasi)\b/g, '')
        .trim();
    if (region && norm(val) === norm(region)) return true;
    if (district && norm(val) === norm(district)) return true;
    return false;
  }

  function sortPlaceList(items: string[], numericFirst = false): string[] {
    const seen = new Set<string>();
    const unique: string[] = [];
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

  app.post('/api/maps/district-places', async (req: Request, res: Response) => {
    const body = (req.body || {}) as {
      region?: unknown;
      district?: unknown;
      lat?: unknown;
      lng?: unknown;
    };
    const region = typeof body.region === 'string' ? body.region.trim() : '';
    const district = typeof body.district === 'string' ? body.district.trim() : '';
    const lat = Number(body.lat);
    const lng = Number(body.lng);

    if (!region && !district) {
      return res.json({ cities: [], mahallas: [], streets: [], schools: [] });
    }

    const cacheKey = `${region.toLowerCase()}|${district.toLowerCase()}`;
    const cached = districtPlacesCache.get(cacheKey);
    if (cached && Date.now() - cached.ts < DISTRICT_PLACES_TTL_MS) {
      return res.json({ ...cached.data, cached: true });
    }

    const cities: string[] = [];
    const mahallas: string[] = [];
    const streets: string[] = [];
    const schools: string[] = [];

    if (region === 'Toshkent shahri') {
      cities.push('Toshkent');
    } else if (district && /shahri$/i.test(district)) {
      cities.push(district.replace(/\s+shahri$/i, '').trim());
    }

    const areaLabel = [district, region, "O'zbekiston"].filter(Boolean).join(', ');
    const apiKey = getMapsApiKey();
    let quotaHit = false;

    interface PlacesTextItem {
      displayName?: { text?: string };
      formattedAddress?: string;
      addressComponents?: AddressComponent[];
      types?: string[];
    }

    const runPlacesSearch = async (textQuery: string): Promise<PlacesTextItem[]> => {
      if (!apiKey || apiKey === 'MY_GOOGLE_MAPS_API_KEY') return [];
      const payloadBody: Record<string, unknown> = {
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
        const data = (await r.json().catch(() => ({}))) as {
          places?: PlacesTextItem[];
          error?: { status?: string; code?: number };
        };
        if (r.status === 429 || data?.error?.status === 'RESOURCE_EXHAUSTED') {
          quotaHit = true;
          return [];
        }
        return Array.isArray(data.places) ? data.places : [];
      } catch {
        return [];
      }
    };

    const collectAddressComponents = (item: PlacesTextItem) => {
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
        if (name && !isJunkPlaceLabel(name, region, district)) {
          mahallas.push(name);
        }
      }

      for (const item of streetRes) {
        collectAddressComponents(item);
        const name = cleanPlaceLabel(item.displayName?.text);
        if (name && !isJunkPlaceLabel(name, region, district)) {
          if (
            /ko['‘`’]?cha|prospekt|avenue|street|st\b|tor\b|mavze|shoh/i.test(name) ||
            (item.types || []).includes('route')
          ) {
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

    // Secondary fallback to Nominatim if Google Places returned nothing for schools/streets/mahallas
    if (!schools.length && !streets.length && !mahallas.length && !quotaHit) {
      const osmQuery = async (q: string) => {
        try {
          const u = `https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=15&countrycodes=uz&accept-language=uz,ru,en&q=${encodeURIComponent(q)}`;
          const r = await fetch(u, {
            headers: { 'User-Agent': 'KitobCoin/1.0 (https://kitobcoin.vercel.app)', Accept: 'application/json' },
          });
          if (!r.ok) return [];
          const arr = (await r.json().catch(() => [])) as Array<{
            name?: string;
            display_name?: string;
            address?: Record<string, string>;
          }>;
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

    return res.json(result);
  });


  // Automatic Quiz Generator: 1 question per 20 pages, 2 points per correct answer
  app.post('/api/quiz', async (req: Request, res: Response) => {
    const body = (req.body || {}) as {
      title?: unknown;
      author?: unknown;
      category?: unknown;
      description?: unknown;
      pageCount?: unknown;
    };

    const title = typeof body.title === 'string' ? body.title.trim() : '';
    const author = typeof body.author === 'string' ? body.author.trim() : '';
    const category = typeof body.category === 'string' ? body.category.trim() : '';
    const description = typeof body.description === 'string' ? body.description.trim() : '';
    const rawPages = Number(body.pageCount);

    if (!title) {
      return res.status(400).json({ error: 'Kitob nomi ko‘rsatilmagan.' });
    }

    const pageCount = Number.isFinite(rawPages) && rawPages >= 1 ? Math.min(3000, Math.round(rawPages)) : 100;
    const questionCount = Math.max(1, Math.min(50, Math.floor(pageCount / 20)));

    const ai = getGeminiClient();
    if (!ai) {
      return res.json({
        pageCount,
        questionCount,
        pointsPerCorrect: 2,
        questions: buildFallbackQuiz(title, author, category, description, questionCount),
      });
    }

    const prompt = [
      `Sen o‘zbek tilidagi adabiyot va kitobxonlik bo‘yicha test tuzuvchi mutaxassissan.`,
      `Quyidagi kitobni o‘qib tugatgan kitobxon bilimini tekshirish uchun aynan ${questionCount} ta mantiqiy, aniq va mazmunli test savolini O‘ZBEK TILIDA tuz:`,
      `- Kitob nomi: "${title}"`,
      `- Muallif: "${author || 'Noma’lum'}"`,
      `- Toifa / janr: "${category || 'Badiiy adabiyot'}"`,
      `- Sahifalar soni: ${pageCount} bet (har 20 bet uchun 1 ta savol = ${questionCount} ta savol)`,
      description ? `- Qisqacha tavsif: "${description}"` : '',
      ``,
      `Talablar:`,
      `1. Savollar soni ANIQ ${questionCount} ta bo‘lsin.`,
      `2. Agar asar mashhur o‘zbek yoki jahon adabiyoti asari bo‘lsa (masalan, "O‘tkan kunlar", "Sariq devni minib", "Ikki eshik orasi" va h.k.), asar qahramonlari, syujet voqealari, g‘oyasi va muhim detallari haqida savollar tuz.`,
      `3. Agar kitob kamroq tanilgan bo‘lsa, uning nomi, muallifi, janri va berilgan tavsifi mazmuni asosida savollar tuz — lekin hech qachon faktlarni uydirma.`,
      `4. Har bir savolning 4 ta varianti bo‘lsin, faqat 1 tasi to‘g‘ri (correctIndex: 0..3).`,
      `5. Har bir savol uchun qisqa va foydali "explanation" (izoh) yoz.`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          temperature: 0.4,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              questions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    question: { type: Type.STRING },
                    options: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    correctIndex: { type: Type.INTEGER },
                    explanation: { type: Type.STRING },
                  },
                  required: ['question', 'options', 'correctIndex', 'explanation'],
                },
              },
            },
            required: ['questions'],
          },
        },
      });

      const rawText = response.text || '';
      const parsed = JSON.parse(rawText) as {
        questions?: Array<{
          question?: string;
          options?: string[];
          correctIndex?: number;
          explanation?: string;
        }>;
      };

      const valid = (parsed.questions || [])
        .filter(
          (q) =>
            q &&
            typeof q.question === 'string' &&
            Array.isArray(q.options) &&
            q.options.length >= 2
        )
        .slice(0, questionCount)
        .map((q, idx) => {
          const opts = (q.options || []).slice(0, 4).map((o) => String(o));
          while (opts.length < 4) opts.push(`Variant ${opts.length + 1}`);
          const cIdx =
            typeof q.correctIndex === 'number' &&
            q.correctIndex >= 0 &&
            q.correctIndex < opts.length
              ? Math.floor(q.correctIndex)
              : 0;
          return {
            id: `q_${idx + 1}`,
            question: String(q.question).trim(),
            options: opts,
            correctIndex: cIdx,
            explanation: String(q.explanation || 'Asar mazmuniga ko‘ra to‘g‘ri javob.').trim(),
          };
        });

      const finalQuestions =
        valid.length >= questionCount
          ? valid
          : [
              ...valid,
              ...buildFallbackQuiz(title, author, category, description, questionCount - valid.length),
            ];

      return res.json({
        pageCount,
        questionCount,
        pointsPerCorrect: 2,
        questions: finalQuestions.slice(0, questionCount),
      });
    } catch (err) {
      console.error('Quiz generation error:', err);
      return res.json({
        pageCount,
        questionCount,
        pointsPerCorrect: 2,
        questions: buildFallbackQuiz(title, author, category, description, questionCount),
      });
    }
  });

  // Telegram notification proxy matching original /api/telegram handler
  app.post('/api/telegram', async (req: Request, res: Response) => {
    const token = (process.env.TELEGRAM_BOT_TOKEN || '').trim();
    if (!token) {
      return res.status(503).json({ error: 'TELEGRAM_BOT_TOKEN is not configured' });
    }
    const body = (req.body || {}) as {
      chatId?: unknown;
      text?: unknown;
      imageDataUrl?: unknown;
    };
    const chatId = process.env.TELEGRAM_CHAT_ID || String(body.chatId || '-1005974274519');
    const text = String(body.text || '').slice(0, 3500);
    const imageDataUrl = typeof body.imageDataUrl === 'string' ? body.imageDataUrl : '';
    if (!text) {
      return res.status(400).json({ error: 'Missing text' });
    }
    try {
      if (imageDataUrl.startsWith('data:image/')) {
        const m = imageDataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
        if (m) {
          const mime = m[1];
          const buf = Buffer.from(m[2], 'base64');
          if (buf.length > 0 && buf.length < 4 * 1024 * 1024) {
            const fd = new FormData();
            fd.append('chat_id', chatId);
            fd.append('caption', text.slice(0, 1000));
            fd.append('photo', new Blob([buf], { type: mime }), 'book.jpg');
            const r = await fetch(`https://api.telegram.org/bot${token}/sendPhoto`, {
              method: 'POST',
              body: fd,
            });
            if (r.ok) return res.status(200).json({ ok: true });
          }
        }
      }
      const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
      });
      const data = await r.json().catch(() => ({}));
      return res.status(r.ok ? 200 : 502).json(data);
    } catch (err) {
      return res.status(500).json({ error: String(err) });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`KitobCoin server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
