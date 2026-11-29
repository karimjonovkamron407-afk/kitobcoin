import React, { useEffect, useState } from 'react';
import {
  Search,
  MapPin,
  BookOpen,
  Heart,
  MessageCircle,
  Sparkles,
  Plus,
  Upload,
  Loader2,
  BookPlus,
  CheckCircle2,
  School,
  Repeat,
  Award,
  Copy,
  Trash2,
  Trophy,
  Coins,
  ShieldCheck,
  Bell,
  Send,
  Navigation,
} from 'lucide-react';
import {
  type BookItem,
  type ChatMessage,
  type ExchangeItem,
  type ExchangeMode,
  type LeaderboardEntry,
  type NotificationItem,
  type QuizCompletion,
  type UserProfile,
  type WishlistItem,
  CARD_NUMBER,
  CATEGORIES,
  COIN_SOM,
  CONDITIONS,
  LEVELS,
  UZ_REGIONS,
  formatLocationLine,
  geocodeAddress,
  getLevel,
  reverseGeocodeCoords,
} from './store';
import { NearbyMapPane } from './NearbyMapPane';

/* ================= HOME VIEW ================= */
export const HomeView: React.FC<{
  books: BookItem[];
  currentUser: UserProfile | null;
  leaderboard: LeaderboardEntry[];
  onNavigate: (page: 'books' | 'add' | 'cabinet' | 'rules' | 'rating', subTab?: 'nearby') => void;
}> = ({ books, currentUser, leaderboard, onNavigate }) => {
  const featured = books.filter((b) => b.approved === true && !b.exchanged).slice(0, 3);
  const myRankIdx = currentUser ? leaderboard.findIndex((x) => x.uid === currentUser.uid) : -1;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 space-y-12">
      <section className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
        <div className="lg:col-span-7 space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-violet-200">
            O‘zbekistondagi kitob almashish platformasi
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.05] text-white">
            Kitob{' '}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">almashing</span>, yaqin qo‘shnini toping va ball yig‘ing
          </h1>
          <p className="text-base text-slate-300 leading-relaxed max-w-xl">
            Google Xarita orqali sizga eng yaqin kitobxonni topib almashing, kitobni o‘qib tugatgach har 20 betga 1 ta savoldan test yechib har to‘g‘ri javob uchun +2 ball qo‘lga kiriting.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('books', 'nearby')}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-xl shadow-emerald-500/20 hover:opacity-95"
            >
              <MapPin className="h-4 w-4" /> Menga eng yaqin nuqta
            </button>
            <button
              type="button"
              onClick={() => onNavigate('books')}
              className="rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg"
            >
              📚 Katalogga o‘tish
            </button>
            <button
              type="button"
              onClick={() => onNavigate('add')}
              className="rounded-2xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              ➕ Kitob joylash
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative rounded-3xl border border-white/15 bg-gradient-to-br from-[#1a1440] via-[#0c2040] to-[#0a1628] p-6 shadow-2xl overflow-hidden">
            <div className="grid grid-cols-3 gap-3">
              {featured.map((b, i) => (
                <div
                  key={b.id}
                  onClick={() => onNavigate('books')}
                  className={`cursor-pointer rounded-xl bg-slate-950/70 p-2 border border-white/10 transition hover:scale-105 ${i === 1 ? '-translate-y-2' : ''}`}
                >
                  {b.image ? (
                    <img src={b.image} alt={b.title} className="aspect-[3/4] w-full rounded-lg object-cover" />
                  ) : (
                    <div className="aspect-[3/4] grid place-items-center text-3xl">📘</div>
                  )}
                  <div className="mt-1.5 truncate text-[11px] font-semibold text-slate-200">{b.title}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-slate-950/70 px-3.5 py-2.5 text-xs">
              <span className="text-emerald-300 font-bold">✅ 20 bet = 1 savol (+2 ball)</span>
              <span className="text-cyan-300 font-semibold">📍 Google Xarita</span>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-white/10 bg-[#0f1629] p-5">
          <div className="font-display text-3xl font-extrabold text-white tabular-nums">
            {books.filter((b) => b.approved === true && !b.exchanged).length}
          </div>
          <div className="text-xs text-slate-400 mt-1">Katalogdagi faol kitoblar</div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#0f1629] p-5">
          <div className="font-display text-3xl font-extrabold text-emerald-300 tabular-nums">
            {currentUser ? `${currentUser.points} ball` : '+2 ball'}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {currentUser ? 'Sizning ballaringiz' : 'Har bir to‘g‘ri test javobi uchun'}
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#0f1629] p-5">
          <div className="font-display text-3xl font-extrabold text-cyan-300 tabular-nums">
            {myRankIdx >= 0 ? `${myRankIdx + 1}-o‘rin` : `${LEVELS.length} daraja`}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {myRankIdx >= 0 ? 'Reytingdagi o‘rningiz' : 'Sertifikat va mukofotlar'}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          ['📍', '1. Eng yaqin nuqtani toping', 'Ro‘yxatdan o‘tishda kiritilgan viloyat, tuman, shahar, mahalla, ko‘cha va maktab orqali Google Xaritada eng yaqin odam bilan almashing.'],
          ['📖', '2. Kitobni o‘qib tugating', 'Kabinetdagi «Mening kitoblarim» bo‘limidan kitobga kiring va «Kitobni o‘qib tugatdim» tugmasini bosing.'],
          ['🏆', '3. Test yechib +2 ball oling', 'Kitobning har 20 betiga 1 ta savol avtomatik tuziladi. Har bir to‘g‘ri javob uchun +2 ball hisoblanadi!'],
        ].map(([ic, title, desc]) => (
          <div key={title} className="rounded-2xl border border-white/10 bg-[#0f1629] p-6 space-y-2">
            <div className="text-3xl">{ic}</div>
            <h3 className="font-display text-lg font-bold text-white">{title}</h3>
            <p className="text-sm text-slate-400">{desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

/* ================= BOOKS VIEW ================= */
export const BooksView: React.FC<{
  books: BookItem[];
  wishlists: WishlistItem[];
  currentUser: UserProfile | null;
  favorites: string[];
  initialTab?: 'catalog' | 'nearby' | 'wishlist';
  getRatingStats: (bookId: string) => { avg: number; count: number };
  onToggleFavorite: (bookId: string) => void;
  onOpenExchange: (bookId: string) => void;
  onOpenBook: (bookId: string) => void;
  onStartChat: (uid: string, nick: string) => void;
  onAddWishlist: (item: { title: string; author: string; category: string }) => void;
}> = ({
  books,
  wishlists,
  currentUser,
  favorites,
  initialTab = 'catalog',
  getRatingStats,
  onToggleFavorite,
  onOpenExchange,
  onOpenBook,
  onStartChat,
  onAddWishlist,
}) => {
  const [subTab, setSubTab] = useState<'catalog' | 'nearby' | 'wishlist'>(initialTab);
  useEffect(() => setSubTab(initialTab), [initialTab]);

  const [queryText, setQueryText] = useState('');
  const [category, setCategory] = useState('');
  const [sortBy, setSortBy] = useState<'smart' | 'new' | 'stars' | 'title'>('smart');
  const [onlyFavs, setOnlyFavs] = useState(false);

  const [wishTitle, setWishTitle] = useState('');
  const [wishAuthor, setWishAuthor] = useState('');
  const [wishCategory, setWishCategory] = useState(CATEGORIES[0]);

  const visible = books.filter((b) => b.approved === true && !b.exchanged);

  const filtered = visible
    .filter((b) => {
      const q = queryText.trim().toLowerCase();
      if (q) {
        const hay = `${b.title} ${b.author} ${b.wantBook || ''} ${formatLocationLine(b.ownerLocation)}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (category && (b.category || 'Boshqa') !== category) return false;
      if (onlyFavs && !favorites.includes(b.id)) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title, 'uz');
      if (sortBy === 'new') return (b.createdAt || 0) - (a.createdAt || 0);
      if (sortBy === 'stars') {
        const sa = getRatingStats(a.id);
        const sb = getRatingStats(b.id);
        return sb.avg - sa.avg || sb.count - sa.count;
      }
      const pa = a.premiumUntil && a.premiumUntil > Date.now() ? 1 : 0;
      const pb = b.premiumUntil && b.premiumUntil > Date.now() ? 1 : 0;
      return pb - pa || (b.createdAt || 0) - (a.createdAt || 0);
    });

  const handleWishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wishTitle.trim()) return;
    onAddWishlist({ title: wishTitle.trim(), author: wishAuthor.trim(), category: wishCategory });
    setWishTitle('');
    setWishAuthor('');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-7 space-y-6">
      <div className="text-center space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-violet-200">
          Kitoblar katalogi
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
          Kitoblar va{' '}
          <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">eng yaqin nuqta</span>
        </h1>
        <p className="text-sm text-slate-400 max-w-xl mx-auto">
          Katalogdan kitob tanlang yoki Google Xarita yordamida sizga eng yaqin odamni topib almashing.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={() => setSubTab('catalog')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
            subTab === 'catalog'
              ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-600/25'
              : 'border border-white/10 bg-[#0f1629] text-slate-300 hover:text-white'
          }`}
        >
          <BookOpen className="h-4 w-4" /> Katalog ({visible.length})
        </button>
        <button
          type="button"
          onClick={() => setSubTab('nearby')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
            subTab === 'nearby'
              ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 shadow-lg shadow-emerald-500/25'
              : 'border border-emerald-400/30 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20'
          }`}
        >
          <MapPin className="h-4 w-4" /> Menga eng yaqin nuqta
        </button>
        <button
          type="button"
          onClick={() => setSubTab('wishlist')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
            subTab === 'wishlist'
              ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg'
              : 'border border-white/10 bg-[#0f1629] text-slate-300 hover:text-white'
          }`}
        >
          🔎 Qidirilayotganlar ({wishlists.length})
        </button>
      </div>

      {subTab === 'nearby' && (
        <NearbyMapPane
          books={books}
          currentUser={currentUser}
          onExchange={onOpenExchange}
          onOpenBook={onOpenBook}
          onStartChat={onStartChat}
        />
      )}

      {subTab === 'catalog' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-3 rounded-2xl border border-white/10 bg-[#0f1629]/80 p-3.5">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
                placeholder="Kitob nomi, muallif yoki manzil..."
                className="w-full rounded-xl border border-slate-700 bg-slate-950/80 py-2.5 pl-9 pr-3 text-sm text-white outline-none focus:border-violet-500"
              />
            </div>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl border border-slate-700 bg-slate-950/80 px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            >
              <option value="">Barcha toifalar</option>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="rounded-xl border border-slate-700 bg-slate-950/80 px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            >
              <option value="smart">Tavsiya etilgan</option>
              <option value="new">Yangi qo‘shilgan</option>
              <option value="stars">Reyting bo‘yicha</option>
              <option value="title">Alifbo bo‘yicha</option>
            </select>
            <button
              type="button"
              onClick={() => setOnlyFavs((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-sm font-semibold transition ${
                onlyFavs ? 'border-rose-400/50 bg-rose-500/20 text-rose-200' : 'border-slate-700 bg-slate-950/80 text-slate-300 hover:text-white'
              }`}
            >
              <Heart className={`h-4 w-4 ${onlyFavs ? 'fill-rose-400 text-rose-400' : ''}`} /> Sevimlilar
            </button>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#0f1629] p-12 text-center text-slate-400">
              Qidiruv bo‘yicha kitoblar topilmadi.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((book) => {
                const isFav = favorites.includes(book.id);
                const isMine = currentUser && book.ownerUid === currentUser.uid;
                const isPrem = book.premiumUntil && book.premiumUntil > Date.now();
                const rating = getRatingStats(book.id);

                return (
                  <article
                    key={book.id}
                    onClick={() => onOpenBook(book.id)}
                    className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border bg-gradient-to-b from-[#141c34] to-[#0e1528] transition hover:-translate-y-1 ${
                      isPrem ? 'border-violet-500/60 shadow-lg shadow-violet-600/15' : 'border-white/10 hover:border-violet-500/40'
                    }`}
                  >
                    <div className="relative h-56 bg-[#0b1020] border-b border-white/10 p-3 flex items-center justify-center overflow-hidden">
                      {book.image ? (
                        <img src={book.image} alt={book.title} className="h-full w-full object-contain transition duration-300 group-hover:scale-105" loading="lazy" />
                      ) : (
                        <div className="text-6xl">📘</div>
                      )}
                      {isPrem && (
                        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 px-2.5 py-1 text-[11px] font-bold text-white shadow">
                          <Sparkles className="h-3 w-3" /> Premium
                        </span>
                      )}
                      <span className="absolute right-3 top-3 rounded-lg bg-slate-950/80 px-2 py-0.5 text-[11px] font-bold text-cyan-300 border border-white/10 tabular-nums">
                        {book.pageCount || 160} bet
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-4 space-y-2">
                      <div>
                        <h3 className="font-display text-lg font-bold text-white line-clamp-1">{book.title}</h3>
                        <p className="text-xs text-slate-400">{book.author} · {book.condition}</p>
                      </div>
                      <p className="text-xs text-slate-400 flex items-start gap-1 line-clamp-2">
                        <MapPin className="h-3.5 w-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{formatLocationLine(book.ownerLocation)}</span>
                      </p>
                      {rating.count > 0 && <div className="text-xs font-bold text-amber-300 tabular-nums">★ {rating.avg} ({rating.count})</div>}
                      {book.wantBook && book.exchangeMode !== 'coin' && (
                        <p className="text-xs text-slate-300">🔄 <b className="text-violet-300">{book.wantBook}</b></p>
                      )}
                      {Number(book.coinPrice) > 0 && (
                        <p className="text-xs font-bold text-amber-300">🪙 {book.coinPrice} Coin bilan ham olish mumkin</p>
                      )}

                      <div className="mt-auto flex items-center gap-2 pt-3" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          onClick={() => onToggleFavorite(book.id)}
                          aria-label="Sevimli"
                          className={`rounded-xl border p-2.5 transition ${
                            isFav ? 'border-rose-400/50 bg-rose-500/20 text-rose-400' : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                          }`}
                        >
                          <Heart className={`h-4 w-4 ${isFav ? 'fill-rose-400' : ''}`} />
                        </button>
                        {!isMine ? (
                          <button
                            type="button"
                            onClick={() => onOpenExchange(book.id)}
                            className="flex-1 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 py-2.5 text-xs font-bold text-white shadow hover:opacity-95"
                          >
                            🔄 Almashish
                          </button>
                        ) : (
                          <span className="flex-1 rounded-xl border border-white/10 bg-white/5 py-2.5 text-center text-xs font-semibold text-slate-400">
                            Sizning kitobingiz
                          </span>
                        )}
                        {!isMine && (
                          <button
                            type="button"
                            onClick={() => onStartChat(book.ownerUid, book.ownerNick)}
                            title="Egasi bilan yozishish"
                            className="rounded-xl border border-white/15 bg-white/5 p-2.5 text-slate-200 hover:bg-white/10"
                          >
                            <MessageCircle className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {subTab === 'wishlist' && (
        <div className="mx-auto max-w-3xl space-y-5">
          <form onSubmit={handleWishSubmit} className="rounded-2xl border border-white/10 bg-[#0f1629] p-5 space-y-3">
            <h3 className="font-display text-lg font-bold text-white">Qidirayotgan kitobingizni e’lon qiling</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                required
                value={wishTitle}
                onChange={(e) => setWishTitle(e.target.value)}
                placeholder="Kitob nomi *"
                className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500"
              />
              <input
                type="text"
                value={wishAuthor}
                onChange={(e) => setWishAuthor(e.target.value)}
                placeholder="Muallif"
                className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500"
              />
              <select
                value={wishCategory}
                onChange={(e) => setWishCategory(e.target.value)}
                className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500"
              >
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <button type="submit" className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2.5 text-sm font-bold text-white">
              <Plus className="h-4 w-4" /> Ro‘yxatga qo‘shish
            </button>
          </form>

          <div className="space-y-2.5">
            {wishlists.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-[#0f1629] p-8 text-center text-sm text-slate-400">
                Hali qidirilayotgan kitoblar e’loni yo‘q.
              </div>
            ) : (
              wishlists.map((w) => (
                <div key={w.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0f1629] p-4">
                  <div>
                    <div className="font-bold text-white">🔎 {w.title}</div>
                    <div className="text-xs text-slate-400">
                      {w.author ? `${w.author} · ` : ''}{w.category} · Qidiruvchi: <b className="text-cyan-300">{w.nick}</b>
                    </div>
                  </div>
                  {currentUser && w.uid !== currentUser.uid && (
                    <button
                      type="button"
                      onClick={() => onStartChat(w.uid, w.nick)}
                      className="rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/15"
                    >
                      💬 Menda bor
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

/* ================= ADD BOOK VIEW ================= */
function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 640 / Math.max(img.naturalWidth, img.naturalHeight));
      const w = Math.round(img.naturalWidth * scale);
      const h = Math.round(img.naturalHeight * scale);
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
      }
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/jpeg', 0.72));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Rasmni o‘qib bo‘lmadi.'));
    };
    img.src = url;
  });
}

export const AddBookView: React.FC<{
  currentUser: UserProfile | null;
  onRequireAuth: () => void;
  onAddBook: (book: BookItem, usePremium: boolean) => void;
}> = ({ currentUser, onRequireAuth, onAddBook }) => {
  const [lookupQuery, setLookupQuery] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [condition, setCondition] = useState(CONDITIONS[1]);
  const [pageCount, setPageCount] = useState('220');
  const [exchangeMode, setExchangeMode] = useState<ExchangeMode>('both');
  const [wantBook, setWantBook] = useState('');
  const [coinPrice, setCoinPrice] = useState('20');
  const [telegram, setTelegram] = useState(currentUser?.telegram || '');
  const [description, setDescription] = useState('');
  const [imageData, setImageData] = useState('');
  const [usePremium, setUsePremium] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const handleLookup = async () => {
    if (!lookupQuery.trim()) return;
    setLookupLoading(true);
    setStatusMsg('');
    try {
      const res = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(lookupQuery.trim())}&maxResults=1`);
      const data = (await res.json()) as {
        items?: Array<{ volumeInfo?: { title?: string; authors?: string[]; pageCount?: number; description?: string } }>;
      };
      const info = data.items?.[0]?.volumeInfo;
      if (info) {
        if (info.title) setTitle(info.title);
        if (info.authors?.length) setAuthor(info.authors.join(', '));
        if (info.pageCount && info.pageCount > 0) setPageCount(String(info.pageCount));
        if (info.description) setDescription(info.description.slice(0, 400));
        setStatusMsg('📚 Kitob ma’lumotlari va sahifa soni avtomatik to‘ldirildi!');
      } else {
        setStatusMsg('Qidiruv bo‘yicha ma’lumot topilmadi, qo‘lda kiriting.');
      }
    } catch {
      setStatusMsg('Qidiruv xizmati vaqtincha javob bermadi, qo‘lda kiriting.');
    } finally {
      setLookupLoading(false);
    }
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setStatusMsg('Rasm hajmi 2 MB dan oshmasin.');
      return;
    }
    try {
      setImageData(await compressImageFile(file));
    } catch {
      setStatusMsg('Rasmni yuklashda xatolik.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      onRequireAuth();
      return;
    }
    if (!title.trim() || !author.trim()) {
      setStatusMsg('Kitob nomi va muallifni kiriting.');
      return;
    }
    if (usePremium && currentUser.coins < 5) {
      setStatusMsg('Premium joylash uchun kamida 5 Coin kerak.');
      return;
    }

    const pages = Math.max(20, Math.min(3000, Math.round(Number(pageCount) || 160)));
    const parsedCoin = exchangeMode === 'book' ? 0 : Math.max(1, Number(coinPrice) || 20);
    let cleanTg = telegram.trim();
    if (cleanTg && !cleanTg.startsWith('@')) cleanTg = '@' + cleanTg;

    onAddBook(
      {
        id: 'book_' + Date.now().toString(36),
        title: title.trim(),
        author: author.trim(),
        category,
        condition,
        pageCount: pages,
        exchangeMode,
        wantBook: exchangeMode === 'coin' ? '' : wantBook.trim(),
        coinPrice: parsedCoin,
        telegram: cleanTg,
        description: description.trim(),
        image: imageData,
        approved: true,
        exchanged: false,
        premiumUntil: usePremium ? Date.now() + 7 * 86400000 : undefined,
        ownerUid: currentUser.uid,
        ownerNick: currentUser.nickname,
        ownerLocation: {
          region: currentUser.region,
          district: currentUser.district,
          city: currentUser.city,
          mahalla: currentUser.mahalla,
          street: currentUser.street,
          school: currentUser.school,
          lat: currentUser.lat,
          lng: currentUser.lng,
          formattedAddress: currentUser.formattedAddress,
        },
        createdAt: Date.now(),
      },
      usePremium
    );
    setTitle('');
    setAuthor('');
    setWantBook('');
    setDescription('');
    setImageData('');
    setUsePremium(false);
  };

  const expectedQuestions = Math.max(1, Math.floor((Number(pageCount) || 100) / 20));

  return (
    <div className="mx-auto max-w-3xl px-4 py-7 space-y-6">
      <div className="text-center space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-violet-200">
          Kitob qo‘shish
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
          Kitob <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">joylash</span>
        </h1>
        <p className="text-sm text-slate-400">
          Kitob sahifalari soni avtomatik test (har 20 betga 1 savol) tuzish uchun ishlatiladi.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#141c34] to-[#0e1528] p-5 sm:p-7 space-y-5 shadow-xl">
        <div className="rounded-2xl border border-cyan-500/25 bg-slate-950/60 p-3.5 space-y-2">
          <div className="text-xs font-semibold text-cyan-300">ISBN yoki kitob nomi bilan tezkor to‘ldirish</div>
          <div className="flex gap-2">
            <input
              type="text"
              value={lookupQuery}
              onChange={(e) => setLookupQuery(e.target.value)}
              placeholder="Masalan: Atom odatlar yoki 9780735211292"
              className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-cyan-400"
            />
            <button
              type="button"
              onClick={handleLookup}
              disabled={lookupLoading}
              className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500/20 border border-cyan-400/40 px-4 py-2 text-xs font-bold text-cyan-200 hover:bg-cyan-500/30"
            >
              {lookupLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />} Izlash
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block space-y-1.5 text-xs font-semibold text-slate-300">
            <span>Kitob nomi *</span>
            <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="O‘tkan kunlar" className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500" />
          </label>
          <label className="block space-y-1.5 text-xs font-semibold text-slate-300">
            <span>Muallif *</span>
            <input type="text" required value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Abdulla Qodiriy" className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500" />
          </label>
          <label className="block space-y-1.5 text-xs font-semibold text-slate-300">
            <span>Toifa</span>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500">
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </label>
          <label className="block space-y-1.5 text-xs font-semibold text-slate-300">
            <span>Holati</span>
            <select value={condition} onChange={(e) => setCondition(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500">
              {CONDITIONS.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </label>
          <label className="block space-y-1.5 text-xs font-semibold text-slate-300">
            <span>Sahifalar soni (bet) *</span>
            <input type="number" min={20} max={3000} required value={pageCount} onChange={(e) => setPageCount(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500 tabular-nums" />
            <span className="text-[11px] text-cyan-300">Test uchun: {expectedQuestions} ta savol (har 20 betga 1 ta)</span>
          </label>
          <label className="block space-y-1.5 text-xs font-semibold text-slate-300">
            <span>Telegram (ixtiyoriy)</span>
            <input type="text" value={telegram} onChange={(e) => setTelegram(e.target.value)} placeholder="@username" className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500" />
          </label>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-semibold text-slate-300">Almashish turi</div>
          <div className="grid grid-cols-3 gap-2">
            {([['both', '🔄 / 🪙 Ikkalasi'], ['book', '📚 Faqat kitobga'], ['coin', '🪙 Faqat Coin']] as const).map(([val, lbl]) => (
              <button
                key={val}
                type="button"
                onClick={() => setExchangeMode(val)}
                className={`rounded-xl border py-2.5 text-xs font-bold transition ${
                  exchangeMode === val ? 'border-violet-400 bg-violet-500/25 text-white' : 'border-white/10 bg-slate-950/60 text-slate-400 hover:text-white'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {exchangeMode !== 'coin' && (
            <label className="block space-y-1.5 text-xs font-semibold text-slate-300">
              <span>Qaysi kitobga almashtirmoqchisiz?</span>
              <input type="text" value={wantBook} onChange={(e) => setWantBook(e.target.value)} placeholder="Masalan: Mehrobdan chayon" className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500" />
            </label>
          )}
          {exchangeMode !== 'book' && (
            <label className="block space-y-1.5 text-xs font-semibold text-slate-300">
              <span>Coin narxi</span>
              <input type="number" min={1} max={10000} value={coinPrice} onChange={(e) => setCoinPrice(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500 tabular-nums" />
            </label>
          )}
        </div>

        <label className="block space-y-1.5 text-xs font-semibold text-slate-300">
          <span>Qisqacha tavsif</span>
          <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Kitob holati, mazmuni yoki uchrashuv haqida qisqacha..." className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500" />
        </label>

        <div className="space-y-2">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/10">
            <Upload className="h-4 w-4 text-cyan-400" />
            <span>Kitob rasmini yuklash (ixtiyoriy, maks 2 MB)</span>
            <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
          </label>
          {imageData && <img src={imageData} alt="Kitob rasmi" className="h-40 rounded-xl border border-white/15 object-cover" />}
        </div>

        <label className="flex items-center justify-between gap-3 rounded-2xl border border-violet-400/30 bg-violet-500/10 p-3.5 cursor-pointer">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-5 w-5 text-violet-300" />
            <div>
              <div className="text-sm font-bold text-white">⭐ Premium joylash (7 kun tepada)</div>
              <div className="text-xs text-slate-400">Narxi: 5 Coin</div>
            </div>
          </div>
          <input type="checkbox" checked={usePremium} onChange={(e) => setUsePremium(e.target.checked)} className="h-5 w-5 accent-violet-500" />
        </label>

        {currentUser && (
          <div className="rounded-xl border border-white/10 bg-slate-950/60 px-3.5 py-2.5 text-xs text-slate-300">
            📍 Joylashuv avtomatik biriktiriladi: <b className="text-cyan-300">{formatLocationLine(currentUser)}</b>
          </div>
        )}

        {statusMsg && <div className="text-center text-sm font-semibold text-emerald-300">{statusMsg}</div>}

        <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 py-3.5 font-display text-base font-extrabold text-white shadow-xl shadow-violet-600/20 hover:opacity-95">
          <BookPlus className="h-5 w-5" /> Kitobni joylash (+15 ball)
        </button>
      </form>
    </div>
  );
};

/* ================= CABINET VIEW ================= */
export const CabinetView: React.FC<{
  currentUser: UserProfile | null;
  books: BookItem[];
  exchanges: ExchangeItem[];
  quizCompletions: QuizCompletion[];
  onRequireAuth: () => void;
  onOpenBookForQuiz: (book: BookItem) => void;
  onConfirmExchange: (exId: string, enteredCode?: string) => void;
  onRejectExchange: (exId: string) => void;
  onDeleteBook: (bookId: string) => void;
  onCopyToast: (msg: string) => void;
}> = ({
  currentUser,
  books,
  exchanges,
  quizCompletions,
  onRequireAuth,
  onOpenBookForQuiz,
  onConfirmExchange,
  onRejectExchange,
  onDeleteBook,
  onCopyToast,
}) => {
  const [codeInputs, setCodeInputs] = useState<Record<string, string>>({});

  if (!currentUser) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center space-y-4">
        <div className="text-6xl">👤</div>
        <h2 className="font-display text-2xl font-extrabold text-white">Shaxsiy kabinetga kiring</h2>
        <p className="text-sm text-slate-400">
          Almashgan kitoblaringizni ko‘rish, «Kitobni o‘qib tugatdim» testini yechish va ball yig‘ish uchun tizimga kiring.
        </p>
        <button type="button" onClick={onRequireAuth} className="rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3 font-bold text-white">
          Kirish / Ro‘yxatdan o‘tish
        </button>
      </div>
    );
  }

  const postedBooks = books.filter((b) => b.ownerUid === currentUser.uid);
  const myExchanges = exchanges.filter((x) => x.fromUid === currentUser.uid || x.toUid === currentUser.uid);
  const completedExchanges = myExchanges.filter((x) => x.status === 'done' || x.done);

  const acquiredBooks: BookItem[] = [];
  for (const ex of completedExchanges) {
    const receivedBookId = ex.fromUid === currentUser.uid ? ex.takeId : ex.giveId;
    const receivedTitle = ex.fromUid === currentUser.uid ? ex.takeBook : ex.giveBook;
    if (!receivedBookId && !receivedTitle) continue;
    if (postedBooks.some((pb) => pb.id === receivedBookId) || acquiredBooks.some((ab) => ab.id === receivedBookId)) continue;
    const orig = books.find((b) => b.id === receivedBookId);
    acquiredBooks.push({
      id: receivedBookId || `acq_${ex.id}`,
      title: orig?.title || receivedTitle,
      author: orig?.author || 'Kitobxon almashuvi',
      condition: orig?.condition || 'Yaxshi',
      category: orig?.category || 'Badiiy adabiyot',
      pageCount: orig?.pageCount || 160,
      description: orig?.description || '',
      image: orig?.image || '',
      ownerUid: currentUser.uid,
      ownerNick: currentUser.nickname,
      approved: true,
      acquiredViaExchange: true,
      fromExchangeId: ex.id,
      createdAt: ex.completedAt || ex.at,
    });
  }

  const allMyBooks = [...acquiredBooks, ...postedBooks];
  const getCompletion = (bookId: string) => quizCompletions.find((q) => q.uid === currentUser.uid && q.bookId === bookId);

  const copyRefLink = async () => {
    const link = `${window.location.origin}/?ref=${currentUser.code || ''}`;
    try {
      await navigator.clipboard.writeText(link);
      onCopyToast('Taklif havolasi nusxalandi!');
    } catch {
      onCopyToast(`Taklif kodingiz: ${currentUser.code}`);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-7 space-y-6">
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#141c34] to-[#0e1528] p-6 shadow-xl">
        <div className="flex flex-wrap items-center gap-4 mb-5">
          <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 font-display text-2xl font-extrabold text-white shadow-lg shadow-violet-600/30">
            {currentUser.nickname.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="font-display text-2xl font-extrabold text-white">{currentUser.nickname}</h1>
            <p className="text-sm text-slate-400">{currentUser.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
          <div className="flex justify-between rounded-xl border border-white/10 bg-slate-950/60 px-3.5 py-2.5">
            <span className="text-slate-400">Viloyat</span>
            <b className="text-white">{currentUser.region || '—'}</b>
          </div>
          <div className="flex justify-between rounded-xl border border-white/10 bg-slate-950/60 px-3.5 py-2.5">
            <span className="text-slate-400">Tuman / Shahar</span>
            <b className="text-white">{[currentUser.district, currentUser.city].filter(Boolean).join(', ') || '—'}</b>
          </div>
          <div className="flex justify-between rounded-xl border border-white/10 bg-slate-950/60 px-3.5 py-2.5">
            <span className="text-slate-400 flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-cyan-400" /> Mahalla / Ko‘cha</span>
            <b className="text-right text-white">{[currentUser.mahalla, currentUser.street].filter(Boolean).join(', ') || '—'}</b>
          </div>
          <div className="flex justify-between rounded-xl border border-white/10 bg-slate-950/60 px-3.5 py-2.5">
            <span className="text-slate-400 flex items-center gap-1"><School className="h-3.5 w-3.5 text-violet-400" /> Maktab</span>
            <b className="text-cyan-300">{currentUser.school || '—'}</b>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            [allMyBooks.length, 'Mening kitoblarim', 'text-white'],
            [completedExchanges.length, 'Almashuvlar', 'text-cyan-300'],
            [currentUser.points, 'Ballar', 'text-amber-300'],
          ].map(([val, lbl, cls]) => (
            <div key={lbl as string} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-center">
              <div className={`font-display text-2xl font-extrabold tabular-nums ${cls as string}`}>{val}</div>
              <div className="text-xs text-slate-400">{lbl}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-emerald-400/25 bg-[#0f1629] p-5 sm:p-6 space-y-4">
        <div>
          <h2 className="font-display text-xl font-extrabold text-white flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-emerald-400" /> Mening kitoblarim
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Istalgan kitob ustiga bosing → «✅ Kitobni o‘qib tugatdim» tugmasi orqali har 20 betga 1 ta savoldan test yeching (+2 ball / to‘g‘ri javob).
          </p>
        </div>

        {allMyBooks.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-6 text-center text-sm text-slate-400">
            Hali kitoblaringiz yo‘q. Kitob joylang yoki katalogdan kitob almashing!
          </div>
        ) : (
          <div className="space-y-2.5">
            {allMyBooks.map((book) => {
              const comp = getCompletion(book.id);
              const qCount = Math.max(1, Math.floor((book.pageCount || 160) / 20));
              return (
                <div
                  key={book.id}
                  onClick={() => onOpenBookForQuiz(book)}
                  className="group cursor-pointer rounded-2xl border border-white/10 bg-slate-950/70 p-4 transition hover:border-emerald-400/50 hover:bg-slate-900/90"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {book.image ? (
                        <img src={book.image} alt={book.title} className="h-14 w-11 rounded-lg object-cover border border-white/10 shrink-0" />
                      ) : (
                        <div className="h-14 w-11 rounded-lg bg-violet-950 grid place-items-center text-xl shrink-0">📘</div>
                      )}
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display font-bold text-white group-hover:text-emerald-300 transition truncate">{book.title}</h3>
                          {book.acquiredViaExchange && (
                            <span className="rounded-md bg-cyan-500/20 px-2 py-0.5 text-[11px] font-bold text-cyan-300">🔄 Almashib olingan</span>
                          )}
                          {book.exchanged && !book.acquiredViaExchange && (
                            <span className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] text-slate-300">Almashilgan</span>
                          )}
                        </div>
                        <p className="text-xs text-slate-400">
                          {book.author} · <span className="tabular-nums">{book.pageCount || 160} bet</span> · {qCount} ta test savoli
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0" onClick={(e) => e.stopPropagation()}>
                      {comp ? (
                        <button
                          type="button"
                          onClick={() => onOpenBookForQuiz(book)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-2 text-xs font-bold text-emerald-300"
                        >
                          <CheckCircle2 className="h-4 w-4" /> O‘qib tugatilgan (+{comp.pointsAwarded} ball)
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onOpenBookForQuiz(book)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-3.5 py-2 text-xs font-bold text-slate-950 shadow hover:opacity-95"
                        >
                          <Sparkles className="h-3.5 w-3.5" /> Kitobni o‘qib tugatdim
                        </button>
                      )}
                      {!book.acquiredViaExchange && currentUser.isAdmin && (
                        <button
                          type="button"
                          onClick={() => onDeleteBook(book.id)}
                          className="rounded-xl border border-rose-500/40 p-2 text-rose-300 hover:bg-rose-500/15"
                          title="O‘chirish"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="rounded-3xl border border-white/10 bg-[#0f1629] p-5 sm:p-6 space-y-4">
        <h2 className="font-display text-xl font-extrabold text-white flex items-center gap-2">
          <Repeat className="h-5 w-5 text-violet-400" /> Almashuvlarim ({myExchanges.length})
        </h2>

        {myExchanges.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-6 text-center text-sm text-slate-400">
            Hali almashuv takliflari yo‘q.
          </div>
        ) : (
          <div className="space-y-3">
            {myExchanges.map((ex) => {
              const isIncoming = ex.toUid === currentUser.uid;
              const isDone = ex.status === 'done' || ex.done;
              return (
                <div key={ex.id} className="rounded-2xl border border-white/10 bg-slate-950/70 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-sm font-bold text-white">
                      {ex.fromNick} («{ex.giveBook}») ↔ {ex.toNick} («{ex.takeBook}»)
                    </div>
                    <span
                      className={`rounded-lg px-2.5 py-0.5 text-xs font-bold ${
                        isDone ? 'bg-emerald-500/20 text-emerald-300' : ex.status === 'rejected' ? 'bg-rose-500/20 text-rose-300' : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      {isDone ? '✅ Yakunlangan' : ex.status === 'rejected' ? '❌ Rad etilgan' : '⏳ Kutilmoqda'}
                    </span>
                  </div>

                  {!isDone && ex.status === 'pending' && (
                    <div className="flex flex-wrap items-center gap-2">
                      {ex.confirmCode && (
                        <span className="rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-3 py-1.5 text-xs text-cyan-200 font-mono-num">
                          Tasdiq kodi: <b>{ex.confirmCode}</b>
                        </span>
                      )}
                      {isIncoming ? (
                        <>
                          <input
                            type="text"
                            maxLength={6}
                            value={codeInputs[ex.id] || ''}
                            onChange={(e) => setCodeInputs((p) => ({ ...p, [ex.id]: e.target.value }))}
                            placeholder="6 xonali kod"
                            className="w-32 rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-white font-mono-num"
                          />
                          <button type="button" onClick={() => onConfirmExchange(ex.id, codeInputs[ex.id])} className="rounded-xl bg-emerald-500 px-3.5 py-1.5 text-xs font-bold text-slate-950">
                            ✅ Tasdiqlash
                          </button>
                          <button type="button" onClick={() => onRejectExchange(ex.id)} className="rounded-xl border border-rose-500/40 px-3 py-1.5 text-xs font-semibold text-rose-300">
                            Rad etish
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onConfirmExchange(ex.id, ex.confirmCode)}
                          className="rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-3.5 py-1.5 text-xs font-bold text-slate-950"
                        >
                          ✅ Uchrashdik · Almashuvni yakunlash
                        </button>
                      )}
                    </div>
                  )}

                  {isDone && (
                    <div className="flex items-center justify-between text-xs text-emerald-300">
                      <span>Almashilgan kitob «Mening kitoblarim» bo‘limiga qo‘shildi!</span>
                      <Award className="h-4 w-4" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="rounded-3xl border border-violet-500/30 bg-[#0f1629] p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-bold text-white">🎁 Do‘stlarni taklif qiling</h3>
            <p className="text-xs text-slate-400">Har bir taklif orqali ro‘yxatdan o‘tgan do‘stingiz uchun +20 ball oling.</p>
          </div>
          <span className="rounded-xl border border-violet-400/40 bg-violet-500/20 px-3 py-1 text-xs font-bold text-violet-200 font-mono-num">
            Kod: {currentUser.code || 'KC-USER'}
          </span>
        </div>
        <button type="button" onClick={copyRefLink} className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white/15">
          <Copy className="h-3.5 w-3.5" /> Taklif havolasini nusxalash
        </button>
      </div>
    </div>
  );
};

/* ================= RATING, REWARDS, COINS, RULES ================= */
export const RatingView: React.FC<{
  leaderboard: LeaderboardEntry[];
  currentUser: UserProfile | null;
}> = ({ leaderboard, currentUser }) => (
  <div className="mx-auto max-w-3xl px-4 py-7 space-y-5">
    <div className="text-center space-y-2">
      <h1 className="font-display text-3xl font-extrabold text-white flex items-center justify-center gap-2">
        <Trophy className="h-7 w-7 text-amber-400" /> Kitobxonlar reytingi
      </h1>
      <p className="text-sm text-slate-400">Kitob joylash, almashish va testlardan to‘plangan ballar reytingi</p>
    </div>
    <div className="space-y-2.5">
      {leaderboard.map((row, i) => {
        const isMe = currentUser && row.uid === currentUser.uid;
        return (
          <div key={row.uid} className={`flex items-center justify-between gap-3 rounded-2xl border p-4 ${isMe ? 'border-cyan-400/50 bg-cyan-500/10' : 'border-white/10 bg-[#0f1629]'}`}>
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-8 text-center font-display text-lg font-extrabold text-amber-300 tabular-nums">
                {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}`}
              </span>
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 font-bold text-white">
                {row.nick.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <div className="font-bold text-white truncate">{row.nick} {isMe && '(Siz)'}</div>
                <div className="text-xs text-slate-400 truncate">{[row.region, row.school].filter(Boolean).join(' · ') || 'Kitobxon'}</div>
              </div>
            </div>
            <div className="font-display text-base font-extrabold text-emerald-300 tabular-nums">{row.points} ball</div>
          </div>
        );
      })}
    </div>
  </div>
);

export const RewardsView: React.FC<{ currentUser: UserProfile | null }> = ({ currentUser }) => {
  const pts = currentUser?.points || 0;
  const lvl = getLevel(pts);

  return (
    <div className="mx-auto max-w-4xl px-4 py-7 space-y-6">
      <div className="text-center space-y-2">
        <h1 className="font-display text-3xl font-extrabold text-white">Sovrinlar va Rasmiy Sertifikat</h1>
        <p className="text-sm text-slate-400">Joriy darajangiz: <b className="text-cyan-300">{lvl.name}</b> ({pts} ball)</p>
      </div>

      <div className="rounded-3xl border-2 border-violet-500/50 bg-gradient-to-br from-[#0f1629] to-[#1a1338] p-8 text-center shadow-2xl space-y-3">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 text-3xl shadow-lg">🏅</div>
        <div className="text-xs uppercase tracking-[0.25em] text-slate-400">KitobCoin Rasmiy Sertifikati</div>
        <h2 className="font-display text-2xl sm:text-3xl font-black text-white">{currentUser ? currentUser.nickname : 'Kitobxon'}</h2>
        <p className="text-sm text-slate-300">
          Kitobxonlik faolligi uchun <b>«{lvl.name}»</b> maqomi va <b className="text-emerald-300">{pts} ball</b> bilan taqdirlanadi.
        </p>
        {currentUser && (
          <p className="text-xs text-slate-400">{[currentUser.region, currentUser.district, currentUser.school].filter(Boolean).join(', ')}</p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {LEVELS.map((lv) => (
          <div key={lv.min} className={`rounded-2xl border p-4 space-y-1 ${pts >= lv.min ? 'border-emerald-400/40 bg-emerald-500/10' : 'border-white/10 bg-[#0f1629] opacity-75'}`}>
            <div className="font-display font-bold text-white">{lv.name}</div>
            <div className="text-xs text-slate-400">{lv.desc}</div>
            <div className="text-xs font-bold text-amber-300">{lv.bonus > 0 ? `+${lv.bonus} bonus ball` : 'Boshlang‘ich'}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const DonateView: React.FC<{
  currentUser: UserProfile | null;
  books: BookItem[];
  onSubmitCoinRequest: (amount: number) => void;
  onBoostBook: (bookId: string) => void;
  onToast: (msg: string) => void;
}> = ({ currentUser, books, onSubmitCoinRequest, onBoostBook, onToast }) => {
  const [amount, setAmount] = useState('10000');
  const myActiveBooks = books.filter((b) => currentUser && b.ownerUid === currentUser.uid && !b.exchanged);
  const [boostBookId, setBoostBookId] = useState(myActiveBooks[0]?.id || '');
  const coinsPreview = Math.floor((Number(amount) || 0) / COIN_SOM);

  const copyCard = async () => {
    try {
      await navigator.clipboard.writeText(CARD_NUMBER.replace(/\s/g, ''));
      onToast('Karta raqami nusxalandi!');
    } catch {
      onToast(CARD_NUMBER);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-7 space-y-6">
      <div className="rounded-3xl bg-gradient-to-br from-[#2d1b69] via-[#0f3a5c] to-[#0c2744] p-7 text-center border border-white/15 shadow-xl">
        <div className="text-xs uppercase tracking-widest text-cyan-200">Coin hamyoningiz</div>
        <div className="mt-2 font-display text-5xl font-black text-white tabular-nums">{currentUser?.coins || 0} 🪙</div>
        <div className="mt-1 text-xs text-slate-300">1 Coin = {COIN_SOM} so‘m</div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-[#0f1629] p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
          <Coins className="h-5 w-5 text-amber-400" /> Coin olish so‘rovi
        </h2>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-slate-950/70 p-3.5 text-sm">
          <span className="font-mono-num font-bold text-cyan-300">{CARD_NUMBER}</span>
          <button type="button" onClick={copyCard} className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white">
            <Copy className="h-3.5 w-3.5" /> Nusxalash
          </button>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); onSubmitCoinRequest(Number(amount) || 0); }} className="space-y-3">
          <label className="block space-y-1 text-xs font-semibold text-slate-300">
            <span>To‘lov summasi (so‘m, 500 ga karrali)</span>
            <input type="number" min={500} step={500} value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500 tabular-nums" />
          </label>
          <div className="text-xs text-emerald-300 font-bold">Olinadigan Coin: {coinsPreview} 🪙</div>
          <button type="submit" className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 py-3 font-bold text-white">
            Coin so‘rovini yuborish
          </button>
        </form>
      </div>

      {myActiveBooks.length > 0 && (
        <div className="rounded-3xl border border-violet-500/30 bg-[#0f1629] p-6 space-y-3">
          <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-violet-400" /> Kitobni Premium qilish (5 Coin · 7 kun)
          </h3>
          <div className="flex flex-col sm:flex-row gap-2">
            <select value={boostBookId || myActiveBooks[0].id} onChange={(e) => setBoostBookId(e.target.value)} className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white">
              {myActiveBooks.map((b) => <option key={b.id} value={b.id}>{b.title}</option>)}
            </select>
            <button type="button" onClick={() => onBoostBook(boostBookId || myActiveBooks[0].id)} className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-bold text-white">
              Premium qilish (−5 🪙)
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export const RulesView: React.FC = () => (
  <div className="mx-auto max-w-3xl px-4 py-7 space-y-4">
    <h1 className="font-display text-3xl font-extrabold text-white text-center">Platforma qoidalari</h1>
    <div className="space-y-3">
      {[
        ['1. Haqiqiy manzil va maktab', 'Ro‘yxatdan o‘tayotganda viloyat, tuman, shahar, mahalla, ko‘cha va maktabingizni to‘g‘ri kiriting — bu «Menga eng yaqin nuqta» orqali eng yaqin kitobxon bilan uchrashish uchun zarur.'],
        ['2. Kitobni o‘qib tugatish va test qoidasi', 'Har bir almashilgan yoki o‘zingizdagi kitobni o‘qib tugatgach, Kabinet → «Mening kitoblarim» bo‘limida kitob ustiga bosing va «Kitobni o‘qib tugatdim» tugmasini tanlang. Kitobning har 20 beti uchun 1 ta test savoli avtomatik tuziladi va har bir to‘g‘ri javobga +2 ball beriladi.'],
        ['3. Xavfsiz uchrashuv', 'Kitob almashish uchrashuvlari faqat kunduzi va gavjum jamoat joylarida (maktab, kutubxona, bog‘ yoki savdo markazi) amalga oshirilishi kerak.'],
      ].map(([title, text]) => (
        <div key={title} className="rounded-2xl border border-white/10 bg-[#0f1629] p-5 space-y-1.5">
          <h3 className="font-display font-bold text-violet-300 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-400" /> {title}
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">{text}</p>
        </div>
      ))}
    </div>
  </div>
);

/* ================= CHAT, NOTIFS, ACHIEVEMENTS, SETTINGS ================= */
export const ChatView: React.FC<{
  currentUser: UserProfile | null;
  messages: ChatMessage[];
  activePeer: { uid: string; nick: string } | null;
  onSelectPeer: (peer: { uid: string; nick: string }) => void;
  onSendMessage: (toUid: string, toNick: string, text: string) => void;
}> = ({ currentUser, messages, activePeer, onSelectPeer, onSendMessage }) => {
  const [text, setText] = useState('');
  if (!currentUser) return null;

  const peersMap: Record<string, { uid: string; nick: string }> = {};
  if (activePeer) peersMap[activePeer.uid] = activePeer;
  for (const m of messages) {
    if (m.fromUid === currentUser.uid) peersMap[m.toUid] = { uid: m.toUid, nick: m.toNick };
    else if (m.toUid === currentUser.uid) peersMap[m.fromUid] = { uid: m.fromUid, nick: m.fromNick };
  }
  const peers = Object.values(peersMap);
  const currentPeer = activePeer || peers[0] || null;
  const thread = currentPeer
    ? messages.filter((m) => (m.fromUid === currentUser.uid && m.toUid === currentPeer.uid) || (m.fromUid === currentPeer.uid && m.toUid === currentUser.uid))
    : [];

  return (
    <div className="mx-auto max-w-5xl px-4 py-7">
      <h1 className="font-display text-2xl font-extrabold text-white mb-4 flex items-center gap-2">
        <MessageCircle className="h-6 w-6 text-cyan-400" /> Kitobxonlar chati
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 rounded-3xl border border-white/10 bg-[#0f1629] p-4 min-h-[420px]">
        <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-white/10 pr-0 md:pr-3 space-y-2">
          {peers.length === 0 ? (
            <p className="text-xs text-slate-400 p-2">Hali suhbatlar yo‘q. Katalogdan biror kitob egasiga «Yozish» tugmasini bosing.</p>
          ) : (
            peers.map((p) => (
              <button
                key={p.uid}
                type="button"
                onClick={() => onSelectPeer(p)}
                className={`w-full rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${
                  currentPeer?.uid === p.uid ? 'bg-violet-600/25 border border-violet-400/40 text-white' : 'bg-slate-950/60 text-slate-300 hover:bg-white/5'
                }`}
              >
                💬 {p.nick}
              </button>
            ))
          )}
        </div>

        <div className="md:col-span-8 flex flex-col justify-between gap-3">
          {currentPeer ? (
            <>
              <div className="border-b border-white/10 pb-2 text-sm font-bold text-cyan-300">Suhbatdosh: {currentPeer.nick}</div>
              <div className="flex-1 space-y-2 overflow-y-auto max-h-72 py-2">
                {thread.length === 0 ? (
                  <p className="text-xs text-slate-400">Salom yozing va uchrashuv vaqtini kelishing.</p>
                ) : (
                  thread.map((m) => (
                    <div
                      key={m.id}
                      className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm ${
                        m.fromUid === currentUser.uid ? 'ml-auto bg-violet-600/35 border border-violet-400/40 text-white' : 'bg-slate-950 border border-white/10 text-slate-200'
                      }`}
                    >
                      <div>{m.text}</div>
                      <div className="text-[10px] text-slate-400 mt-1">{new Date(m.at).toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })}</div>
                    </div>
                  ))
                )}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!text.trim()) return;
                  onSendMessage(currentPeer.uid, currentPeer.nick, text.trim());
                  setText('');
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Xabar yozing..."
                  className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
                />
                <button type="submit" className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2.5 text-sm font-bold text-white">
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="grid place-items-center h-full text-sm text-slate-400">Suhbatni tanlang</div>
          )}
        </div>
      </div>
    </div>
  );
};

export const NotifsView: React.FC<{ notifs: NotificationItem[]; onMarkAllRead: () => void }> = ({ notifs, onMarkAllRead }) => (
  <div className="mx-auto max-w-3xl px-4 py-7 space-y-4">
    <div className="flex items-center justify-between">
      <h1 className="font-display text-2xl font-extrabold text-white flex items-center gap-2">
        <Bell className="h-6 w-6 text-violet-400" /> Bildirishnomalar
      </h1>
      {notifs.length > 0 && (
        <button type="button" onClick={onMarkAllRead} className="rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:text-white">
          Hammasini o‘qilgan deb belgilash
        </button>
      )}
    </div>
    <div className="space-y-2.5">
      {notifs.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#0f1629] p-8 text-center text-sm text-slate-400">Hozircha yangi bildirishnomalar yo‘q.</div>
      ) : (
        notifs.map((n) => (
          <div key={n.id} className={`rounded-2xl border p-4 text-sm ${n.read ? 'border-white/10 bg-[#0f1629] text-slate-300' : 'border-cyan-400/40 bg-cyan-500/10 text-white font-medium'}`}>
            <div>{n.text}</div>
            <div className="text-[11px] text-slate-400 mt-1">{new Date(n.at).toLocaleString('uz-UZ')}</div>
          </div>
        ))
      )}
    </div>
  </div>
);

export const AchievementsView: React.FC<{
  currentUser: UserProfile | null;
  quizCompletions: QuizCompletion[];
}> = ({ currentUser, quizCompletions }) => {
  const doneCount = currentUser ? quizCompletions.filter((q) => q.uid === currentUser.uid).length : 0;
  const pts = currentUser?.points || 0;
  const badges = [
    { title: '📘 Ilk qadam', desc: 'Ro‘yxatdan o‘tish va manzilni kiritish', unlocked: Boolean(currentUser) },
    { title: '🎓 Birinchi kitob testi', desc: 'Kitobni o‘qib tugatib test yechish', unlocked: doneCount >= 1 },
    { title: '📚 Faol kitobxon', desc: '50+ ball to‘plash', unlocked: pts >= 50 },
    { title: '🏆 Bilimdon', desc: '3 ta kitobni o‘qib tugatib testdan o‘tish', unlocked: doneCount >= 3 },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-7 space-y-5">
      <h1 className="font-display text-3xl font-extrabold text-white text-center flex items-center justify-center gap-2">
        <Award className="h-7 w-7 text-amber-400" /> Yutuqlar
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {badges.map((b) => (
          <div key={b.title} className={`rounded-2xl border p-5 space-y-1 ${b.unlocked ? 'border-emerald-400/40 bg-emerald-500/10' : 'border-white/10 bg-[#0f1629] opacity-65'}`}>
            <div className="font-display text-lg font-bold text-white">{b.title} {b.unlocked && '✅'}</div>
            <p className="text-xs text-slate-300">{b.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export const SettingsView: React.FC<{
  currentUser: UserProfile | null;
  onSaveProfile: (patch: Partial<UserProfile>) => Promise<void>;
}> = ({ currentUser, onSaveProfile }) => {
  const [nickname, setNickname] = useState(currentUser?.nickname || '');
  const [telegram, setTelegram] = useState(currentUser?.telegram || '');
  const [region, setRegion] = useState(currentUser?.region || UZ_REGIONS[0].name);
  const [district, setDistrict] = useState(currentUser?.district || '');
  const [city, setCity] = useState(currentUser?.city || '');
  const [mahalla, setMahalla] = useState(currentUser?.mahalla || '');
  const [street, setStreet] = useState(currentUser?.street || '');
  const [school, setSchool] = useState(currentUser?.school || '');
  const [coords, setCoords] = useState<{ lat?: number; lng?: number }>({ lat: currentUser?.lat, lng: currentUser?.lng });
  const [saving, setSaving] = useState(false);
  const [locLoading, setLocLoading] = useState(false);
  const [msg, setMsg] = useState('');

  if (!currentUser) return null;

  const detectGps = () => {
    if (!navigator.geolocation) return;
    setLocLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords;
        setCoords({ lat, lng });
        try {
          const rev = await reverseGeocodeCoords(lat, lng);
          if (rev.district) setDistrict(rev.district);
          if (rev.city) setCity(rev.city);
          if (rev.mahalla) setMahalla(rev.mahalla);
          if (rev.street) setStreet(rev.street);
        } catch {
          // keep GPS coords
        } finally {
          setLocLoading(false);
        }
      },
      () => setLocLoading(false)
    );
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMsg('');
    let lat = coords.lat;
    let lng = coords.lng;
    try {
      const geo = await geocodeAddress({ region, district, city, mahalla, street, school });
      lat = geo.lat;
      lng = geo.lng;
      setCoords({ lat, lng });
    } catch {
      // keep existing coords
    }
    await onSaveProfile({
      nickname: nickname.trim() || currentUser.nickname,
      telegram: telegram.trim(),
      region,
      district: district.trim(),
      city: city.trim(),
      mahalla: mahalla.trim(),
      street: street.trim(),
      school: school.trim(),
      lat,
      lng,
    });
    setSaving(false);
    setMsg('✅ Profil va manzil ma’lumotlari saqlandi!');
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-7 space-y-5">
      <h1 className="font-display text-3xl font-extrabold text-white text-center">Sozlamalar</h1>
      <form onSubmit={handleSave} className="rounded-3xl border border-white/10 bg-[#0f1629] p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="block space-y-1 text-xs font-semibold text-slate-300">
            <span>Nickname</span>
            <input type="text" value={nickname} onChange={(e) => setNickname(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white" />
          </label>
          <label className="block space-y-1 text-xs font-semibold text-slate-300">
            <span>Telegram</span>
            <input type="text" value={telegram} onChange={(e) => setTelegram(e.target.value)} placeholder="@username" className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white" />
          </label>
          <label className="block space-y-1 text-xs font-semibold text-slate-300">
            <span>Viloyat</span>
            <select value={region} onChange={(e) => setRegion(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white">
              {UZ_REGIONS.map((r) => <option key={r.name} value={r.name}>{r.name}</option>)}
            </select>
          </label>
          {[
            ['Tuman', district, setDistrict],
            ['Shahar', city, setCity],
            ['Mahalla', mahalla, setMahalla],
            ['Ko‘cha', street, setStreet],
            ['Maktab', school, setSchool],
          ].map(([lbl, val, setter]) => (
            <label key={lbl as string} className="block space-y-1 text-xs font-semibold text-slate-300">
              <span>{lbl as string}</span>
              <input
                type="text"
                value={val as string}
                onChange={(e) => (setter as React.Dispatch<React.SetStateAction<string>>)(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white"
              />
            </label>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <button type="button" onClick={detectGps} disabled={locLoading} className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-3 py-2 text-xs font-semibold text-cyan-200">
            {locLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Navigation className="h-3.5 w-3.5" />} GPS bilan yangilash
          </button>
          {typeof coords.lat === 'number' && typeof coords.lng === 'number' && (
            <span className="text-xs text-emerald-300 font-mono-num inline-flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5" /> {coords.lat.toFixed(4)}, {coords.lng.toFixed(4)}
            </span>
          )}
        </div>

        {msg && <div className="text-sm font-semibold text-emerald-300">{msg}</div>}

        <button type="submit" disabled={saving} className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 py-3 font-bold text-white">
          {saving ? 'Saqlanmoqda...' : 'Saqlash'}
        </button>
      </form>
    </div>
  );
};