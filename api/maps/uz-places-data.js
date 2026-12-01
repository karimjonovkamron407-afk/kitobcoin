// Comprehensive Uzbekistan Places Knowledge Base & Normalization Helpers
// Shared by server.ts (dev/Node) and api/maps/district-places.js (Vercel serverless)

import { TASHKENT_DISTRICTS_DB } from './data/tashkent.js';
import { TASHKENT_REGION_DB } from './data/tashkent-region.js';
import { VALLEY_DB } from './data/valley.js';
import { CENTRAL_WEST_DB } from './data/central-1.js';
import { CENTRAL_EAST_DB } from './data/central-2.js';
import { SOUTH_DB } from './data/south.js';
import { WEST_DB } from './data/west.js';

const CYR_MAP = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'j', з: 'z',
  и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r',
  с: 's', т: 't', у: 'u', ф: 'f', х: 'x', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sh',
  ъ: '', ы: 'i', ь: '', э: 'e', ю: 'yu', я: 'ya',
  ў: 'o‘', қ: 'q', ғ: 'g‘', ҳ: 'h',
  А: 'A', Б: 'B', В: 'V', Г: 'G', Д: 'D', Е: 'E', Ё: 'Yo', Ж: 'J', З: 'Z',
  И: 'I', Й: 'Y', К: 'K', Л: 'L', М: 'M', Н: 'N', О: 'O', П: 'P', Р: 'R',
  С: 'S', Т: 'T', У: 'U', Ф: 'F', Х: 'X', Ц: 'Ts', Ч: 'Ch', Ш: 'Sh', Щ: 'Sh',
  Ъ: '', Ы: 'I', Ь: '', Э: 'E', Ю: 'Yu', Я: 'Ya',
  Ў: 'O‘', Қ: 'Q', Ғ: 'G‘', Ҳ: 'H',
};

export function toUzbekLatin(input) {
  let s = String(input || '').trim();
  if (!s) return '';
  // Quick check if string contains Cyrillic
  if (/[а-яА-ЯёЁўқғҳЎҚҒҲ]/.test(s)) {
    let out = '';
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if ((ch === 'е' || ch === 'Е') && (i === 0 || /[\s"'«(,-]/.test(s[i - 1]))) {
        out += ch === 'Е' ? 'Ye' : 'ye';
      } else if (CYR_MAP[ch] !== undefined) {
        out += CYR_MAP[ch];
      } else {
        out += ch;
      }
    }
    s = out;
  }
  return s
    .replace(/\bshkola\b/gi, 'maktab')
    .replace(/\bmakhalla\b/gi, 'mahalla')
    .replace(/\bulitsa\b/gi, 'ko‘chasi')
    .replace(/\bprospekt\b/gi, 'shoh ko‘chasi')
    .replace(/\bstr\.?\b/gi, 'ko‘chasi')
    .replace(/\bave\.?\b/gi, 'shoh ko‘chasi')
    .replace(/\s+/g, ' ')
    .trim();
}

export function cleanPlaceLabel(raw) {
  let s = String(raw || '')
    .replace(/\s+/g, ' ')
    .replace(/^["'«„]+|["'»“]+$/g, '')
    .trim();
  // Remove redundant bilingual tails like "Humo MFY, Хумо МФЙ, mahalla"
  if (s.includes(',')) {
    const parts = s.split(',').map((p) => p.trim()).filter(Boolean);
    if (parts.length > 1) {
      const first = parts[0];
      const restLow = parts.slice(1).join(' ').toLowerCase();
      if (/mfy|мфй|mahalla|махалла|kutubxona|guzar/i.test(restLow) || /[а-яё]/i.test(restLow)) {
        s = first;
      }
    }
  }
  s = toUzbekLatin(s);
  s = s.replace(/^["'«„]+|["'»“]+$/g, '').replace(/\s+/g, ' ').trim();
  return s;
}

export function normPlaceKey(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[‘’'`´ʼʻ]/g, '')
    .replace(/o['`‘’]?/g, 'o')
    .replace(/g['`‘’]?/g, 'g')
    .replace(/\btashkent\b/g, 'toshkent')
    .replace(/\bsamarkand\b/g, 'samarqand')
    .replace(/\bfergana\b/g, 'fargona')
    .replace(/\bandijan\b/g, 'andijon')
    .replace(/\bbukhara\b/g, 'buxoro')
    .replace(/\bkhorezm\b/g, 'xorazm')
    .replace(/\bsurkhandarya\b/g, 'surxondaryo')
    .replace(/\bkashkadarya\b/g, 'qashqadaryo')
    .replace(/\bnavoi\b/g, 'navoiy')
    .replace(/\bjizzakh\b/g, 'jizzax')
    .replace(/\bsirdarya\b|\bsyrdarya\b/g, 'sirdaryo')
    .replace(/\bnukus\b/g, 'nukus')
    .replace(/\b(tumani|tuman|district|rayon|viloyati|viloyat|region|oblast|respublikasi)\b/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

const KNOWN_DISTRICT_BASES = new Set([
  'bektemir', 'chilonzor', 'mirzo ulugbek', 'mirobod', 'olmazor', 'sergeli',
  'shayxontohur', 'uchtepa', 'yakkasaroy', 'yangihayot', 'yashnobod', 'yunusobod',
  'chilanzar', 'shaykhantahur', 'mirabad', 'almazar', 'yakksaray', 'yashnabad',
]);

export function isOtherDistrictLabel(val, region, district) {
  const low = String(val || '').toLowerCase().replace(/[‘’'`´ʼʻ]/g, "'");
  if (/\b(tumani|tuman|district|rayon|viloyati|oblast|respublikasi)\b/i.test(low)) {
    return true;
  }
  const nVal = normPlaceKey(val);
  const nReg = normPlaceKey(region);
  const nDist = normPlaceKey(district);
  if (nReg && nVal === nReg) return true;
  if (nDist && nVal === nDist) return true;
  if (nDist && KNOWN_DISTRICT_BASES.has(nVal) && nVal !== nDist) return true;
  return false;
}

export function isJunkPlaceLabel(val, region, district) {
  if (!val || val.length < 2) return true;
  const low = val.toLowerCase();
  if (/^[23456789cfghjmpqrvwx]{4}\+[23456789cfghjmpqrvwx]{2,}/i.test(val)) return true;
  if (/^\d{5,6}$/.test(val)) return true;
  if (/unnamed\s+road/i.test(low)) return true;
  const lowNorm = low.replace(/[‘’'`´ʼʻ]/g, "'");
  if (
    lowNorm === 'mahalla' ||
    lowNorm === 'mfy' ||
    lowNorm === 'qfy' ||
    lowNorm === 'ofy' ||
    lowNorm === 'maktab' ||
    lowNorm === "ko'cha" ||
    lowNorm === "ko'chasi" ||
    lowNorm === "o'zbekiston" ||
    lowNorm === 'uzbekistan' ||
    lowNorm === "mahalla fuqarolar yig'ini" ||
    lowNorm === 'mahalla fuqarolar yigini' ||
    lowNorm === 'mahalla fuqarolar yigini (mfy)' ||
    lowNorm === 'mahalla mfy' ||
    lowNorm === 'mahalla guzari' ||
    lowNorm === 'guzar'
  ) {
    return true;
  }
  if (isOtherDistrictLabel(val, region, district)) return true;
  return false;
}

export function isValidCityLabel(val, region, district) {
  if (isJunkPlaceLabel(val, region, district)) return false;
  const low = val.toLowerCase();
  if (
    /(universitet|institut|akademiya|kollej|texnikum|litsey|maktab|bog['‘’]?cha|dmtt|poliklinika|shifoxona|kasalxona|vokzal|aeroport|bozor|market|savdo|mall|park|bog['‘’]?i|masjid|bank|mehmonxona|hotel|kafe|restoran|restauran|choyxona|avtoservis|ofis|markaz)/i.test(
      low
    )
  ) {
    return false;
  }
  return val.length <= 45;
}

export function belongsToArea(formattedAddress, addressComponents, region, district) {
  const nDist = normPlaceKey(district);
  if (!nDist) return true;
  const distPattern = /\b([a-z‘’'`oʻgʻ\-\s]{3,32}?)\s+(?:tumani|district|rayon)\b/gi;
  const checkStr = (raw) => {
    const clean = toUzbekLatin(String(raw || ''));
    let m;
    distPattern.lastIndex = 0;
    while ((m = distPattern.exec(clean)) !== null) {
      const candidate = normPlaceKey(m[1]);
      if (candidate && candidate !== nDist && !candidate.includes(nDist) && !nDist.includes(candidate)) {
        return false;
      }
    }
    return true;
  };
  if (formattedAddress && !checkStr(formattedAddress)) return false;
  if (Array.isArray(addressComponents)) {
    for (const c of addressComponents) {
      const txt = c?.longText || c?.shortText || '';
      if (txt && !checkStr(txt)) return false;
    }
  }
  return true;
}

export function isValidMahallaLabel(val, region, district) {
  if (isJunkPlaceLabel(val, region, district)) return false;
  const low = val.toLowerCase();
  if (
    /(^|\s)(maktab|litsey|gimnaziya|universitet|institut|kollej|texnikum|bog['‘’]?cha|dmtt|mtt|klinika|shifoxona|poliklinika|dorixona|apteka|restoran|kafe|choyxona|magazin|supermarket|savdo|avtoservis|zapravka|avtomoyka|mehmonxona|hotel|bank|filial|boshqarma|vazirlik|hokimiyat|stansiya|metro|bekat|\baka\b|\bopa\b|\buyi\b|xonadoni)/i.test(
      low
    )
  ) {
    return false;
  }
  if (/^\d+\s*-\s*(maktab|idum)/i.test(low)) return false;
  return val.length <= 64;
}

export function isValidStreetLabel(val, region, district) {
  if (isJunkPlaceLabel(val, region, district)) return false;
  const low = val.toLowerCase();
  if (/^(apt\b|uy\b|\d+$|[rmp]-?\d+$)/i.test(low.trim())) return false;
  if (
    /(universitet|institut|maktab|bog['‘’]?cha|dmtt|klinika|shifoxona|dorixona|apteka|restoran|kafe|choyxona|supermarket|savdo|avtoservis|mehmonxona|hotel|bank|boshqarma|vazirlik|hokimiyat)/i.test(
      low
    )
  ) {
    return false;
  }
  return val.length <= 64;
}

export function isValidSchoolLabel(val, region, district) {
  if (isJunkPlaceLabel(val, region, district)) return false;
  const low = val.toLowerCase();
  // Exclude preschools/kindergartens, driving schools, universities, training centers
  if (
    /(maktabgacha|bog['‘’]?cha|dmtt|\bmtt\b|\bmtm\b|yasli|bolalar bog|barkamol avlod|vazirli|boshqarma|hokimiyat|avtomaktab|avto\s*maktab|haydovchilik|o['‘’]?quv markaz|training center|universitet|institut|kollej|texnikum)/i.test(
      low
    )
  ) {
    return false;
  }
  return /(maktab|idum|imi|ixtisos|internat|litsey|gimnaz|school|prezident|ijod|olimpiya|musiqa va san)/i.test(low);
}

export function sortPlaceList(items, numericFirst = false) {
  const seen = new Set();
  const unique = [];
  for (const raw of items) {
    const cleaned = cleanPlaceLabel(raw);
    if (!cleaned) continue;
    const key = normPlaceKey(cleaned) + '|' + cleaned.toLowerCase().replace(/[‘’'`´ʼʻ]/g, "'");
    // Deduplicate aggressively by normalized key for exact city/school matches
    const strictKey = cleaned
      .toLowerCase()
      .replace(/[‘’'`´ʼʻ]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (seen.has(strictKey) || seen.has(key)) continue;
    seen.add(strictKey);
    seen.add(key);
    unique.push(cleaned);
  }
  return unique.sort((a, b) => {
    if (numericFirst) {
      const na = a.match(/(\d+)/);
      const nb = b.match(/(\d+)/);
      const aStarts = /^\d+/.test(a);
      const bStarts = /^\d+/.test(b);
      if (aStarts && bStarts && na && nb) return Number(na[1]) - Number(nb[1]);
      if (aStarts && !bStarts) return -1;
      if (!aStarts && bStarts) return 1;
      if (na && nb) {
        const diff = Number(na[1]) - Number(nb[1]);
        if (diff !== 0) return diff;
      }
    }
    return a.localeCompare(b, 'uz');
  });
}

const REGIONAL_CITIES_DB = {
  ...TASHKENT_REGION_DB,
  ...VALLEY_DB,
  ...CENTRAL_WEST_DB,
  ...CENTRAL_EAST_DB,
  ...SOUTH_DB,
  ...WEST_DB,
};

export function getBuiltInDistrictPlaces(region, district) {
  const rLow = String(region || '').toLowerCase().replace(/[‘’'`´ʼʻ]/g, '');
  const dKey = normPlaceKey(district);
  const dKeyNoCity = dKey.replace(/\s*\b(shahri|shahar|city)\b/g, '').trim();
  const isTashkentCity = rLow.includes('toshkent shah') || rLow === 'tashkent city' || rLow === 'toshkent shahri';

  if (isTashkentCity && TASHKENT_DISTRICTS_DB[dKey]) {
    const d = TASHKENT_DISTRICTS_DB[dKey];
    return {
      cities: [...(d.cities || [])],
      mahallas: [...(d.mahallas || [])],
      streets: [...(d.streets || [])],
      schools: [...(d.schools || [])],
    };
  }

  const reg = REGIONAL_CITIES_DB[dKey] || (dKeyNoCity ? REGIONAL_CITIES_DB[dKeyNoCity] : undefined);
  if (reg) {
    return {
      cities: [...(reg.cities || [])],
      mahallas: [...(reg.mahallas || [])],
      streets: [...(reg.streets || [])],
      schools: [...(reg.schools || [])],
    };
  }

  return { cities: [], mahallas: [], streets: [], schools: [] };
}
