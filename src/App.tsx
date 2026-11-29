import React, { useEffect, useState } from 'react';
import {
  Home,
  BookOpen,
  PlusCircle,
  Trophy,
  Award,
  Coins,
  ShieldCheck,
  User,
  MessageCircle,
  Bell,
  Settings,
  LogOut,
  LogIn,
  Menu,
  X,
  AlertTriangle,
} from 'lucide-react';
import {
  type BookItem,
  type ChatMessage,
  type CoinRequestItem,
  type CommentItem,
  type ExchangeItem,
  type LeaderboardEntry,
  type NotificationItem,
  type PageId,
  type QuizCompletion,
  type UserProfile,
  type WishlistItem,
  INITIAL_LEADERBOARD,
  STORAGE_KEYS,
  genCode,
  getLevel,
  logoutUserAccount,
  readLS,
  removeCloudBook,
  saveLocalBooks,
  saveQuizCompletionCloud,
  saveUserProfilePatch,
  sendCloudChatMessage,
  sendCloudComment,
  sendCloudWishlist,
  submitCloudCoinRequest,
  subscribeAuthAndCloud,
  upsertCloudBook,
  upsertCloudExchange,
  writeLS,
} from './store';
import { AuthModal, BookDetailModal, BookQuizModal, ExchangeModal } from './Modals';
import {
  AchievementsView,
  AddBookView,
  BooksView,
  CabinetView,
  ChatView,
  DonateView,
  HomeView,
  NotifsView,
  RatingView,
  RewardsView,
  RulesView,
  SettingsView,
} from './Pages';

export default function App() {
  const [page, setPage] = useState<PageId>('home');
  const [booksInitialTab, setBooksInitialTab] = useState<'catalog' | 'nearby' | 'wishlist'>('catalog');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [books, setBooks] = useState<BookItem[]>([]);
  const [exchanges, setExchanges] = useState<ExchangeItem[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(INITIAL_LEADERBOARD);
  const [quizCompletions, setQuizCompletions] = useState<QuizCompletion[]>(() =>
    readLS<QuizCompletion[]>(STORAGE_KEYS.QUIZ_DONE, [])
  );
  const [comments, setComments] = useState<CommentItem[]>(() =>
    readLS<CommentItem[]>(STORAGE_KEYS.COMMENTS, [])
  );
  const [wishlists, setWishlists] = useState<WishlistItem[]>(() =>
    readLS<WishlistItem[]>(STORAGE_KEYS.WISHLIST, [])
  );
  const [chats, setChats] = useState<ChatMessage[]>(() =>
    readLS<ChatMessage[]>(STORAGE_KEYS.CHATS, [])
  );
  const [notifs, setNotifs] = useState<NotificationItem[]>(() =>
    readLS<NotificationItem[]>(STORAGE_KEYS.NOTIFS, [])
  );
  const [favorites, setFavorites] = useState<string[]>(() =>
    readLS<string[]>(STORAGE_KEYS.FAVORITES, [])
  );
  const [ratingsMap, setRatingsMap] = useState<Record<string, Record<string, number>>>(() =>
    readLS<Record<string, Record<string, number>>>(STORAGE_KEYS.RATINGS, {})
  );

  // Modals & transient state
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authInitialTab, setAuthInitialTab] = useState<'login' | 'register'>('login');
  const [detailBookId, setDetailBookId] = useState<string | null>(null);
  const [exchangeBookId, setExchangeBookId] = useState<string | null>(null);
  const [quizBook, setQuizBook] = useState<BookItem | null>(null);
  const [activeChatPeer, setActiveChatPeer] = useState<{ uid: string; nick: string } | null>(null);
  const [toastMsg, setToastMsg] = useState('');

  const showToast = (msg: string) => {
    setToastMsg(msg);
  };

  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToastMsg(''), 3500);
    return () => clearTimeout(t);
  }, [toastMsg]);

  useEffect(() => {
    const onQuota = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  useEffect(() => {
    const unsub = subscribeAuthAndCloud({
      onUserChange: (u) => setCurrentUser(u),
      onBooksChange: (b) => setBooks(b),
      onExchangesChange: (ex) => setExchanges(ex),
      onLeaderboardChange: (board) => setLeaderboard(board),
    });
    return unsub;
  }, []);

  const pushNotif = (text: string, type: NotificationItem['type'] = 'system') => {
    const item: NotificationItem = {
      id: 'n_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      text,
      type,
      read: false,
      at: Date.now(),
    };
    setNotifs((prev) => {
      const next = [item, ...prev].slice(0, 40);
      writeLS(STORAGE_KEYS.NOTIFS, next);
      return next;
    });
  };

  const awardPointsAndCoins = async (
    deltaPoints: number,
    deltaCoins: number,
    reason?: string
  ) => {
    if (!currentUser) return;
    const prevLevel = getLevel(currentUser.points);
    const nextPoints = Math.max(0, currentUser.points + deltaPoints);
    const nextCoins = Math.max(0, currentUser.coins + deltaCoins);
    const nextLevel = getLevel(nextPoints);
    const levelBonus = nextLevel.min > prevLevel.min ? nextLevel.bonus : 0;
    const finalPoints = nextPoints + levelBonus;

    const updatedUser: UserProfile = {
      ...currentUser,
      points: finalPoints,
      coins: nextCoins,
    };
    setCurrentUser(updatedUser);
    await saveUserProfilePatch(currentUser.uid, {
      points: finalPoints,
      coins: nextCoins,
    });

    setLeaderboard((prev) => {
      const others = prev.filter((x) => x.uid !== currentUser.uid);
      const next = [
        ...others,
        {
          uid: currentUser.uid,
          nick: currentUser.nickname,
          points: finalPoints,
          region: currentUser.region,
          school: currentUser.school,
        },
      ].sort((a, b) => b.points - a.points);
      writeLS(STORAGE_KEYS.LEADERBOARD, next);
      return next;
    });

    if (reason) {
      pushNotif(reason, 'quiz');
    }
    if (levelBonus > 0) {
      pushNotif(`🏅 Yangi daraja: ${nextLevel.name} (+${levelBonus} bonus ball!)`, 'cert');
    }
  };

  const navigate = (target: PageId, subTab?: 'nearby') => {
    if (
      (target === 'cabinet' ||
        target === 'chat' ||
        target === 'notifs' ||
        target === 'settings' ||
        target === 'add') &&
      !currentUser
    ) {
      setAuthInitialTab('login');
      setAuthModalOpen(true);
      showToast('Ushbu bo‘limdan foydalanish uchun tizimga kiring.');
      return;
    }
    if (target === 'books') {
      setBooksInitialTab(subTab === 'nearby' ? 'nearby' : 'catalog');
    }
    setPage(target);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleFavorite = (bookId: string) => {
    setFavorites((prev) => {
      const next = prev.includes(bookId)
        ? prev.filter((id) => id !== bookId)
        : [...prev, bookId];
      writeLS(STORAGE_KEYS.FAVORITES, next);
      return next;
    });
  };

  const getRatingStats = (bookId: string) => {
    const map = ratingsMap[bookId] || {};
    const vals = Object.values(map).filter((v) => v >= 1 && v <= 5);
    if (!vals.length) return { avg: 0, count: 0 };
    const sum = vals.reduce((a, b) => a + b, 0);
    return { avg: Math.round((sum / vals.length) * 10) / 10, count: vals.length };
  };

  const handleRateBook = (bookId: string, stars: number) => {
    if (!currentUser) {
      setAuthModalOpen(true);
      return;
    }
    const hadPrev = Boolean(ratingsMap[bookId]?.[currentUser.uid]);
    setRatingsMap((prev) => {
      const next = {
        ...prev,
        [bookId]: {
          ...(prev[bookId] || {}),
          [currentUser.uid]: stars,
        },
      };
      writeLS(STORAGE_KEYS.RATINGS, next);
      return next;
    });
    if (!hadPrev) {
      void awardPointsAndCoins(2, 0, '⭐ Kitobga baho berildi (+2 ball)');
    }
    showToast(`⭐ ${stars} yulduz baho qo‘yildi!`);
  };

  const handleAddComment = async (bookId: string, text: string) => {
    if (!currentUser) {
      setAuthModalOpen(true);
      return;
    }
    const c: CommentItem = {
      id: 'cm_' + Date.now().toString(36),
      bookId,
      uid: currentUser.uid,
      nick: currentUser.nickname,
      text,
      at: Date.now(),
    };
    setComments((prev) => {
      const next = [c, ...prev];
      writeLS(STORAGE_KEYS.COMMENTS, next);
      return next;
    });
    await sendCloudComment(c);
    showToast('💬 Fikringiz qo‘shildi!');
  };

  const handleAddBook = async (newBook: BookItem, usePremium: boolean) => {
    const nextBooks = [newBook, ...books];
    setBooks(nextBooks);
    saveLocalBooks(nextBooks);
    await upsertCloudBook(newBook);
    await awardPointsAndCoins(
      15,
      usePremium ? -5 : 0,
      `📚 «${newBook.title}» katalogga qo‘shildi (+15 ball)`
    );
    showToast('✅ Kitobingiz katalogga va yaqin nuqtalar xaritasiga joylandi! (+15 ball)');
    setPage('cabinet');
  };

  const handleOpenExchange = (bookId: string) => {
    if (!currentUser) {
      setAuthInitialTab('register');
      setAuthModalOpen(true);
      showToast('Almashish uchun avval tizimga kiring yoki ro‘yxatdan o‘ting.');
      return;
    }
    const target = books.find((b) => b.id === bookId);
    if (!target) return;
    if (target.ownerUid === currentUser.uid) {
      showToast('Bu sizning o‘z kitobingiz.');
      return;
    }
    setExchangeBookId(bookId);
  };

  const handleSubmitExchange = async (payload: {
    targetBook: BookItem;
    mode: 'book' | 'coin';
    offeredBook?: BookItem;
    coinAmount?: number;
  }) => {
    if (!currentUser) return;
    const coinAmt = payload.mode === 'coin' ? payload.coinAmount || 20 : 0;
    const fee = Math.floor(coinAmt / 20);
    const sellerCoins = coinAmt - fee;
    const code = genCode();

    const ex: ExchangeItem = {
      id: 'ex_' + Date.now().toString(36),
      exType: payload.mode,
      coinAmount: coinAmt,
      feeCoins: fee,
      sellerCoins,
      fromUid: currentUser.uid,
      fromNick: currentUser.nickname,
      toUid: payload.targetBook.ownerUid,
      toNick: payload.targetBook.ownerNick,
      giveBook:
        payload.mode === 'coin'
          ? `🪙 ${coinAmt} Coin`
          : payload.offeredBook?.title || 'Kitob',
      giveId: payload.mode === 'book' ? payload.offeredBook?.id || '' : '',
      takeBook: payload.targetBook.title,
      takeId: payload.targetBook.id,
      telegram: payload.targetBook.telegram || '',
      confirmCode: code,
      at: Date.now(),
      status: 'pending',
      done: false,
    };

    const nextEx = [ex, ...exchanges];
    setExchanges(nextEx);
    writeLS(STORAGE_KEYS.EXCHANGES, nextEx);
    await upsertCloudExchange(ex);

    if (payload.mode === 'coin' && coinAmt > 0) {
      await awardPointsAndCoins(0, -coinAmt);
    }

    pushNotif(
      `🔄 «${payload.targetBook.title}» uchun almashuv taklifi yuborildi (Kod: ${code}).`,
      'exchange'
    );
    showToast(`✅ Almashuv taklifi yuborildi! Kabinetdan tasdiqlashingiz mumkin.`);
    setPage('cabinet');
  };

  const handleConfirmExchange = async (exId: string, enteredCode?: string) => {
    const ex = exchanges.find((x) => x.id === exId);
    if (!ex || ex.done || ex.status === 'done') return;

    if (
      ex.toUid === currentUser?.uid &&
      ex.confirmCode &&
      enteredCode &&
      enteredCode.trim() !== ex.confirmCode
    ) {
      showToast('❌ Tasdiqlash kodi noto‘g‘ri.');
      return;
    }

    const updatedEx: ExchangeItem = {
      ...ex,
      status: 'done',
      done: true,
      completedAt: Date.now(),
    };
    const nextEx = exchanges.map((x) => (x.id === exId ? updatedEx : x));
    setExchanges(nextEx);
    writeLS(STORAGE_KEYS.EXCHANGES, nextEx);
    await upsertCloudExchange(updatedEx);

    const nextBooks = books.map((b) => {
      if (b.id === ex.takeId || (ex.giveId && b.id === ex.giveId)) {
        return { ...b, exchanged: true };
      }
      return b;
    });
    setBooks(nextBooks);
    saveLocalBooks(nextBooks);

    await awardPointsAndCoins(
      15,
      0,
      `✅ Almashuv yakunlandi! «${ex.takeBook}» endi «Mening kitoblarim» bo‘limida (+15 ball).`
    );
    showToast(
      `🎉 Almashuv yakunlandi (+15 ball)! Endi «Mening kitoblarim»da kitobga bosib o‘qib tugatishingiz mumkin.`
    );
  };

  const handleRejectExchange = async (exId: string) => {
    const ex = exchanges.find((x) => x.id === exId);
    if (!ex) return;
    const updated: ExchangeItem = { ...ex, status: 'rejected', done: false };
    const next = exchanges.map((x) => (x.id === exId ? updated : x));
    setExchanges(next);
    writeLS(STORAGE_KEYS.EXCHANGES, next);
    await upsertCloudExchange(updated);
    showToast('Taklif rad etildi.');
  };

  const handleUpdateBookPageCount = (bookId: string, pageCount: number) => {
    const nextBooks = books.map((b) =>
      b.id === bookId ? { ...b, pageCount } : b
    );
    setBooks(nextBooks);
    saveLocalBooks(nextBooks);
  };

  const handleCompleteBookQuiz = async (result: {
    book: BookItem;
    pageCount: number;
    questionCount: number;
    correctCount: number;
    pointsAwarded: number;
  }) => {
    if (!currentUser) return;
    const alreadyDone = quizCompletions.some(
      (q) => q.uid === currentUser.uid && q.bookId === result.book.id
    );
    if (alreadyDone) return;

    const comp: QuizCompletion = {
      id: `qc_${currentUser.uid}_${result.book.id}`,
      uid: currentUser.uid,
      bookId: result.book.id,
      bookTitle: result.book.title,
      pageCount: result.pageCount,
      questionCount: result.questionCount,
      correctCount: result.correctCount,
      pointsAwarded: result.pointsAwarded,
      completedAt: Date.now(),
    };

    const nextComps = [comp, ...quizCompletions];
    setQuizCompletions(nextComps);
    writeLS(STORAGE_KEYS.QUIZ_DONE, nextComps);
    await saveQuizCompletionCloud(comp);

    await awardPointsAndCoins(
      result.pointsAwarded,
      0,
      `🎓 «${result.book.title}» o‘qib tugatildi: ${result.correctCount}/${result.questionCount} to‘g‘ri javob (+${result.pointsAwarded} ball)`
    );
    showToast(`🏆 +${result.pointsAwarded} ball qo‘shildi!`);
  };

  const handleDeleteBook = async (bookId: string) => {
    const next = books.filter((b) => b.id !== bookId);
    setBooks(next);
    saveLocalBooks(next);
    await removeCloudBook(bookId);
    showToast('Kitob o‘chirildi.');
  };

  const handleAddWishlist = async (item: {
    title: string;
    author: string;
    category: string;
  }) => {
    if (!currentUser) {
      setAuthModalOpen(true);
      return;
    }
    const w: WishlistItem = {
      id: 'w_' + Date.now().toString(36),
      uid: currentUser.uid,
      nick: currentUser.nickname,
      title: item.title,
      author: item.author,
      category: item.category,
      region: currentUser.region,
      at: Date.now(),
    };
    const next = [w, ...wishlists];
    setWishlists(next);
    writeLS(STORAGE_KEYS.WISHLIST, next);
    await sendCloudWishlist(w);
    showToast('🔎 Qidiruv e’loni qo‘shildi!');
  };

  const handleStartChat = (uid: string, nick: string) => {
    if (!currentUser) {
      setAuthModalOpen(true);
      return;
    }
    setActiveChatPeer({ uid, nick: nick || 'Kitobxon' });
    setPage('chat');
  };

  const handleSendChat = async (toUid: string, toNick: string, text: string) => {
    if (!currentUser) return;
    const pair = [currentUser.uid, toUid].sort().join('_');
    const msg: ChatMessage = {
      id: 'm_' + Date.now().toString(36),
      chatId: pair,
      fromUid: currentUser.uid,
      fromNick: currentUser.nickname,
      toUid,
      toNick,
      text,
      at: Date.now(),
    };
    const next = [...chats, msg];
    setChats(next);
    writeLS(STORAGE_KEYS.CHATS, next);
    await sendCloudChatMessage(msg);
  };

  const handleSubmitCoinRequest = async (amount: number) => {
    if (!currentUser) {
      setAuthModalOpen(true);
      return;
    }
    if (!Number.isInteger(amount) || amount < 500 || amount % 500 !== 0) {
      showToast('Summa 500 so‘mga karrali bo‘lsin.');
      return;
    }
    const coins = Math.floor(amount / 500);
    const reqItem: CoinRequestItem = {
      id: 'cr_' + Date.now().toString(36),
      uid: currentUser.uid,
      nick: currentUser.nickname,
      email: currentUser.email,
      amount,
      coins,
      status: 'pending',
      at: Date.now(),
    };
    await submitCloudCoinRequest(reqItem);
    pushNotif(`🪙 ${amount} so‘m (${coins} Coin) uchun so‘rov yuborildi.`, 'coin');
    showToast(`✅ ${coins} Coin uchun so‘rov yuborildi!`);
  };

  const handleBoostBook = async (bookId: string) => {
    if (!currentUser) return;
    if (currentUser.coins < 5) {
      showToast('Kamida 5 Coin kerak.');
      return;
    }
    const nextBooks = books.map((b) =>
      b.id === bookId ? { ...b, premiumUntil: Date.now() + 7 * 86400000 } : b
    );
    setBooks(nextBooks);
    saveLocalBooks(nextBooks);
    const boosted = nextBooks.find((b) => b.id === bookId);
    if (boosted) await upsertCloudBook(boosted);
    await awardPointsAndCoins(0, -5, '⭐ Kitob 7 kunga Premium qilindi (−5 Coin)');
    showToast('⭐ Kitobingiz Premiumga chiqarildi!');
  };

  const unreadNotifs = notifs.filter((n) => !n.read).length;
  const detailBook = books.find((b) => b.id === detailBookId) || null;
  const exchangeBook = books.find((b) => b.id === exchangeBookId) || null;
  const quizCompletionForModal = quizBook
    ? quizCompletions.find(
        (q) => q.uid === currentUser?.uid && q.bookId === quizBook.id
      )
    : undefined;

  const navItems: Array<{ id: PageId; label: string; icon: React.ReactNode; badge?: number }> = [
    { id: 'home', label: 'Bosh sahifa', icon: <Home className="h-4 w-4" /> },
    { id: 'books', label: 'Kitoblar', icon: <BookOpen className="h-4 w-4" /> },
    { id: 'add', label: 'Kitob joylash', icon: <PlusCircle className="h-4 w-4" /> },
    { id: 'rating', label: 'Reyting', icon: <Trophy className="h-4 w-4" /> },
    { id: 'rewards', label: 'Sovrinlar', icon: <Award className="h-4 w-4" /> },
    { id: 'donate', label: 'Coinlar', icon: <Coins className="h-4 w-4" /> },
    { id: 'rules', label: 'Qoidalar', icon: <ShieldCheck className="h-4 w-4" /> },
    { id: 'cabinet', label: 'Kabinet', icon: <User className="h-4 w-4" /> },
    { id: 'chat', label: 'Chat', icon: <MessageCircle className="h-4 w-4" /> },
    { id: 'notifs', label: 'Xabarlar', icon: <Bell className="h-4 w-4" />, badge: unreadNotifs },
    { id: 'achievements', label: 'Yutuqlar', icon: <Award className="h-4 w-4" /> },
    { id: 'settings', label: 'Sozlamalar', icon: <Settings className="h-4 w-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#070b16] text-[#f4f6ff] flex flex-col">
      {gmpQuotaExceeded && (
        <div className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-2 bg-amber-400 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-950 shadow-lg">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>
              You've reached the Maps Platform daily quota. Wait until tomorrow for more usage or consult the{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-bold"
              >
                maps developer site
              </a>{' '}
              for next steps.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setGmpQuotaExceeded(false)}
            className="rounded-lg bg-slate-950/10 px-2 py-0.5 text-xs font-bold hover:bg-slate-950/20"
          >
            Yopish
          </button>
        </div>
      )}

      <div className="flex flex-1 min-w-0">
        <aside
          className={`fixed inset-y-0 left-0 z-40 w-60 shrink-0 border-r border-white/10 bg-[#0b1122]/95 backdrop-blur-xl p-4 flex flex-col transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
            mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between pb-5 px-2">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="flex items-center gap-2 font-display text-xl font-extrabold"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-violet-400 to-cyan-400 shadow-lg shadow-violet-500/50" />
              Kitob
              <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                Coin
              </span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden text-slate-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const active = page === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    active
                      ? 'bg-gradient-to-r from-violet-600/25 to-cyan-500/15 text-white border-l-2 border-violet-400'
                      : 'text-slate-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {item.icon}
                    {item.label}
                  </span>
                  {item.badge ? (
                    <span className="rounded-full bg-rose-500 px-1.5 py-0.5 text-[10px] font-bold text-white tabular-nums">
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>

          <div className="mt-4 space-y-2.5 pt-3 border-t border-white/10">
            <div className="rounded-2xl border border-violet-500/30 bg-gradient-to-r from-violet-600/15 to-cyan-500/15 p-3 text-center text-xs font-bold tabular-nums">
              <span className="text-amber-300">🪙 {currentUser?.coins || 0} Coin</span>
              <span className="mx-1.5 text-slate-500">·</span>
              <span className="text-emerald-300">🏆 {currentUser?.points || 0} ball</span>
            </div>
            {currentUser ? (
              <button
                type="button"
                onClick={async () => {
                  await logoutUserAccount();
                  setCurrentUser(null);
                  setPage('home');
                  showToast('Tizimdan chiqdingiz.');
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-2.5 text-xs font-semibold text-slate-300 hover:bg-white/10"
              >
                <LogOut className="h-3.5 w-3.5" /> Chiqish ({currentUser.nickname})
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setAuthInitialTab('login');
                  setAuthModalOpen(true);
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 py-2.5 text-xs font-bold text-white"
              >
                <LogIn className="h-3.5 w-3.5" /> Kirish / Ro‘yxatdan o‘tish
              </button>
            )}
          </div>
        </aside>

        {mobileMenuOpen && (
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-30 bg-slate-950/70 backdrop-blur-sm lg:hidden"
          />
        )}

        <div className="flex-1 min-w-0 flex flex-col pb-20 lg:pb-6">
          <header className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#070b16]/90 px-4 py-3 backdrop-blur-lg lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-xl border border-white/10 bg-white/5 p-2 text-white"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="font-display text-lg font-extrabold">
              Kitob<span className="text-cyan-400">Coin</span>
            </div>
            <div className="text-xs font-bold text-amber-300 tabular-nums">
              {currentUser ? `${currentUser.points} ball` : (
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(true)}
                  className="rounded-lg bg-violet-600 px-2.5 py-1 text-white"
                >
                  Kirish
                </button>
              )}
            </div>
          </header>

          <main className="flex-1">
            {page === 'home' && (
              <HomeView
                books={books}
                currentUser={currentUser}
                leaderboard={leaderboard}
                onNavigate={(p, sub) => navigate(p, sub)}
              />
            )}
            {page === 'books' && (
              <BooksView
                books={books}
                wishlists={wishlists}
                currentUser={currentUser}
                favorites={favorites}
                initialTab={booksInitialTab}
                getRatingStats={getRatingStats}
                onToggleFavorite={handleToggleFavorite}
                onOpenExchange={handleOpenExchange}
                onOpenBook={(id) => setDetailBookId(id)}
                onStartChat={handleStartChat}
                onAddWishlist={handleAddWishlist}
              />
            )}
            {page === 'add' && (
              <AddBookView
                currentUser={currentUser}
                onRequireAuth={() => setAuthModalOpen(true)}
                onAddBook={handleAddBook}
              />
            )}
            {page === 'rating' && (
              <RatingView leaderboard={leaderboard} currentUser={currentUser} />
            )}
            {page === 'rewards' && <RewardsView currentUser={currentUser} />}
            {page === 'donate' && (
              <DonateView
                currentUser={currentUser}
                books={books}
                onSubmitCoinRequest={handleSubmitCoinRequest}
                onBoostBook={handleBoostBook}
                onToast={showToast}
              />
            )}
            {page === 'rules' && <RulesView />}
            {page === 'cabinet' && (
              <CabinetView
                currentUser={currentUser}
                books={books}
                exchanges={exchanges}
                quizCompletions={quizCompletions}
                onRequireAuth={() => setAuthModalOpen(true)}
                onOpenBookForQuiz={(b) => setQuizBook(b)}
                onConfirmExchange={handleConfirmExchange}
                onRejectExchange={handleRejectExchange}
                onDeleteBook={handleDeleteBook}
                onCopyToast={showToast}
              />
            )}
            {page === 'chat' && (
              <ChatView
                currentUser={currentUser}
                messages={chats}
                activePeer={activeChatPeer}
                onSelectPeer={(p) => setActiveChatPeer(p)}
                onSendMessage={handleSendChat}
              />
            )}
            {page === 'notifs' && (
              <NotifsView
                notifs={notifs}
                onMarkAllRead={() => {
                  const next = notifs.map((n) => ({ ...n, read: true }));
                  setNotifs(next);
                  writeLS(STORAGE_KEYS.NOTIFS, next);
                }}
              />
            )}
            {page === 'achievements' && (
              <AchievementsView
                currentUser={currentUser}
                quizCompletions={quizCompletions}
              />
            )}
            {page === 'settings' && (
              <SettingsView
                currentUser={currentUser}
                onSaveProfile={async (patch) => {
                  if (!currentUser) return;
                  const updated = { ...currentUser, ...patch };
                  setCurrentUser(updated);
                  await saveUserProfilePatch(currentUser.uid, patch);
                  showToast('✅ Ma’lumotlaringiz yangilandi!');
                }}
              />
            )}
          </main>
        </div>
      </div>

      <nav className="fixed bottom-0 inset-x-0 z-30 grid grid-cols-5 border-t border-white/10 bg-[#0b1122]/95 py-1.5 backdrop-blur-xl lg:hidden">
        {(
          [
            ['home', 'Bosh', <Home key="h" className="h-4 w-4" />],
            ['books', 'Kitoblar', <BookOpen key="b" className="h-4 w-4" />],
            ['add', 'Joylash', <PlusCircle key="a" className="h-4 w-4" />],
            ['cabinet', 'Kabinet', <User key="c" className="h-4 w-4" />],
            ['rating', 'Reyting', <Trophy key="r" className="h-4 w-4" />],
          ] as const
        ).map(([id, lbl, ic]) => (
          <button
            key={id}
            type="button"
            onClick={() => navigate(id)}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold ${
              page === id ? 'text-cyan-300' : 'text-slate-400'
            }`}
          >
            {ic}
            <span>{lbl}</span>
          </button>
        ))}
      </nav>

      {authModalOpen && (
        <AuthModal
          open={authModalOpen}
          initialTab={authInitialTab}
          onClose={() => setAuthModalOpen(false)}
          onSuccess={(user, msg) => {
            setCurrentUser(user);
            showToast(msg);
            setLeaderboard((prev) => {
              const others = prev.filter((x) => x.uid !== user.uid);
              const next = [
                ...others,
                {
                  uid: user.uid,
                  nick: user.nickname,
                  points: user.points,
                  region: user.region,
                  school: user.school,
                },
              ].sort((a, b) => b.points - a.points);
              writeLS(STORAGE_KEYS.LEADERBOARD, next);
              return next;
            });
          }}
        />
      )}

      {detailBook && (
        <BookDetailModal
          book={detailBook}
          currentUser={currentUser}
          comments={comments}
          ratingStats={getRatingStats(detailBook.id)}
          myRating={
            currentUser
              ? ratingsMap[detailBook.id]?.[currentUser.uid] || 0
              : 0
          }
          onClose={() => setDetailBookId(null)}
          onExchange={handleOpenExchange}
          onRate={handleRateBook}
          onAddComment={handleAddComment}
          onStartChat={handleStartChat}
        />
      )}

      {exchangeBook && (
        <ExchangeModal
          targetBook={exchangeBook}
          myBooks={books}
          currentUser={currentUser}
          onClose={() => setExchangeBookId(null)}
          onSubmitExchange={handleSubmitExchange}
        />
      )}

      {quizBook && (
        <BookQuizModal
          book={quizBook}
          existingCompletion={quizCompletionForModal}
          onClose={() => setQuizBook(null)}
          onUpdatePageCount={handleUpdateBookPageCount}
          onCompleteQuiz={handleCompleteBookQuiz}
        />
      )}

      {toastMsg && (
        <div className="fixed bottom-20 lg:bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-2xl border border-violet-400/40 bg-[#151e3a] px-5 py-3 text-center text-sm font-semibold text-white shadow-2xl">
          {toastMsg}
        </div>
      )}
    </div>
  );
}