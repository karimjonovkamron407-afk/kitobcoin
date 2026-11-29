import React, { useEffect, useState } from 'react';
import {
  X,
  MapPin,
  Navigation,
  Loader2,
  CheckCircle2,
  School,
  MessageCircle,
  Star,
  Send,
  Repeat,
  Coins,
  BookOpen,
  Award,
  Sparkles,
  AlertCircle,
} from 'lucide-react';
import {
  type BookItem,
  type CommentItem,
  type QuizCompletion,
  type QuizQuestion,
  type UserProfile,
  UZ_REGIONS,
  formatLocationLine,
  generateBookQuiz,
  geocodeAddress,
  getRegionCoords,
  loginUserAccount,
  registerUserAccount,
  resetUserPassword,
  reverseGeocodeCoords,
} from './store';

/* ================= AUTH MODAL ================= */
export const AuthModal: React.FC<{
  open: boolean;
  initialTab?: 'login' | 'register';
  onClose: () => void;
  onSuccess: (user: UserProfile, message: string) => void;
}> = ({ open, initialTab = 'login', onClose, onSuccess }) => {
  const [tab, setTab] = useState<'login' | 'register' | 'reset'>(initialTab);
  const [loading, setLoading] = useState(false);
  const [locLoading, setLocLoading] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [resetEmail, setResetEmail] = useState('');

  const [email, setEmail] = useState('');
  const [nickname, setNickname] = useState('');
  const [gender, setGender] = useState('Erkak');
  const [age, setAge] = useState('16');
  const [telegram, setTelegram] = useState('');
  const [password, setPassword] = useState('');
  const [inviteCode, setInviteCode] = useState('');

  const [region, setRegion] = useState('Toshkent shahri');
  const [district, setDistrict] = useState('');
  const [city, setCity] = useState('');
  const [mahalla, setMahalla] = useState('');
  const [street, setStreet] = useState('');
  const [school, setSchool] = useState('');
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [formattedAddress, setFormattedAddress] = useState('');

  if (!open) return null;

  const handleDetectGps = () => {
    setError('');
    setInfo('');
    if (!navigator.geolocation) {
      setError('Brauzeringizda GPS joylashuvni aniqlash qo‘llab-quvvatlanmaydi.');
      return;
    }
    setLocLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords;
        setCoords({ lat, lng });
        try {
          const rev = await reverseGeocodeCoords(lat, lng);
          if (rev.region) {
            const match = UZ_REGIONS.find(
              (r) =>
                r.name.toLowerCase().includes(rev.region!.toLowerCase().split(' ')[0]) ||
                rev.region!.toLowerCase().includes(r.name.toLowerCase().split(' ')[0])
            );
            if (match) setRegion(match.name);
          }
          if (rev.district && !district) setDistrict(rev.district);
          if (rev.city && !city) setCity(rev.city);
          if (rev.mahalla && !mahalla) setMahalla(rev.mahalla);
          if (rev.street && !street) setStreet(rev.street);
          if (rev.formattedAddress) setFormattedAddress(rev.formattedAddress);
          setInfo('📍 GPS va Google Xarita orqali joylashuvingiz aniqlandi.');
        } catch {
          setInfo(`📍 GPS koordinatalar olindi (${lat.toFixed(4)}, ${lng.toFixed(4)}). Manzil kataklarini to‘ldiring.`);
        } finally {
          setLocLoading(false);
        }
      },
      () => {
        setLocLoading(false);
        setError('GPS ruxsati berilmadi. Manzil maydonlarini qo‘lda kiriting va xaritadan tekshiring.');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleGeocodeTypedAddress = async () => {
    setError('');
    setInfo('');
    if (!region || !district.trim()) {
      setError('Avval kamida viloyat va tumanni kiriting.');
      return;
    }
    setLocLoading(true);
    try {
      const geo = await geocodeAddress({
        region,
        district: district.trim(),
        city: city.trim(),
        mahalla: mahalla.trim(),
        street: street.trim(),
        school: school.trim(),
      });
      setCoords({ lat: geo.lat, lng: geo.lng });
      setFormattedAddress(geo.formattedAddress);
      setInfo(`🗺 Manzil xaritada tasdiqlandi: ${geo.formattedAddress}`);
    } catch (err: unknown) {
      setCoords(getRegionCoords(region));
      setError(
        err instanceof Error
          ? `${err.message} (Viloyat markazi koordinatasi vaqtincha saqlandi)`
          : 'Manzilni xaritadan topishda xatolik.'
      );
    } finally {
      setLocLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await loginUserAccount(loginEmail, loginPassword);
      onSuccess(user, `Xush kelibsiz, ${user.nickname}!`);
      onClose();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Kirishda xatolik yuz berdi.';
      setError(msg.includes('auth/') ? 'Email yoki parol noto‘g‘ri. Qaytadan tekshirib ko‘ring.' : msg);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');
    if (!email.trim() || !nickname.trim() || password.length < 6) {
      setError('Email, nickname va kamida 6 belgili parol kiriting.');
      return;
    }
    if (!region.trim() || !district.trim() || !city.trim() || !mahalla.trim() || !street.trim() || !school.trim()) {
      setError('Iltimos, barcha manzil maydonlarini to‘ldiring: viloyat, tuman, shahar, mahalla, ko‘cha va maktab.');
      return;
    }

    setLoading(true);
    try {
      let resolvedCoords = coords;
      let resolvedFormatted = formattedAddress;
      if (!resolvedCoords) {
        try {
          const geo = await geocodeAddress({
            region: region.trim(),
            district: district.trim(),
            city: city.trim(),
            mahalla: mahalla.trim(),
            street: street.trim(),
            school: school.trim(),
          });
          resolvedCoords = { lat: geo.lat, lng: geo.lng };
          resolvedFormatted = geo.formattedAddress;
        } catch {
          resolvedCoords = getRegionCoords(region);
        }
      }

      const user = await registerUserAccount({
        email,
        password,
        nickname,
        gender,
        age: Number(age) || 16,
        telegram: telegram.trim(),
        inviteCode: inviteCode.trim(),
        location: {
          region: region.trim(),
          district: district.trim(),
          city: city.trim(),
          mahalla: mahalla.trim(),
          street: street.trim(),
          school: school.trim(),
          lat: resolvedCoords.lat,
          lng: resolvedCoords.lng,
          formattedAddress: resolvedFormatted,
        },
      });
      onSuccess(user, `🎉 Tabriklaymiz, ${user.nickname}! Ro‘yxatdan o‘tdingiz (+10 ball va +5 Coin).`);
      onClose();
    } catch (err: unknown) {
      const raw = err instanceof Error ? err.message : '';
      if (raw.includes('email-already-in-use')) {
        setError('Bu email bilan akkaunt allaqachon mavjud. Kirish bo‘limidan foydalaning.');
      } else if (raw.includes('weak-password')) {
        setError('Parol kamida 6 ta belgidan iborat bo‘lishi kerak.');
      } else {
        setError(raw || 'Ro‘yxatdan o‘tishda xatolik yuz berdi.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');
    if (!resetEmail.trim()) {
      setError('Email manzilingizni kiriting.');
      return;
    }
    setLoading(true);
    try {
      await resetUserPassword(resetEmail);
      setInfo('📩 Parolni tiklash havolasi Gmailingizga yuborildi.');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Xatolik yuz berdi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-md overflow-y-auto"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative my-auto w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-3xl border border-white/15 bg-gradient-to-b from-[#151e3a] to-[#0d1428] p-6 text-slate-100 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Yopish"
          className="absolute right-4 top-4 rounded-xl p-2 text-slate-400 hover:bg-white/10 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-5 text-center">
          <div className="font-display text-2xl font-extrabold">
            Kitob<span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">Coin</span>
          </div>
          <p className="mt-1 text-sm text-slate-400">
            Kitob almashish, yaqin qo‘shnilar va o‘qish testlari uchun akkaunt
          </p>
        </div>

        <div className="mb-5 grid grid-cols-2 gap-2 rounded-2xl bg-slate-950/70 p-1 border border-white/10">
          {(['login', 'register'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => {
                setTab(t);
                setError('');
                setInfo('');
              }}
              className={`rounded-xl py-2.5 text-sm font-semibold transition ${
                tab === t
                  ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {t === 'login' ? 'Kirish' : 'Ro‘yxatdan o‘tish'}
            </button>
          ))}
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-rose-500/40 bg-rose-500/15 px-3.5 py-2.5 text-sm text-rose-200">
            {error}
          </div>
        )}
        {info && (
          <div className="mb-4 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3.5 py-2.5 text-sm text-emerald-200">
            {info}
          </div>
        )}

        {tab === 'login' && (
          <form onSubmit={handleLogin} className="space-y-4">
            <label className="block space-y-1.5 text-sm font-medium text-slate-300">
              <span>Email (Gmail)</span>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="example@gmail.com"
                className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2.5 text-white outline-none focus:border-violet-500"
              />
            </label>
            <label className="block space-y-1.5 text-sm font-medium text-slate-300">
              <span>Parol</span>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2.5 text-white outline-none focus:border-violet-500"
              />
            </label>
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 py-3 font-bold text-white shadow-lg shadow-violet-600/25 hover:opacity-95 disabled:opacity-60"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              Kirish
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('reset');
                setError('');
              }}
              className="w-full text-center text-xs text-slate-400 hover:text-cyan-300"
            >
              Parolingizni unutdingizmi? Tiklash
            </button>
          </form>
        )}

        {tab === 'reset' && (
          <form onSubmit={handleReset} className="space-y-4">
            <label className="block space-y-1.5 text-sm font-medium text-slate-300">
              <span>Ro‘yxatdan o‘tgan Gmail</span>
              <input
                type="email"
                required
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                placeholder="example@gmail.com"
                className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2.5 text-white outline-none focus:border-violet-500"
              />
            </label>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 py-3 font-bold text-white"
            >
              Tiklash xatini yuborish
            </button>
            <button
              type="button"
              onClick={() => setTab('login')}
              className="w-full text-center text-xs text-slate-400 hover:text-white"
            >
              ← Kirishga qaytish
            </button>
          </form>
        )}

        {tab === 'register' && (
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block space-y-1 text-xs font-semibold text-slate-300">
                <span>Gmail *</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ism@gmail.com"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500"
                />
              </label>
              <label className="block space-y-1 text-xs font-semibold text-slate-300">
                <span>Nickname (taxallus) *</span>
                <input
                  type="text"
                  required
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder="Masalan: Jasur_Kitobxon"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500"
                />
              </label>
              <label className="block space-y-1 text-xs font-semibold text-slate-300">
                <span>Jinsi</span>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500"
                >
                  <option value="Erkak">Erkak</option>
                  <option value="Ayol">Ayol</option>
                </select>
              </label>
              <label className="block space-y-1 text-xs font-semibold text-slate-300">
                <span>Yosh *</span>
                <input
                  type="number"
                  min={7}
                  max={99}
                  required
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500"
                />
              </label>
              <label className="block space-y-1 text-xs font-semibold text-slate-300">
                <span>Parol (kamida 6 belgi) *</span>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Kamida 6 ta belgi"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500"
                />
              </label>
              <label className="block space-y-1 text-xs font-semibold text-slate-300">
                <span>Telegram (ixtiyoriy)</span>
                <input
                  type="text"
                  value={telegram}
                  onChange={(e) => setTelegram(e.target.value)}
                  placeholder="@username"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500"
                />
              </label>
            </div>

            <div className="rounded-2xl border border-violet-500/30 bg-slate-950/60 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-cyan-300">
                  <MapPin className="h-4 w-4" />
                  <span>Yashash manzili va Maktab (majburiy)</span>
                </div>
                <button
                  type="button"
                  onClick={handleDetectGps}
                  disabled={locLoading}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-2.5 py-1.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25 disabled:opacity-60"
                >
                  {locLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Navigation className="h-3.5 w-3.5" />}
                  GPS bilan aniqlash
                </button>
              </div>
              <p className="text-xs text-slate-400">
                «Menga eng yaqin nuqta» bo‘limi sizga eng yaqin kitobxonni topib berishi uchun aniq manzilingiz va maktabingizni kiriting.
              </p>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <label className="block space-y-1 text-xs font-semibold text-slate-300">
                  <span>Viloyat *</span>
                  <select
                    required
                    value={region}
                    onChange={(e) => {
                      setRegion(e.target.value);
                      setCoords(null);
                    }}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-cyan-400"
                  >
                    {UZ_REGIONS.map((r) => (
                      <option key={r.name} value={r.name}>
                        {r.name}
                      </option>
                    ))}
                  </select>
                </label>
                {[
                  ['Tuman *', district, setDistrict, 'Masalan: Chilonzor tumani'],
                  ['Shahar / Qishloq *', city, setCity, 'Masalan: Toshkent shahri'],
                  ['Mahalla *', mahalla, setMahalla, 'Masalan: Bunyodkor MFY'],
                  ['Ko‘cha *', street, setStreet, 'Masalan: Navoiy ko‘chasi, 15'],
                ].map(([label, val, setter, ph]) => (
                  <label key={label as string} className="block space-y-1 text-xs font-semibold text-slate-300">
                    <span>{label as string}</span>
                    <input
                      type="text"
                      required
                      value={val as string}
                      onChange={(e) => {
                        (setter as React.Dispatch<React.SetStateAction<string>>)(e.target.value);
                        setCoords(null);
                      }}
                      placeholder={ph as string}
                      className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-cyan-400"
                    />
                  </label>
                ))}
                <label className="block space-y-1 text-xs font-semibold text-slate-300">
                  <span className="inline-flex items-center gap-1">
                    <School className="h-3.5 w-3.5 text-violet-300" /> Maktab *
                  </span>
                  <input
                    type="text"
                    required
                    value={school}
                    onChange={(e) => {
                      setSchool(e.target.value);
                      setCoords(null);
                    }}
                    placeholder="Masalan: 103-maktab"
                    className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-cyan-400"
                  />
                </label>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleGeocodeTypedAddress}
                  disabled={locLoading}
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10"
                >
                  🗺 Manzilni Google Xaritadan tasdiqlash
                </button>
                {coords && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-300 font-mono-num">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {coords.lat.toFixed(4)}, {coords.lng.toFixed(4)}
                  </span>
                )}
              </div>
            </div>

            <label className="block space-y-1 text-xs font-semibold text-slate-300">
              <span>Taklif kodi (ixtiyoriy)</span>
              <input
                type="text"
                value={inviteCode}
                onChange={(e) => setInviteCode(e.target.value)}
                placeholder="KC-XXXXXX"
                className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3 py-2 text-sm text-white outline-none focus:border-violet-500"
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 py-3 font-bold text-white shadow-lg shadow-violet-600/25 hover:opacity-95 disabled:opacity-60"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              Ro‘yxatdan o‘tish
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

/* ================= BOOK DETAIL MODAL ================= */
export const BookDetailModal: React.FC<{
  book: BookItem | null;
  currentUser: UserProfile | null;
  comments: CommentItem[];
  ratingStats: { avg: number; count: number };
  myRating: number;
  onClose: () => void;
  onExchange: (bookId: string) => void;
  onRate: (bookId: string, stars: number) => void;
  onAddComment: (bookId: string, text: string) => void;
  onStartChat: (uid: string, nick: string) => void;
}> = ({
  book,
  currentUser,
  comments,
  ratingStats,
  myRating,
  onClose,
  onExchange,
  onRate,
  onAddComment,
  onStartChat,
}) => {
  const [commentText, setCommentText] = useState('');
  if (!book) return null;

  const isMine = currentUser && book.ownerUid === currentUser.uid;
  const bookComments = comments.filter((c) => c.bookId === book.id);

  const submitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(book.id, commentText.trim());
    setCommentText('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-md overflow-y-auto"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative my-auto w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl border border-white/15 bg-gradient-to-b from-[#151e3a] to-[#0d1428] p-6 text-slate-100 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Yopish"
          className="absolute right-4 top-4 rounded-xl p-2 text-slate-400 hover:bg-white/10 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        {book.image ? (
          <img
            src={book.image}
            alt={book.title}
            className="h-72 w-full rounded-2xl border border-white/10 bg-slate-950/60 object-contain p-3"
          />
        ) : (
          <div className="grid h-48 place-items-center rounded-2xl bg-gradient-to-br from-violet-950 to-cyan-950 text-7xl">
            📘
          </div>
        )}

        <div className="mt-4 space-y-2">
          <h2 className="font-display text-2xl font-extrabold text-white">{book.title}</h2>
          <p className="text-sm text-slate-300">
            {book.author} · {book.category || 'Badiiy adabiyot'} ·{' '}
            <span className="text-cyan-300 font-semibold tabular-nums">{book.pageCount || 160} bet</span>
          </p>

          <div className="flex items-center gap-2 pt-1">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <button key={s} type="button" onClick={() => onRate(book.id, s)} className="p-0.5 transition hover:scale-110">
                  <Star
                    className={`h-5 w-5 ${
                      s <= (myRating || Math.round(ratingStats.avg)) ? 'fill-amber-400 text-amber-400' : 'text-slate-600'
                    }`}
                  />
                </button>
              ))}
            </div>
            {ratingStats.count > 0 && (
              <span className="text-xs font-bold text-amber-300 tabular-nums">
                {ratingStats.avg} ({ratingStats.count} baho)
              </span>
            )}
          </div>
        </div>

        <div className="mt-4 grid gap-2 text-sm">
          <div className="flex justify-between gap-2 rounded-xl border border-white/10 bg-slate-950/60 px-3.5 py-2.5">
            <span className="text-slate-400">Egasi</span>
            <b className="text-white">{book.ownerNick || 'Kitobxon'}</b>
          </div>
          <div className="flex justify-between gap-2 rounded-xl border border-white/10 bg-slate-950/60 px-3.5 py-2.5">
            <span className="text-slate-400">Holati</span>
            <b className="text-white">{book.condition}</b>
          </div>
          <div className="flex justify-between gap-2 rounded-xl border border-white/10 bg-slate-950/60 px-3.5 py-2.5">
            <span className="text-slate-400 flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-cyan-400" /> Manzil va Maktab
            </span>
            <b className="text-right text-cyan-200">{formatLocationLine(book.ownerLocation)}</b>
          </div>
          {book.wantBook && book.exchangeMode !== 'coin' && (
            <div className="flex justify-between gap-2 rounded-xl border border-white/10 bg-slate-950/60 px-3.5 py-2.5">
              <span className="text-slate-400">Almashmoqchi</span>
              <b className="text-violet-300">{book.wantBook}</b>
            </div>
          )}
          {Number(book.coinPrice) > 0 && (
            <div className="flex justify-between gap-2 rounded-xl border border-white/10 bg-slate-950/60 px-3.5 py-2.5">
              <span className="text-slate-400">Coin narxi</span>
              <b className="text-amber-300">🪙 {book.coinPrice} Coin</b>
            </div>
          )}
        </div>

        {book.description && (
          <div className="mt-4 rounded-xl border border-white/10 bg-slate-950/60 p-3.5 text-sm leading-relaxed text-slate-200">
            {book.description}
          </div>
        )}

        {!isMine && !book.exchanged && (
          <div className="mt-5 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => {
                onClose();
                onExchange(book.id);
              }}
              className="flex-1 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 py-3 font-bold text-white shadow-lg"
            >
              🔄 Almashish taklifi yuborish
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartChat(book.ownerUid, book.ownerNick);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3 font-semibold text-white hover:bg-white/15"
            >
              <MessageCircle className="h-4 w-4" /> Yozish
            </button>
          </div>
        )}

        <div className="mt-6 border-t border-white/10 pt-5 space-y-3">
          <h3 className="font-display font-bold text-white">💬 Fikr va izohlar ({bookComments.length})</h3>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {bookComments.length === 0 ? (
              <p className="text-xs text-slate-400">Hali izohlar yo‘q. Birinchi bo‘lib fikr qoldiring!</p>
            ) : (
              bookComments.map((c) => (
                <div key={c.id} className="rounded-xl border border-white/10 bg-slate-950/60 p-3 text-sm">
                  <div className="flex justify-between text-xs text-slate-400 mb-1">
                    <b className="text-violet-300">{c.nick}</b>
                    <span>{new Date(c.at).toLocaleDateString('uz-UZ')}</span>
                  </div>
                  <p className="text-slate-200">{c.text}</p>
                </div>
              ))
            )}
          </div>
          <form onSubmit={submitComment} className="flex gap-2">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Kitob haqida fikringiz..."
              className="flex-1 rounded-xl border border-slate-700 bg-slate-950/80 px-3 py-2 text-sm text-white outline-none focus:border-violet-500"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-sm font-bold text-white hover:bg-violet-500"
            >
              <Send className="h-3.5 w-3.5" /> Yuborish
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

/* ================= EXCHANGE MODAL ================= */
export const ExchangeModal: React.FC<{
  targetBook: BookItem | null;
  myBooks: BookItem[];
  currentUser: UserProfile | null;
  onClose: () => void;
  onSubmitExchange: (payload: {
    targetBook: BookItem;
    mode: 'book' | 'coin';
    offeredBook?: BookItem;
    coinAmount?: number;
  }) => void;
}> = ({ targetBook, myBooks, currentUser, onClose, onSubmitExchange }) => {
  const targetCoinPrice = Math.max(0, Math.floor(Number(targetBook?.coinPrice) || 0));
  const allowedMode =
    targetBook?.exchangeMode === 'coin' && targetCoinPrice > 0
      ? 'coin'
      : targetBook?.exchangeMode === 'book'
      ? 'book'
      : 'both';

  const availableMine = myBooks.filter(
    (b) => currentUser && b.ownerUid === currentUser.uid && b.approved === true && !b.exchanged
  );

  const [mode, setMode] = useState<'book' | 'coin'>(
    allowedMode === 'coin' ? 'coin' : availableMine.length ? 'book' : 'coin'
  );
  const [selectedBookId, setSelectedBookId] = useState<string>(availableMine[0]?.id || '');
  const [coinAmount, setCoinAmount] = useState<number>(targetCoinPrice > 0 ? targetCoinPrice : 20);

  if (!targetBook || !currentUser) return null;

  const fee = Math.floor(coinAmount / 20);
  const net = Math.max(0, coinAmount - fee);
  const notEnoughCoins = mode === 'coin' && coinAmount > currentUser.coins;

  const handleConfirm = () => {
    if (mode === 'book') {
      const chosen = availableMine.find((b) => b.id === selectedBookId) || availableMine[0];
      if (!chosen) return;
      onSubmitExchange({ targetBook, mode: 'book', offeredBook: chosen });
    } else {
      if (notEnoughCoins || coinAmount < 1) return;
      onSubmitExchange({ targetBook, mode: 'coin', coinAmount });
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-md"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative w-full max-w-md rounded-3xl border border-white/15 bg-gradient-to-b from-[#151e3a] to-[#0d1428] p-6 text-slate-100 shadow-2xl space-y-4">
        <button
          type="button"
          onClick={onClose}
          aria-label="Yopish"
          className="absolute right-4 top-4 rounded-xl p-2 text-slate-400 hover:bg-white/10 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div>
          <h2 className="font-display text-xl font-extrabold text-white">🔄 Kitob almashish</h2>
          <p className="mt-1 text-sm text-slate-300">
            «<b className="text-cyan-300">{targetBook.title}</b>» ({targetBook.ownerNick}) bilan almashuv taklifi yuborish
          </p>
        </div>

        {allowedMode === 'both' && (
          <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-950/70 p-1 border border-white/10">
            <button
              type="button"
              onClick={() => setMode('book')}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold ${
                mode === 'book' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Repeat className="h-3.5 w-3.5" /> Kitob bilan
            </button>
            <button
              type="button"
              onClick={() => setMode('coin')}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold ${
                mode === 'coin' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Coins className="h-3.5 w-3.5" /> Coin bilan
            </button>
          </div>
        )}

        {mode === 'book' ? (
          availableMine.length > 0 ? (
            <label className="block space-y-1.5 text-xs font-semibold text-slate-300">
              <span>Qaysi kitobingizni almashtirasiz?</span>
              <select
                value={selectedBookId || availableMine[0].id}
                onChange={(e) => setSelectedBookId(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500"
              >
                {availableMine.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.title} ({b.author})
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 p-3 text-xs text-amber-200">
              Hali joylangan kitobingiz yo‘q. Coin bilan almashishingiz yoki «Kitob joylash» bo‘limidan kitob qo‘shishingiz mumkin.
            </div>
          )
        ) : (
          <div className="space-y-2.5">
            <div className="flex justify-between text-xs text-slate-300">
              <span>Balansingiz: <b className="text-amber-300">{currentUser.coins} 🪙</b></span>
              {targetCoinPrice > 0 && <span className="text-violet-300 font-semibold">Tavsiya: {targetCoinPrice} 🪙</span>}
            </div>
            <label className="block space-y-1 text-xs font-semibold text-slate-300">
              <span>Taklif Coin miqdori</span>
              <input
                type="number"
                min={1}
                max={10000}
                value={coinAmount}
                onChange={(e) => setCoinAmount(Math.max(1, Number(e.target.value) || 1))}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-amber-400 tabular-nums"
              />
            </label>
            <div className="rounded-xl border border-white/10 bg-slate-950/60 p-3 text-xs space-y-1">
              <div>Yuboriladi: <b>{coinAmount} 🪙</b></div>
              <div>Komissiya (har 20 Coindan 1): <b>{fee} 🪙</b></div>
              <div className="text-emerald-300">Egasiga tushadi: <b>{net} 🪙</b></div>
              {notEnoughCoins && <div className="text-rose-300 font-semibold pt-1">⚠️ Balansingizda Coin yetarli emas.</div>}
            </div>
          </div>
        )}

        <button
          type="button"
          disabled={(mode === 'book' && availableMine.length === 0) || notEnoughCoins}
          onClick={handleConfirm}
          className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 py-3 font-bold text-white shadow-lg disabled:opacity-50"
        >
          Almashuv taklifini yuborish
        </button>

        <p className="text-[11px] text-slate-400 leading-relaxed">
          Uchrashuv faqat gavjum jamoat joyida amalga oshiriladi. Almashuv tasdiqlangach, kitob «Kabinet → Mening kitoblarim» bo‘limiga qo‘shiladi va o‘qib tugatib test yechishingiz mumkin bo‘ladi!
        </p>
      </div>
    </div>
  );
};

/* ================= BOOK QUIZ MODAL ================= */
export const BookQuizModal: React.FC<{
  book: BookItem | null;
  existingCompletion?: QuizCompletion;
  onClose: () => void;
  onUpdatePageCount: (bookId: string, pageCount: number) => void;
  onCompleteQuiz: (result: {
    book: BookItem;
    pageCount: number;
    questionCount: number;
    correctCount: number;
    pointsAwarded: number;
  }) => void;
}> = ({ book, existingCompletion, onClose, onUpdatePageCount, onCompleteQuiz }) => {
  const [pageCountInput, setPageCountInput] = useState<string>(String(book?.pageCount || 120));
  const [step, setStep] = useState<'overview' | 'quiz' | 'result'>('overview');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [gradedResult, setGradedResult] = useState<{
    correctCount: number;
    pointsAwarded: number;
    questionCount: number;
  } | null>(null);

  useEffect(() => {
    if (book) {
      setPageCountInput(String(book.pageCount || 120));
      setStep('overview');
      setQuestions([]);
      setSelectedAnswers({});
      setGradedResult(null);
      setError('');
    }
  }, [book]);

  if (!book) return null;

  const parsedPages = Math.max(20, Math.min(3000, Math.round(Number(pageCountInput) || 100)));
  const expectedQuestions = Math.max(1, Math.min(50, Math.floor(parsedPages / 20)));

  const handleStartQuiz = async () => {
    setError('');
    if (parsedPages !== book.pageCount) onUpdatePageCount(book.id, parsedPages);
    setLoading(true);
    try {
      const data = await generateBookQuiz({
        title: book.title,
        author: book.author,
        category: book.category || 'Badiiy adabiyot',
        description: book.description || '',
        pageCount: parsedPages,
      });
      setQuestions(data.questions);
      setSelectedAnswers({});
      setStep('quiz');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Testni tuzib bo‘lmadi.');
    } finally {
      setLoading(false);
    }
  };

  const allAnswered = questions.length > 0 && questions.every((q) => typeof selectedAnswers[q.id] === 'number');

  const handleSubmitQuiz = () => {
    let correctCount = 0;
    for (const q of questions) {
      if (selectedAnswers[q.id] === q.correctIndex) correctCount += 1;
    }
    const pointsAwarded = correctCount * 2;
    setGradedResult({ correctCount, pointsAwarded, questionCount: questions.length });
    setStep('result');
    onCompleteQuiz({
      book,
      pageCount: parsedPages,
      questionCount: questions.length,
      correctCount,
      pointsAwarded,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-3 backdrop-blur-md overflow-y-auto"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative my-auto w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl border border-white/15 bg-gradient-to-b from-[#151e3a] to-[#0d1428] p-6 text-slate-100 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Yopish"
          className="absolute right-4 top-4 rounded-xl p-2 text-slate-400 hover:bg-white/10 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex flex-col sm:flex-row gap-4 items-start pr-8">
          {book.image ? (
            <img src={book.image} alt={book.title} className="h-28 w-20 rounded-xl object-cover border border-white/10 shrink-0 bg-slate-900" />
          ) : (
            <div className="h-28 w-20 rounded-xl bg-gradient-to-br from-violet-900 to-cyan-900 grid place-items-center text-3xl shrink-0">📘</div>
          )}
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1 rounded-lg bg-violet-500/20 px-2.5 py-0.5 text-xs font-bold text-violet-200 border border-violet-400/30">
              <BookOpen className="h-3.5 w-3.5" /> Mening kitobim
            </span>
            <h2 className="font-display text-2xl font-extrabold text-white">{book.title}</h2>
            <p className="text-sm text-slate-300">{book.author} · {book.category || 'Badiiy adabiyot'}</p>
            {book.description && <p className="text-xs text-slate-400 line-clamp-2 pt-1">{book.description}</p>}
          </div>
        </div>

        {error && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/15 px-3.5 py-2.5 text-sm text-rose-200">
            <AlertCircle className="h-4 w-4 shrink-0" /> {error}
          </div>
        )}

        {step === 'overview' && (
          <div className="mt-6 space-y-5">
            {existingCompletion ? (
              <div className="rounded-2xl border border-emerald-400/40 bg-emerald-500/10 p-5 space-y-2">
                <div className="flex items-center gap-2 text-emerald-300 font-bold">
                  <CheckCircle2 className="h-5 w-5" /> Bu kitobni o‘qib tugatgansiz!
                </div>
                <p className="text-sm text-slate-200">
                  {existingCompletion.pageCount} betlik kitob bo‘yicha <b>{existingCompletion.questionCount}</b> ta savoldan{' '}
                  <b className="text-emerald-300">{existingCompletion.correctCount}</b> tasiga to‘g‘ri javob berib,{' '}
                  <b className="text-amber-300">+{existingCompletion.pointsAwarded} ball</b> qo‘lga kiritgansiz.
                </p>
                <p className="text-xs text-slate-400">
                  Yakunlangan sana: {new Date(existingCompletion.completedAt).toLocaleDateString('uz-UZ')}
                </p>
              </div>
            ) : (
              <>
                <div className="rounded-2xl border border-cyan-400/25 bg-slate-950/60 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-bold text-white">Avtomatik kitobxonlik testi qoidasi</div>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Har <b className="text-cyan-300">20 betga 1 ta savol</b> avtomatik tuziladi. Har bir to‘g‘ri javob uchun{' '}
                        <b className="text-emerald-300">+2 ball</b> beriladi!
                      </p>
                    </div>
                    <div className="rounded-xl bg-violet-500/20 border border-violet-400/30 px-3 py-2 text-center">
                      <div className="text-lg font-extrabold text-white tabular-nums">{expectedQuestions} ta savol</div>
                      <div className="text-[11px] text-violet-200 tabular-nums">Maksimal: +{expectedQuestions * 2} ball</div>
                    </div>
                  </div>
                  <label className="block space-y-1 text-xs font-semibold text-slate-300">
                    <span>Kitob sahifalari soni (bet)</span>
                    <input
                      type="number"
                      min={20}
                      max={3000}
                      value={pageCountInput}
                      onChange={(e) => setPageCountInput(e.target.value)}
                      className="w-full sm:w-48 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-cyan-400 tabular-nums"
                    />
                  </label>
                </div>

                <button
                  type="button"
                  onClick={handleStartQuiz}
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 via-cyan-500 to-violet-600 py-4 font-display text-base font-extrabold text-white shadow-xl shadow-cyan-500/20 hover:opacity-95 disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      {expectedQuestions} ta savol avtomatik tuzilmoqda...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-5 w-5" />
                      ✅ Kitobni o‘qib tugatdim ({expectedQuestions} ta savolni boshlash)
                    </>
                  )}
                </button>
              </>
            )}
          </div>
        )}

        {step === 'quiz' && (
          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950/60 px-4 py-2.5 text-xs">
              <span className="text-slate-300">
                Jami savollar: <b className="text-white tabular-nums">{questions.length} ta</b> ({parsedPages} bet ÷ 20)
              </span>
              <span className="font-bold text-emerald-300">Har to‘g‘ri javob: +2 ball</span>
            </div>

            <div className="space-y-4">
              {questions.map((q, qIdx) => (
                <div key={q.id} className="rounded-2xl border border-white/10 bg-slate-950/70 p-4 space-y-3">
                  <div className="font-semibold text-sm text-white leading-relaxed">
                    <span className="mr-2 inline-block rounded-md bg-violet-500/25 px-2 py-0.5 text-xs font-bold text-violet-200 tabular-nums">
                      {qIdx + 1}-savol
                    </span>
                    {q.question}
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {q.options.map((opt, optIdx) => {
                      const picked = selectedAnswers[q.id] === optIdx;
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                          className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                            picked ? 'border-cyan-400 bg-cyan-500/20 text-white font-semibold' : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                          }`}
                        >
                          <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold ${picked ? 'bg-cyan-400 text-slate-950' : 'bg-white/10 text-slate-300'}`}>
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              disabled={!allAnswered}
              onClick={handleSubmitQuiz}
              className="w-full rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 py-3.5 font-display text-base font-extrabold text-white shadow-lg disabled:opacity-50"
            >
              {allAnswered ? 'Javoblarni tekshirish va ball olish' : `Barcha savollarga javob bering (${Object.keys(selectedAnswers).length}/${questions.length})`}
            </button>
          </div>
        )}

        {step === 'result' && gradedResult && (
          <div className="mt-6 space-y-5">
            <div className="rounded-2xl border border-emerald-400/40 bg-gradient-to-r from-emerald-950/60 to-violet-950/60 p-5 text-center space-y-2">
              <Award className="mx-auto h-11 w-11 text-amber-300" />
              <h3 className="font-display text-2xl font-extrabold text-white">Tabriklaymiz! Kitob yakunlandi</h3>
              <p className="text-sm text-slate-200">
                <b className="tabular-nums">{gradedResult.questionCount}</b> ta savoldan{' '}
                <b className="text-emerald-300 tabular-nums">{gradedResult.correctCount}</b> tasiga to‘g‘ri javob berdingiz.
              </p>
              <div className="inline-block rounded-xl bg-amber-400/20 border border-amber-400/40 px-4 py-2 text-lg font-extrabold text-amber-300 tabular-nums">
                +{gradedResult.pointsAwarded} ball qo‘shildi!
              </div>
            </div>

            <div className="space-y-3">
              {questions.map((q, idx) => {
                const userChoice = selectedAnswers[q.id];
                const isRight = userChoice === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className={`rounded-2xl border p-4 space-y-1.5 text-sm ${
                      isRight ? 'border-emerald-500/35 bg-emerald-500/10' : 'border-rose-500/35 bg-rose-500/10'
                    }`}
                  >
                    <div className="font-semibold text-white">{idx + 1}. {q.question}</div>
                    <div className="text-xs">
                      Sizning javobingiz:{' '}
                      <span className={isRight ? 'text-emerald-300 font-bold' : 'text-rose-300 font-bold'}>
                        {q.options[userChoice] || '—'} {isRight ? '✅ (+2 ball)' : '❌'}
                      </span>
                    </div>
                    {!isRight && (
                      <div className="text-xs text-emerald-300">To‘g‘ri javob: <b>{q.options[q.correctIndex]}</b></div>
                    )}
                    <div className="text-xs text-slate-300">{q.explanation}</div>
                  </div>
                );
              })}
            </div>

            <button type="button" onClick={onClose} className="w-full rounded-xl bg-white/10 py-3 font-bold text-white hover:bg-white/15">
              Yopish
            </button>
          </div>
        )}
      </div>
    </div>
  );
};