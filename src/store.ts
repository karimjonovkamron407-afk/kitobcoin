import { initializeApp, getApps } from 'firebase/app';
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  sendEmailVerification,
  updateProfile,
  onAuthStateChanged,
} from 'firebase/auth';
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  setDoc,
  addDoc,
  deleteDoc,
  onSnapshot,
  query,
  where,
  orderBy,
  limit,
} from 'firebase/firestore';
import { SAMPLE_COVERS } from './data/sampleCovers';

/* ================= TYPES ================= */
export type PageId =
  | 'home'
  | 'books'
  | 'add'
  | 'rating'
  | 'rewards'
  | 'donate'
  | 'rules'
  | 'cabinet'
  | 'chat'
  | 'notifs'
  | 'achievements'
  | 'settings';

export interface UserLocation {
  region: string;
  district: string;
  city: string;
  mahalla: string;
  street: string;
  school: string;
  lat?: number;
  lng?: number;
  formattedAddress?: string;
}

export interface UserProfile extends UserLocation {
  uid: string;
  nickname: string;
  email: string;
  emailVerified?: boolean;
  gender?: string;
  age?: number;
  code?: string;
  createdAt?: number;
  fullName?: string;
  avatar?: string;
  telegram?: string;
  bio?: string;
  points: number;
  coins: number;
  verifiedExchanges?: number;
  isAdmin?: boolean;
}

export type ExchangeMode = 'book' | 'coin' | 'both';

export interface BookItem {
  id: string;
  title: string;
  author: string;
  condition: string;
  category: string;
  pageCount: number;
  price?: number;
  coinPrice?: number;
  exchangeMode?: ExchangeMode;
  wantBook?: string;
  telegram?: string;
  description?: string;
  image?: string;
  approved?: boolean | 'rejected';
  rejectReason?: string;
  exchanged?: boolean;
  premiumUntil?: number;
  ownerUid: string;
  ownerNick: string;
  ownerLocation?: UserLocation;
  createdAt?: number;
  fromExchangeId?: string;
  acquiredViaExchange?: boolean;
}

export interface ExchangeItem {
  id: string;
  exType: 'book' | 'coin';
  coinAmount: number;
  feeCoins: number;
  sellerCoins: number;
  fromUid: string;
  fromNick: string;
  toUid: string;
  toNick: string;
  giveBook: string;
  giveId: string;
  takeBook: string;
  takeId: string;
  telegram?: string;
  fromTelegram?: string;
  confirmCode?: string;
  at: number;
  status: 'pending' | 'done' | 'rejected' | 'cancelled';
  done: boolean;
  completedAt?: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizCompletion {
  id: string;
  uid: string;
  bookId: string;
  bookTitle: string;
  pageCount: number;
  questionCount: number;
  correctCount: number;
  pointsAwarded: number;
  completedAt: number;
}

export interface CommentItem {
  id: string;
  bookId: string;
  uid: string;
  nick: string;
  text: string;
  at: number;
}

export interface WishlistItem {
  id: string;
  uid: string;
  nick: string;
  title: string;
  author?: string;
  category?: string;
  region?: string;
  at: number;
}

export interface ChatMessage {
  id: string;
  chatId: string;
  fromUid: string;
  fromNick: string;
  toUid: string;
  toNick: string;
  text: string;
  at: number;
}

export interface NotificationItem {
  id: string;
  text: string;
  type: 'exchange' | 'quiz' | 'cert' | 'coin' | 'system';
  read: boolean;
  at: number;
}

export interface LeaderboardEntry {
  uid: string;
  nick: string;
  points: number;
  region?: string;
  school?: string;
  avatar?: string;
  exchanges?: number;
}

export interface CoinRequestItem {
  id: string;
  uid: string;
  nick: string;
  email: string;
  amount: number;
  coins: number;
  status: 'pending' | 'approved' | 'rejected';
  at: number;
}

/* ================= CONSTANTS & HELPERS ================= */
export const UZ_REGIONS = [
  { name: 'Toshkent shahri', lat: 41.2995, lng: 69.2401 },
  { name: 'Toshkent viloyati', lat: 41.1167, lng: 69.5167 },
  { name: 'Samarqand viloyati', lat: 39.6542, lng: 66.9597 },
  { name: 'Farg‘ona viloyati', lat: 40.3842, lng: 71.7843 },
  { name: 'Andijon viloyati', lat: 40.7821, lng: 72.3442 },
  { name: 'Namangan viloyati', lat: 40.9983, lng: 71.6726 },
  { name: 'Buxoro viloyati', lat: 39.7747, lng: 64.4286 },
  { name: 'Xorazm viloyati', lat: 41.55, lng: 60.6333 },
  { name: 'Qashqadaryo viloyati', lat: 38.8606, lng: 65.7891 },
  { name: 'Surxondaryo viloyati', lat: 37.2242, lng: 67.2783 },
  { name: 'Navoiy viloyati', lat: 40.1039, lng: 65.3688 },
  { name: 'Jizzax viloyati', lat: 40.1158, lng: 67.8422 },
  { name: 'Sirdaryo viloyati', lat: 40.4915, lng: 68.7811 },
  { name: 'Qoraqalpog‘iston Respublikasi', lat: 42.4619, lng: 59.6166 },
];

export const CATEGORIES = [
  'Badiiy adabiyot',
  'Fantastika',
  'Darslik va qo‘llanma',
  'Biznes va rivojlanish',
  'Tarix',
  'Bolalar adabiyoti',
  'IT va dasturlash',
  'Psixologiya',
  'Boshqa',
];

export const CONDITIONS = ['Yangi', 'Yaxshi', 'O‘qilgan, lekin soz'];

export const LEVELS = [
  { min: 0, name: '📘 Yangi kitobxon', bonus: 0, desc: 'Start' },
  { min: 25, name: '🌱 Faol o‘quvchi', bonus: 5, desc: '25+ ball' },
  { min: 50, name: '🥉 Bronza kitobxon', bonus: 10, desc: '50+ ball' },
  { min: 100, name: '📖 Kitob do‘sti', bonus: 15, desc: '100+ ball' },
  { min: 150, name: '🥈 Kumush kitobxon', bonus: 20, desc: '150+ ball' },
  { min: 250, name: '🥇 Oltin kitobxon', bonus: 30, desc: '250+ ball' },
  { min: 400, name: '💎 Olmos kitobxon', bonus: 40, desc: '400+ ball' },
  { min: 600, name: '🏆 Legenda kitobxon', bonus: 50, desc: '600+ ball' },
];

export const ADMIN_MAIL = 'karimjonovkamron407@gmail.com';
export const CARD_NUMBER = '9860 0201 4463 3417';
export const COIN_SOM = 500;

export function getLevel(pts: number) {
  let cur = LEVELS[0];
  for (const lv of LEVELS) if (pts >= lv.min) cur = lv;
  return cur;
}

export function getRegionCoords(regionName?: string): { lat: number; lng: number } {
  if (!regionName) return { lat: 41.2995, lng: 69.2401 };
  const lower = regionName.toLowerCase();
  const found = UZ_REGIONS.find(
    (r) =>
      r.name.toLowerCase() === lower ||
      lower.includes(r.name.split(' ')[0].toLowerCase())
  );
  return found ? { lat: found.lat, lng: found.lng } : { lat: 41.2995, lng: 69.2401 };
}

export function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 10) / 10;
}

export function formatLocationLine(loc?: Partial<UserLocation>): string {
  if (!loc) return 'Manzil ko‘rsatilmagan';
  const parts = [
    loc.region,
    loc.district,
    loc.city,
    loc.mahalla ? `${loc.mahalla} MFY` : '',
    loc.street,
    loc.school || '',
  ].filter(Boolean);
  return parts.length ? parts.join(', ') : loc.formattedAddress || 'Manzil ko‘rsatilmagan';
}

export const INITIAL_SAMPLE_BOOKS: BookItem[] = [
  {
    id: 'sample1',
    title: 'O‘tkan kunlar',
    author: 'Abdulla Qodiriy',
    condition: 'Yaxshi',
    category: 'Badiiy adabiyot',
    pageCount: 380,
    coinPrice: 25,
    exchangeMode: 'both',
    wantBook: 'Mehrobdan chayon',
    telegram: '@aziza_kitobxon',
    description: 'O‘zbek adabiyotining ilk romani — Otabek va Kumushbibi muhabbati hamda XIX asr Turkiston ijtimoiy hayoti haqida.',
    image: SAMPLE_COVERS.sample1 || '',
    approved: true,
    ownerUid: 'sample_owner_1',
    ownerNick: 'Aziza_Chilonzor',
    ownerLocation: {
      region: 'Toshkent shahri',
      district: 'Chilonzor tumani',
      city: 'Toshkent',
      mahalla: 'Bunyodkor MFY',
      street: 'Bunyodkor shoh ko‘chasi, 14',
      school: '103-sonli umumta’lim maktabi',
      lat: 41.2858,
      lng: 69.2036,
    },
    createdAt: Date.now() - 86400000 * 6,
  },
  {
    id: 'sample2',
    title: 'Sariq devni minib',
    author: 'Xudoyberdi To‘xtaboyev',
    condition: 'O‘qilgan, lekin soz',
    category: 'Bolalar adabiyoti',
    pageCount: 240,
    coinPrice: 18,
    exchangeMode: 'both',
    wantBook: 'Besh bolali yigitcha',
    telegram: '@jasur_yunusobod',
    description: 'Hoshimjon va sehrli qalpoqcha haqidagi kulgili va tarbiyaviy sarguzasht qissasi.',
    image: SAMPLE_COVERS.sample2 || '',
    approved: true,
    ownerUid: 'sample_owner_2',
    ownerNick: 'Jasur_Yunusobod',
    ownerLocation: {
      region: 'Toshkent shahri',
      district: 'Yunusobod tumani',
      city: 'Toshkent',
      mahalla: 'Bodomzor MFY',
      street: 'Amir Temur shoh ko‘chasi, 88',
      school: '9-maktab',
      lat: 41.3455,
      lng: 69.2845,
    },
    createdAt: Date.now() - 86400000 * 5,
  },
  {
    id: 'sample3',
    title: 'Ikki eshik orasi',
    author: 'O‘tkir Hoshimov',
    condition: 'Yaxshi',
    category: 'Badiiy adabiyot',
    pageCount: 520,
    coinPrice: 30,
    exchangeMode: 'both',
    wantBook: 'Dunyoning ishlari',
    telegram: '@madina_sam',
    description: 'Inson taqdiri, urush yillari mashaqqati, sadoqat va hayot sinovlari haqida ta’sirchan roman.',
    image: SAMPLE_COVERS.sample3 || '',
    approved: true,
    ownerUid: 'sample_owner_3',
    ownerNick: 'Madina_Samarqand',
    ownerLocation: {
      region: 'Samarqand viloyati',
      district: 'Samarqand shahri',
      city: 'Samarqand',
      mahalla: 'Bog‘i Shamol MFY',
      street: 'Universitet xiyoboni, 19',
      school: '21-IDUM',
      lat: 39.6542,
      lng: 66.9597,
    },
    createdAt: Date.now() - 86400000 * 4,
  },
  {
    id: 'sample4',
    title: 'Odam bo‘lish qiyin',
    author: 'O‘lmas Umarbekov',
    condition: 'Yaxshi',
    category: 'Badiiy adabiyot',
    pageCount: 280,
    coinPrice: 20,
    exchangeMode: 'both',
    wantBook: 'Yulduzli tunlar',
    telegram: '@bobur_fargona',
    description: 'Abdulla va Gulchehraning hayotiy sinovlari, vijdon va insoniylik qadri haqidagi mashhur asar.',
    image: SAMPLE_COVERS.sample4 || '',
    approved: true,
    ownerUid: 'sample_owner_4',
    ownerNick: 'Bobur_Fargona',
    ownerLocation: {
      region: 'Farg‘ona viloyati',
      district: 'Farg‘ona shahri',
      city: 'Farg‘ona',
      mahalla: 'Do‘stlik MFY',
      street: 'Mustaqillik ko‘chasi, 42',
      school: '4-sonli maktab',
      lat: 40.3864,
      lng: 71.7864,
    },
    createdAt: Date.now() - 86400000 * 3,
  },
  {
    id: 'sample5',
    title: '1500 yillik mahbuslar',
    author: 'Hashim Abdulla',
    condition: 'Yangi',
    category: 'Fantastika',
    pageCount: 320,
    coinPrice: 35,
    exchangeMode: 'both',
    wantBook: 'Atom odatlar',
    telegram: '@dilshod_mirzo',
    description: 'Yer ostida asrlar davomida yashayotgan sirli jamiyat va kutilmagan kashfiyotlar haqida fantastik roman.',
    image: SAMPLE_COVERS.sample5 || '',
    approved: true,
    ownerUid: 'sample_owner_5',
    ownerNick: 'Dilshod_MirzoUlugbek',
    ownerLocation: {
      region: 'Toshkent shahri',
      district: 'Mirzo Ulug‘bek tumani',
      city: 'Toshkent',
      mahalla: 'Buyuk Ipak Yo‘li MFY',
      street: 'Sayram ko‘chasi, 27',
      school: '142-maktab',
      lat: 41.3267,
      lng: 69.3282,
    },
    createdAt: Date.now() - 86400000 * 2,
  },
];

export const INITIAL_LEADERBOARD: LeaderboardEntry[] = [
  { uid: 'sample_owner_1', nick: 'Aziza_Chilonzor', points: 275, region: 'Toshkent shahri', school: '103-maktab', exchanges: 12 },
  { uid: 'sample_owner_3', nick: 'Madina_Samarqand', points: 190, region: 'Samarqand viloyati', school: '21-IDUM', exchanges: 8 },
  { uid: 'sample_owner_2', nick: 'Jasur_Yunusobod', points: 135, region: 'Toshkent shahri', school: '9-maktab', exchanges: 6 },
  { uid: 'sample_owner_5', nick: 'Dilshod_MirzoUlugbek', points: 92, region: 'Toshkent shahri', school: '142-maktab', exchanges: 4 },
  { uid: 'sample_owner_4', nick: 'Bobur_Fargona', points: 64, region: 'Farg‘ona viloyati', school: '4-maktab', exchanges: 3 },
];

/* ================= SERVER MAPS & QUIZ API ================= */
function triggerQuotaBannerIfNeeded(status: number, data: { quotaExceeded?: boolean; status?: string }) {
  if (status === 429 || data?.quotaExceeded || data?.status === 'RESOURCE_EXHAUSTED') {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
}

export async function fetchMapsApiKey(): Promise<string> {
  const envKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '').trim();
  if (envKey && envKey !== 'MY_GOOGLE_MAPS_API_KEY') return envKey;
  try {
    const res = await fetch('/api/maps/config');
    if (!res.ok) return '';
    const data = (await res.json()) as { apiKey?: string };
    return (data.apiKey || '').trim();
  } catch {
    return '';
  }
}

export async function geocodeAddress(params: {
  address?: string;
  region?: string;
  district?: string;
  city?: string;
  mahalla?: string;
  street?: string;
  school?: string;
}): Promise<{ lat: number; lng: number; formattedAddress: string; placeId?: string }> {
  const res = await fetch('/api/maps/geocode', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  const data = (await res.json()) as {
    lat: number;
    lng: number;
    formattedAddress: string;
    placeId?: string;
    error?: string;
    quotaExceeded?: boolean;
    status?: string;
  };
  if (!res.ok) {
    triggerQuotaBannerIfNeeded(res.status, data);
    throw new Error(data.error || 'Manzilni xaritadan aniqlab bo‘lmadi.');
  }
  return data;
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
  const res = await fetch('/api/maps/reverse-geocode', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ lat, lng }),
  });
  const data = (await res.json()) as {
    lat: number;
    lng: number;
    formattedAddress: string;
    region?: string;
    district?: string;
    city?: string;
    mahalla?: string;
    street?: string;
    error?: string;
    quotaExceeded?: boolean;
    status?: string;
  };
  if (!res.ok) {
    triggerQuotaBannerIfNeeded(res.status, data);
    throw new Error(data.error || 'GPS koordinatalar bo‘yicha manzil topilmadi.');
  }
  return data;
}

export async function generateBookQuiz(params: {
  title: string;
  author: string;
  category: string;
  description?: string;
  pageCount: number;
}): Promise<{
  pageCount: number;
  questionCount: number;
  pointsPerCorrect: number;
  questions: QuizQuestion[];
}> {
  const res = await fetch('/api/quiz', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  const data = (await res.json()) as {
    pageCount: number;
    questionCount: number;
    pointsPerCorrect: number;
    questions: QuizQuestion[];
    error?: string;
  };
  if (!res.ok) {
    throw new Error(data.error || 'Savollarni tuzishda xatolik yuz berdi.');
  }
  return data;
}

/* ================= FIREBASE + LOCAL STORE ================= */
const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyB2KUwVzrLzvSOb_7j94-to3g9MVOFVAu0',
  authDomain: 'kitobcoin-uz.firebaseapp.com',
  projectId: 'kitobcoin-uz',
  storageBucket: 'kitobcoin-uz.firebasestorage.app',
  messagingSenderId: '658833417622',
  appId: '1:658833417622:web:92f4c6168e649861ec29b7',
};

let fbApp = getApps()[0] || null;
let fbAuth: ReturnType<typeof getAuth> | null = null;
let fbDb: ReturnType<typeof getFirestore> | null = null;

try {
  if (!fbApp) fbApp = initializeApp(FIREBASE_CONFIG);
  fbAuth = getAuth(fbApp);
  fbDb = getFirestore(fbApp);
} catch (err) {
  console.warn('Firebase init fallback:', err);
}

export const STORAGE_KEYS = {
  LOCAL_USER: 'kitobcoin_react_user_v1',
  LOCAL_ACCOUNTS: 'kitobcoin_react_accounts_v1',
  BOOKS: 'kitobcoin_books_v5',
  EXCHANGES: 'kitobcoin_exchanges_v5',
  QUIZ_DONE: 'kitobcoin_quiz_completions_v1',
  RATINGS: 'kitobcoin_ratings_v5',
  FAVORITES: 'kitobcoin_favs_v1',
  COMMENTS: 'kitobcoin_comments_v1',
  WISHLIST: 'kitobcoin_wishlist_v1',
  CHATS: 'kitobcoin_chats_v1',
  NOTIFS: 'kitobcoin_notifs_v1',
  LEADERBOARD: 'kitobcoin_leaderboard_v5',
};

export function readLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeLS<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn('localStorage write failed:', err);
  }
}

export function genCode(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export function normalizeBooksWithDefaults(books: BookItem[]): BookItem[] {
  const sampleMap: Record<string, BookItem> = {};
  for (const sb of INITIAL_SAMPLE_BOOKS) sampleMap[sb.id] = sb;

  const seen: Record<string, boolean> = {};
  const merged: BookItem[] = [];

  for (const b of books) {
    if (!b || !b.id) continue;
    seen[b.id] = true;
    const sb = sampleMap[b.id];
    const regionFallback = getRegionCoords(b.ownerLocation?.region);
    merged.push({
      ...b,
      pageCount: Number(b.pageCount) > 0 ? Number(b.pageCount) : sb?.pageCount || 160,
      image: b.image || sb?.image || '',
      ownerLocation: b.ownerLocation || sb?.ownerLocation || {
        region: 'Toshkent shahri',
        district: 'Chilonzor tumani',
        city: 'Toshkent',
        mahalla: 'Markaz MFY',
        street: 'Amir Temur ko‘chasi',
        school: 'Umumta’lim maktabi',
        lat: regionFallback.lat,
        lng: regionFallback.lng,
      },
    });
  }

  for (const sb of INITIAL_SAMPLE_BOOKS) {
    if (!seen[sb.id]) merged.push(sb);
  }
  return merged;
}

export function getLocalBooks(): BookItem[] {
  const saved = readLS<BookItem[]>(STORAGE_KEYS.BOOKS, []);
  const normalized = normalizeBooksWithDefaults(saved);
  if (!saved.length) writeLS(STORAGE_KEYS.BOOKS, normalized);
  return normalized;
}

export function saveLocalBooks(books: BookItem[]): void {
  writeLS(STORAGE_KEYS.BOOKS, books);
}

export interface RegisterPayload {
  email: string;
  password: string;
  nickname: string;
  gender: string;
  age: number;
  telegram?: string;
  location: UserLocation;
  inviteCode?: string;
}

export async function registerUserAccount(payload: RegisterPayload): Promise<UserProfile> {
  const email = payload.email.trim().toLowerCase();
  const nickname = payload.nickname.trim();
  const fallbackCoords = getRegionCoords(payload.location.region);
  const loc: UserLocation = {
    ...payload.location,
    lat: typeof payload.location.lat === 'number' ? payload.location.lat : fallbackCoords.lat,
    lng: typeof payload.location.lng === 'number' ? payload.location.lng : fallbackCoords.lng,
  };
  const refCode = 'KC-' + Math.random().toString(36).slice(2, 8).toUpperCase();
  const createdAt = Date.now();
  let uid = 'local_' + createdAt.toString(36);
  let emailVerified = false;

  if (fbAuth && fbDb) {
    try {
      const cred = await createUserWithEmailAndPassword(fbAuth, email, payload.password);
      uid = cred.user.uid;
      emailVerified = cred.user.emailVerified;
      await updateProfile(cred.user, { displayName: nickname }).catch(() => {});
      await sendEmailVerification(cred.user).catch(() => {});
      await setDoc(doc(fbDb, 'users', uid), {
        uid,
        nickname,
        ...loc,
        points: 10,
        coins: 5,
        createdAt,
      }).catch(() => {});
      await setDoc(doc(fbDb, 'private', uid), {
        uid,
        email,
        nickname,
        gender: payload.gender,
        age: payload.age,
        code: refCode,
        telegram: payload.telegram || '',
        ...loc,
        createdAt,
      }).catch(() => {});
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code || '';
      const msg = (err as { message?: string })?.message || '';
      if (
        (code === 'auth/email-already-in-use' ||
          code === 'auth/weak-password' ||
          code === 'auth/invalid-email') &&
        !msg.includes('referer') &&
        !msg.includes('blocked')
      ) {
        throw err;
      }
      console.warn('Firebase signup fallback:', err);
    }
  }

  const profile: UserProfile = {
    uid,
    nickname,
    email,
    emailVerified,
    gender: payload.gender,
    age: payload.age,
    code: refCode,
    telegram: payload.telegram || '',
    createdAt,
    points: 10,
    coins: 5,
    verifiedExchanges: 0,
    isAdmin: email === ADMIN_MAIL,
    ...loc,
  };

  const accounts = readLS<Record<string, UserProfile & { password?: string }>>(
    STORAGE_KEYS.LOCAL_ACCOUNTS,
    {}
  );
  accounts[email] = { ...profile, password: payload.password };
  writeLS(STORAGE_KEYS.LOCAL_ACCOUNTS, accounts);
  writeLS(STORAGE_KEYS.LOCAL_USER, profile);
  return profile;
}

export async function loginUserAccount(emailRaw: string, password: string): Promise<UserProfile> {
  const email = emailRaw.trim().toLowerCase();
  const localAccounts = readLS<Record<string, UserProfile & { password?: string }>>(
    STORAGE_KEYS.LOCAL_ACCOUNTS,
    {}
  );
  const localAcc = localAccounts[email];
  if (localAcc && (!localAcc.password || localAcc.password === password)) {
    const { password: _pw, ...safe } = localAcc;
    writeLS(STORAGE_KEYS.LOCAL_USER, safe);
    return safe;
  }

  if (fbAuth && fbDb) {
    try {
      const cred = await signInWithEmailAndPassword(fbAuth, email, password);
      const uid = cred.user.uid;
      const [pubSnap, privSnap] = await Promise.all([
        getDoc(doc(fbDb, 'users', uid)).catch(() => null),
        getDoc(doc(fbDb, 'private', uid)).catch(() => null),
      ]);
      const pub = pubSnap && pubSnap.exists() ? (pubSnap.data() as Record<string, unknown>) : {};
      const priv = privSnap && privSnap.exists() ? (privSnap.data() as Record<string, unknown>) : {};
      const region = String(pub.region || priv.region || 'Toshkent shahri');
      const fallbackCoords = getRegionCoords(region);

      const profile: UserProfile = {
        uid,
        nickname: String(pub.nickname || cred.user.displayName || email.split('@')[0]),
        email: cred.user.email || email,
        emailVerified: cred.user.emailVerified,
        gender: String(priv.gender || ''),
        age: Number(priv.age || 0) || undefined,
        code: String(priv.code || 'KC-' + uid.slice(0, 6).toUpperCase()),
        telegram: String(priv.telegram || pub.telegram || ''),
        createdAt: Number(priv.createdAt || pub.createdAt || Date.now()),
        points: Number(pub.points ?? 10),
        coins: Number(pub.coins ?? 5),
        isAdmin: email === ADMIN_MAIL || Boolean(pub.isAdmin),
        region,
        district: String(pub.district || priv.district || ''),
        city: String(pub.city || priv.city || ''),
        mahalla: String(pub.mahalla || priv.mahalla || ''),
        street: String(pub.street || priv.street || ''),
        school: String(pub.school || priv.school || ''),
        lat: typeof pub.lat === 'number' ? pub.lat : fallbackCoords.lat,
        lng: typeof pub.lng === 'number' ? pub.lng : fallbackCoords.lng,
        formattedAddress: String(pub.formattedAddress || priv.formattedAddress || ''),
      };
      writeLS(STORAGE_KEYS.LOCAL_USER, profile);
      return profile;
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code || '';
      const msg = (err as { message?: string })?.message || '';
      if (
        code === 'auth/wrong-password' ||
        code === 'auth/invalid-credential' ||
        code === 'auth/user-not-found'
      ) {
        throw new Error('Email yoki parol noto‘g‘ri. Agar yangi bo‘lsangiz, «Ro‘yxatdan o‘tish»ni bosing.');
      }
      if (msg.includes('referer') || msg.includes('blocked') || code === 'auth/unauthorized-domain') {
        throw new Error('Ushbu manzilda Firebase kirish cheklangan. «Ro‘yxatdan o‘tish» orqali tezkor hisob yarating.');
      }
      throw err;
    }
  }
  throw new Error('Email yoki parol noto‘g‘ri.');
}

export async function resetUserPassword(email: string): Promise<void> {
  if (!fbAuth) throw new Error('Parol tiklash uchun internet aloqasi zarur.');
  await sendPasswordResetEmail(fbAuth, email.trim().toLowerCase());
}

export async function logoutUserAccount(): Promise<void> {
  localStorage.removeItem(STORAGE_KEYS.LOCAL_USER);
  if (fbAuth) await signOut(fbAuth).catch(() => {});
}

export async function saveUserProfilePatch(uid: string, patch: Partial<UserProfile>): Promise<void> {
  const current = readLS<UserProfile | null>(STORAGE_KEYS.LOCAL_USER, null);
  if (current && current.uid === uid) {
    const updated = { ...current, ...patch };
    writeLS(STORAGE_KEYS.LOCAL_USER, updated);
    if (updated.email) {
      const accounts = readLS<Record<string, UserProfile & { password?: string }>>(
        STORAGE_KEYS.LOCAL_ACCOUNTS,
        {}
      );
      if (accounts[updated.email]) {
        accounts[updated.email] = { ...accounts[updated.email], ...patch };
        writeLS(STORAGE_KEYS.LOCAL_ACCOUNTS, accounts);
      }
    }
  }
  if (fbDb && !uid.startsWith('local_')) {
    const pubPatch: Record<string, unknown> = {};
    const keys = [
      'nickname', 'region', 'district', 'city', 'mahalla', 'street', 'school',
      'lat', 'lng', 'formattedAddress', 'points', 'coins', 'telegram', 'fullName', 'avatar', 'bio',
    ] as const;
    for (const k of keys) if (patch[k] !== undefined) pubPatch[k] = patch[k];
    if (Object.keys(pubPatch).length > 0) {
      await setDoc(doc(fbDb, 'users', uid), pubPatch, { merge: true }).catch(() => {});
    }
  }
}

export async function upsertCloudBook(book: BookItem): Promise<void> {
  if (fbDb && !String(book.id).startsWith('sample')) {
    await setDoc(doc(fbDb, 'books', book.id), book, { merge: true }).catch(() => {});
  }
}

export async function removeCloudBook(bookId: string): Promise<void> {
  if (fbDb && !String(bookId).startsWith('sample')) {
    await deleteDoc(doc(fbDb, 'books', bookId)).catch(() => {});
  }
}

export async function upsertCloudExchange(ex: ExchangeItem): Promise<void> {
  if (fbDb) await setDoc(doc(fbDb, 'exchanges', ex.id), ex, { merge: true }).catch(() => {});
}

export async function saveQuizCompletionCloud(comp: QuizCompletion): Promise<void> {
  if (fbDb && !comp.uid.startsWith('local_')) {
    await setDoc(doc(fbDb, 'quizCompletions', comp.id), comp, { merge: true }).catch(() => {});
  }
}

export async function sendCloudComment(comment: CommentItem): Promise<void> {
  if (fbDb) await setDoc(doc(fbDb, 'comments', comment.id), comment).catch(() => {});
}

export async function sendCloudChatMessage(msg: ChatMessage): Promise<void> {
  if (fbDb) await addDoc(collection(fbDb, 'chats'), msg).catch(() => {});
}

export async function sendCloudWishlist(item: WishlistItem): Promise<void> {
  if (fbDb) await setDoc(doc(fbDb, 'wishlists', item.id), item).catch(() => {});
}

export async function submitCloudCoinRequest(reqItem: CoinRequestItem): Promise<void> {
  if (fbDb) await setDoc(doc(fbDb, 'coinRequests', reqItem.id), reqItem).catch(() => {});
}

export function subscribeAuthAndCloud(callbacks: {
  onUserChange: (user: UserProfile | null) => void;
  onBooksChange: (books: BookItem[]) => void;
  onExchangesChange: (exchanges: ExchangeItem[]) => void;
  onLeaderboardChange: (board: LeaderboardEntry[]) => void;
}) {
  const unsubs: Array<() => void> = [];

  callbacks.onBooksChange(getLocalBooks());
  callbacks.onExchangesChange(readLS<ExchangeItem[]>(STORAGE_KEYS.EXCHANGES, []));
  const localBoard = readLS<LeaderboardEntry[]>(STORAGE_KEYS.LEADERBOARD, INITIAL_LEADERBOARD);
  callbacks.onLeaderboardChange(localBoard.length ? localBoard : INITIAL_LEADERBOARD);

  const localUser = readLS<UserProfile | null>(STORAGE_KEYS.LOCAL_USER, null);
  if (localUser) callbacks.onUserChange(localUser);

  if (fbAuth && fbDb) {
    unsubs.push(
      onAuthStateChanged(fbAuth, async (fu) => {
        if (!fu) {
          const fallbackLocal = readLS<UserProfile | null>(STORAGE_KEYS.LOCAL_USER, null);
          callbacks.onUserChange(
            fallbackLocal && fallbackLocal.uid.startsWith('local_') ? fallbackLocal : null
          );
          return;
        }
        try {
          const [pubSnap, privSnap] = await Promise.all([
            getDoc(doc(fbDb!, 'users', fu.uid)).catch(() => null),
            getDoc(doc(fbDb!, 'private', fu.uid)).catch(() => null),
          ]);
          const pub = pubSnap && pubSnap.exists() ? (pubSnap.data() as Record<string, unknown>) : {};
          const priv = privSnap && privSnap.exists() ? (privSnap.data() as Record<string, unknown>) : {};
          const region = String(pub.region || priv.region || 'Toshkent shahri');
          const coords = getRegionCoords(region);
          const profile: UserProfile = {
            uid: fu.uid,
            nickname: String(pub.nickname || fu.displayName || (fu.email || '').split('@')[0]),
            email: fu.email || '',
            emailVerified: fu.emailVerified,
            gender: String(priv.gender || ''),
            age: Number(priv.age || 0) || undefined,
            code: String(priv.code || 'KC-' + fu.uid.slice(0, 6).toUpperCase()),
            telegram: String(priv.telegram || pub.telegram || ''),
            createdAt: Number(priv.createdAt || pub.createdAt || Date.now()),
            points: Number(pub.points ?? 10),
            coins: Number(pub.coins ?? 5),
            isAdmin: (fu.email || '').toLowerCase() === ADMIN_MAIL || Boolean(pub.isAdmin),
            region,
            district: String(pub.district || priv.district || ''),
            city: String(pub.city || priv.city || ''),
            mahalla: String(pub.mahalla || priv.mahalla || ''),
            street: String(pub.street || priv.street || ''),
            school: String(pub.school || priv.school || ''),
            lat: typeof pub.lat === 'number' ? pub.lat : coords.lat,
            lng: typeof pub.lng === 'number' ? pub.lng : coords.lng,
            formattedAddress: String(pub.formattedAddress || priv.formattedAddress || ''),
          };
          writeLS(STORAGE_KEYS.LOCAL_USER, profile);
          callbacks.onUserChange(profile);
        } catch {
          // ignore
        }
      })
    );

    try {
      unsubs.push(
        onSnapshot(
          query(collection(fbDb, 'books'), where('approved', '==', true)),
          (snap) => {
            const cloudList = snap.docs.map((d) => ({ ...(d.data() as BookItem), id: d.id }));
            const localOnly = getLocalBooks().filter(
              (b) => !String(b.id).startsWith('sample') && !cloudList.some((c) => c.id === b.id)
            );
            const combined = normalizeBooksWithDefaults([...cloudList, ...localOnly]);
            saveLocalBooks(combined);
            callbacks.onBooksChange(combined);
          },
          () => {}
        )
      );
    } catch {
      // ignore
    }

    try {
      unsubs.push(
        onSnapshot(
          query(collection(fbDb, 'users'), orderBy('points', 'desc'), limit(25)),
          (snap) => {
            const cloudBoard: LeaderboardEntry[] = snap.docs.map((d) => {
              const data = d.data() as Record<string, unknown>;
              return {
                uid: d.id,
                nick: String(data.nickname || 'Kitobxon'),
                points: Number(data.points || 0),
                region: String(data.region || ''),
                school: String(data.school || ''),
                avatar: String(data.avatar || ''),
              };
            });
            if (cloudBoard.length) {
              const mergedMap: Record<string, LeaderboardEntry> = {};
              for (const item of INITIAL_LEADERBOARD) mergedMap[item.uid] = item;
              for (const item of cloudBoard) mergedMap[item.uid] = item;
              const sorted = Object.values(mergedMap).sort((a, b) => b.points - a.points);
              writeLS(STORAGE_KEYS.LEADERBOARD, sorted);
              callbacks.onLeaderboardChange(sorted);
            }
          },
          () => {}
        )
      );
    } catch {
      // ignore
    }
  }

  return () => unsubs.forEach((fn) => fn());
}