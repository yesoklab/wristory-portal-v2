import React, { useCallback, useEffect, useState } from 'react';
import {
  Sparkles,
  ExternalLink,
  ArrowUpRight,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
  Coins,
  ShieldCheck,
  ChevronDown,
  Share2,
  Check,
  CheckCircle2,
  Heart,
  Globe,
  Mail,
  BookOpen,
  User,
  Download,
  FileText,
  Linkedin,
  Layers,
  Music,
  RefreshCw
} from 'lucide-react';
import { translations, Lang } from '../lib/translations';
import {
  WR_TOKEN_CONFIG,
  BRAHMS_TOKEN_CONFIG
} from '../lib/metamask';
import { forceDownloadFile } from '../lib/download';
import LiveObjktFeed from '../components/LiveObjktFeed';
import {
  FALLBACK_OBJKT_COLLECTIONS,
  FALLBACK_OBJKT_TOKENS,
  FLAGSHIP_YULGOK_KEY,
  ObjktCollection,
  ObjktToken,
  fetchLiveObjktPortfolio
} from '../services/objktService';

interface LandingPageViewProps {
  lang: Lang;
  onNavigate: (tab: any) => void;
  hasApiKey?: boolean;
}

const LandingPageView: React.FC<LandingPageViewProps> = ({ lang, onNavigate }) => {
  const t = translations[lang] || translations.en;

  // WRISTORY Project Banner
  const PROJECT_BANNER_URL = 'https://amaranth-legal-sole-30.mypinata.cloud/ipfs/bafybeihuqcc3qkbpyg6y6thlxhc2qaoec655yrowz6n5wzdswoipxwgs2m';
  const PROJECT_BANNER_FALLBACK = 'https://ipfs.io/ipfs/bafybeihuqcc3qkbpyg6y6thlxhc2qaoec655yrowz6n5wzdswoipxwgs2m';

  const UNISWAP_SWAP_URL = 'https://app.uniswap.org/swap?outputCurrency=0x9DE688b818d1755F4Daf82d25662Da1bBEdd17b7&chain=base';

  const BUSTERS_SWAP_URL = 'https://app.rhea.finance/#near|busters2.wristory.near';
  const BUSTERS_POOL_URL = 'https://app.rhea.finance/pool/9027';
  const BUSTERS_TOKEN_EXPLORER = 'https://nearblocks.io/token/busters2.wristory.near';
  const NEAR_CONTRACTS_REPO = 'https://github.com/yesoklab/wristory-near-contracts';

  // Slot 01 — Flagship Work (WRISTORY: NAJEON HERITAGE): Yulgok Yi I in Najeon Lacquer
  const YULGOK_GIF = 'https://amaranth-legal-sole-30.mypinata.cloud/ipfs/bafybeic6l6l55fgeqmheoeujdxnnl3e32kmjhzqicgw4pl3xxuikcrujbi';
  const YULGOK_GIF_FALLBACK = 'https://dweb.link/ipfs/bafybeif35ohytecaxn7ziuocyqmq4fieyu55vtu6tk7eplnnegry2xze5u';
  const YULGOK_OBJKT = 'https://objkt.com/tokens/KT1PoP5xeocC2tL5ZwGzyGD7eUnK7Qf4t1hq/0';
  const YULGOK_COLLECTION = 'https://objkt.com/collections/KT1PoP5xeocC2tL5ZwGzyGD7eUnK7Qf4t1hq';

  // Slot 02 Fallback Metadata — Latest Objkt Mint (Ernest Bethell #4 until a newer piece is minted)
  const BETHELL_KEY = 'KT1EJaThBtQm1MaAMU3TfT6aXQA5AGbCVfqE:4';
  const CHARACTERS_COLLECTION = 'https://objkt.com/collections/KT1EJaThBtQm1MaAMU3TfT6aXQA5AGbCVfqE';

  // Slot 03 — Base Chain Featured Mint: Portrait of King Sejong in Najeon Lacquer V2
  const SEJONG_NAJEON_GIF = 'https://amaranth-legal-sole-30.mypinata.cloud/ipfs/bafybeifri5hcfj54quxqle5rfaejovwu6swu2mnpfasi3upnzkxuvjgyli';
  const SEJONG_NAJEON_GIF_FALLBACK = 'https://ipfs.io/ipfs/bafybeifri5hcfj54quxqle5rfaejovwu6swu2mnpfasi3upnzkxuvjgyli';
  const SEJONG_NAJEON_V2_HIGHLIGHT = 'https://highlight.xyz/mint/01a29422-6abd-76aa-a98f-3628cbb94090';
  const SEJONG_NAJEON_V2_OPENSEA = 'https://opensea.io/item/base/0xafef4b99c11630f07fbbe5aff33022f3ca5888ec/2';
  const SEJONG_NAJEON_V2_BASESCAN = 'https://basescan.org/address/0xafef4b99c11630f07fbbe5aff33022f3ca5888ec';
  const SEJONG_NAJEON_OBJKT = 'https://objkt.com/tokens/KT1FYCpBuouzkRScrs265RsNDJS4PehNm7Bz/293';
  const SEJONG_NAJEON_GALLERY = 'https://objkt.com/galleries/sovreign';
  const SEJONG_NAJEON_EXHIBITION = 'https://objkt.com/exhibitions/permanent-collection-31549765';

  // Slot 04 — NEAR Protocol Featured Mint: Bitcoin's Sacred Geometry — secp256k1 #2
  const SECP256K1_GIF = 'https://amaranth-legal-sole-30.mypinata.cloud/ipfs/bafybeifwwbfzd62cyphlg4jm7jh6e4qwbuachylzbiwqka32odjjw4ufz4';
  const SECP256K1_GIF_FALLBACK = 'https://ipfs.io/ipfs/bafybeifwwbfzd62cyphlg4jm7jh6e4qwbuachylzbiwqka32odjjw4ufz4';
  const SECP256K1_LIVE_URL = 'https://ipfs.filebase.io/ipfs/bafkreic5o7psk7ctfp5conusxz7biz6zjzyrpv4umll2jbqpkbk5rho4um?token_id=2&hash=0x7b9e4a1f2c8d3065aa11bb22cc33dd44ee55ff6677889900aabbccddeeff1443';
  const SECP256K1_ZIP_URL = 'https://amaranth-legal-sole-30.mypinata.cloud/ipfs/bafkreifswperexy65hfd4gl2b5yq6ay7a263rybl4qe6bxjkhywsdemucy';
  const SECP256K1_EXPLORER = 'https://explorer.near.org/transactions/q8DYmgYUtcozs9fEqqYYcbWZDGTruYmQqiAH4LmmF3';

  // Cypherpunk Choir Music Stage: Keepers of the Signal (Don't You Worry, Bitcoin)
  const MUSIC_VIDEO_IPFS = 'https://amaranth-legal-sole-30.mypinata.cloud/ipfs/bafybeiej2vvan5n2upjb5hsxkahq5vwggvdua6aydgejanz2hzsowyh7ai';
  const MUSIC_COVER_IPFS = 'https://amaranth-legal-sole-30.mypinata.cloud/ipfs/bafybeiboz4utjxmfxg6kod3brkehm7o4fvfh6v3fsieh2kodgxngmzxzaq';
  const MUSIC_SUNO_EMBED = 'https://suno.com/embed/3f31bf99-5dea-4816-b60e-68d392207daf';
  const MUSIC_SUNO_SONG = 'https://suno.com/song/3f31bf99-5dea-4816-b60e-68d392207daf';
  const MUSIC_PAGE_URL = 'https://www.wristory.co.kr/music/index.html';

  // Official Brand Theme Song: WRISTORY (Suno v6-mini · Published · 3:03)
  const WRISTORY_THEME_EMBED = 'https://suno.com/embed/5e010115-a610-489e-9de3-9c34f79114ff';
  const WRISTORY_THEME_SHARE = 'https://suno.com/s/gZRB5EXcm2FGPFuc';

  // Connected Archive Links
  const PARAGRAPH_URL = 'https://paragraph.com/@wristory-portal-v2';
  const PARAGRAPH_ARCHIVE_02_URL = 'https://paragraph.com/@wristory-portal-v2/[-archive-02]-sitting-on-the-living-room-floor-the';
  const NAVER_BLOG_URL = 'https://blog.naver.com/yesoklab';
  const LINKEDIN_URL = 'https://www.linkedin.com/in/yesoklab';
  const X_URL = 'https://x.com/wakk5252';
  const GITHUB_URL = 'https://github.com/yesoklab/wristory-portal-v2';

  // Serialized Essays (Paragraph + Cross-Posted Channels)
  const archiveEssays = [
    {
      issue: 'Archive #03',
      date: '2026.11.29',
      title: "Satoshi's Inbox: Three People, Three Pieces of Bitcoin's Puzzle",
      subtitle: 'Adam Back (Hashcash) · Nick Szabo (Bit Gold, Smart Contracts) · Wei Dai (b-money)',
      url: PARAGRAPH_URL
    },
    {
      issue: 'Archive #02',
      date: '2026.11.28',
      title: 'Sitting on the Living Room Floor: The Cypherpunks',
      subtitle: '"Privacy is necessary for an open society" — The people who chose code over petitions',
      url: PARAGRAPH_ARCHIVE_02_URL
    },
    {
      issue: 'Archive #01',
      date: '2026.11.27',
      title: "15 Years Before Bitcoin: Citibank's EMS and David Chaum's DigiCash",
      subtitle: 'Centralized Switches vs. Cryptographic Freedom — The Forgotten Pioneers of Digital Cash',
      url: PARAGRAPH_URL
    },
    {
      issue: 'Archive #00',
      date: '2026.11.27',
      title: lang === 'ko' ? "두 바퀴로 가는 자동차: 우리는 왜 '암호화폐'의 뿌리를 다시 묻는가?" : "Asking Again About the Roots of Cryptocurrency",
      subtitle: lang === 'ko' ? 'YesOkLab 암호화폐 역사 아카이브 연재 서문' : 'YesOkLab Archive Serialization Prologue',
      url: PARAGRAPH_URL
    }
  ];

  // HD Lightbox Inspection State
  const [activeModalItem, setActiveModalItem] = useState<{
    id: string;
    title: string;
    subtitle: string;
    image: string;
    fallbackImage: string;
    ipfsUrl: string;
    liveUrl?: string;
    mediaType?: 'image' | 'video';
    poster?: string;
    primaryAction: { label: string; url: string };
  } | null>(null);

  const [zoomScale, setZoomScale] = useState<number>(1);
  const [isInteractiveMode, setIsInteractiveMode] = useState<boolean>(false);
  const [copiedContract, setCopiedContract] = useState<boolean>(false);

  // Curated 4-Slot Switcher & Live Objkt Auto-Sync
  const [selectedMintTab, setSelectedMintTab] = useState<'YULGOK_FLAGSHIP' | 'OBJKT_LATEST' | 'BASE_LATEST' | 'NEAR_FEATURED'>('YULGOK_FLAGSHIP');
  const [objktCollections, setObjktCollections] = useState<ObjktCollection[]>(FALLBACK_OBJKT_COLLECTIONS);
  const [objktTokens, setObjktTokens] = useState<ObjktToken[]>(FALLBACK_OBJKT_TOKENS);
  const [objktSource, setObjktSource] = useState<'live' | 'fallback'>('fallback');
  const [objktLoading, setObjktLoading] = useState<boolean>(false);
  const [slot2ImgFailed, setSlot2ImgFailed] = useState<boolean>(false);
  const [isLyricsOpen, setIsLyricsOpen] = useState<boolean>(false);
  const [isTokenSpecsOpen, setIsTokenSpecsOpen] = useState<boolean>(false);
  const [isVerificationOpen, setIsVerificationOpen] = useState<boolean>(false);
  const [selectedTokenTab, setSelectedTokenTab] = useState<'WR' | 'BRAHMS' | 'BUSTERS'>('WR');

  const syncObjkt = useCallback(async () => {
    setObjktLoading(true);
    try {
      const data = await fetchLiveObjktPortfolio();
      setObjktCollections(data.collections);
      setObjktTokens(data.tokens);
      setObjktSource(data.source);
      setSlot2ImgFailed(false);
    } finally {
      setObjktLoading(false);
    }
  }, []);

  useEffect(() => {
    syncObjkt();
  }, [syncObjkt]);

  // Slot 02 automatically shows the newest minted Objkt token excluding the Flagship Yulgok #0
  const latestObjktMint =
    objktTokens.find((tk) => `${tk.fa_contract}:${tk.token_id}` !== FLAGSHIP_YULGOK_KEY) ||
    FALLBACK_OBJKT_TOKENS[1];
  const latestObjktKey = `${latestObjktMint.fa_contract}:${latestObjktMint.token_id}`;
  const isLatestBethell = latestObjktKey === BETHELL_KEY;

  const BUSTERS_TOKEN_CONFIG = {
    address: 'busters2.wristory.near',
    symbol: 'BUSTERS',
    image: 'https://raw.githubusercontent.com/yesoklab/wristory-near-contracts/main/busters-ft/busters_v2_logo_512.png',
    fallbackImage: 'https://amaranth-legal-sole-30.mypinata.cloud/ipfs/bafybeidkwwrjxuxnubkksck3y5bty3b6jk6a42dp7ivmqwa6xtjm5vqrgm'
  };

  const currentTokenConfig =
    selectedTokenTab === 'WR'
      ? WR_TOKEN_CONFIG
      : selectedTokenTab === 'BRAHMS'
        ? BRAHMS_TOKEN_CONFIG
        : BUSTERS_TOKEN_CONFIG;

  const handleCopyContract = () => {
    navigator.clipboard.writeText(currentTokenConfig.address);
    setCopiedContract(true);
    setTimeout(() => setCopiedContract(false), 2000);
  };

  const openLightbox = (
    id: string,
    title: string,
    subtitle: string,
    image: string,
    fallbackImage: string,
    primaryLabel: string,
    primaryUrl: string,
    mediaType: 'image' | 'video' = 'image',
    poster?: string,
    liveUrl?: string
  ) => {
    setActiveModalItem({
      id,
      title,
      subtitle,
      image,
      fallbackImage,
      ipfsUrl: liveUrl || image,
      liveUrl,
      mediaType,
      poster,
      primaryAction: { label: primaryLabel, url: primaryUrl }
    });
    setZoomScale(1);
    setIsInteractiveMode(false);
  };

  const closeLightbox = () => {
    setActiveModalItem(null);
    setZoomScale(1);
    setIsInteractiveMode(false);
  };

  return (
    <div className="space-y-10 sm:space-y-14 pb-20">
      {/* 1. Curated 4-Slot Showcase — Immediately Visible Above the Fold */}
      <section id="latest-mint" className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 sm:pt-7 space-y-5 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="text-left space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-amber-300">
              <span>{lang === 'ko' ? '대표 큐레이션 4선' : '4-Slot Curated Showcase'}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 text-emerald-300">
                <span className={`w-1.5 h-1.5 rounded-full ${objktSource === 'live' ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
                {objktSource === 'live' ? 'OBJKT LIVE SYNC' : 'OBJKT SNAPSHOT'}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {lang === 'ko' ? '율곡 이이 대표작 & 체인별 최신 민팅' : 'Flagship Heritage & Latest by Chain'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              {lang === 'ko'
                ? '대표작 1점과 Objkt 신규 1점(자동 연동), Base 1점, NEAR 1점만 간결하게 선보입니다. 나머지 작품은 아래 체인별 링크와 백업 아카이브에서 확인하실 수 있습니다.'
                : 'One flagship piece plus the latest work on Objkt (auto-synced), Base, and NEAR. All other works stay safely backed up in the archive and on-chain below.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 self-start sm:self-end shrink-0">
            <button
              type="button"
              onClick={syncObjkt}
              disabled={objktLoading}
              className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-200 flex items-center gap-1.5 cursor-pointer transition-colors disabled:opacity-60"
            >
              <RefreshCw size={12} className={objktLoading ? 'animate-spin text-cyan-300' : 'text-cyan-300'} />
              <span>{lang === 'ko' ? '동기화' : 'Sync'}</span>
            </button>
            <button
              onClick={() => onNavigate('COLLECTIONS')}
              className="px-3 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/35 text-xs font-bold text-cyan-300 hover:text-cyan-200 flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
            >
              <Layers size={13} />
              <span>{lang === 'ko' ? '백업 아카이브 (13작품)' : 'Backup Archive (13)'}</span>
              <ArrowUpRight size={13} />
            </button>
          </div>
        </div>

        {/* 4-Slot Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 text-left">
          <button
            type="button"
            onClick={() => setSelectedMintTab('YULGOK_FLAGSHIP')}
            className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${
              selectedMintTab === 'YULGOK_FLAGSHIP'
                ? 'bg-amber-500/15 border-amber-400/70'
                : 'bg-slate-900/70 border-slate-800 hover:border-amber-500/40'
            }`}
          >
            <div className="w-12 h-12 rounded-lg bg-black overflow-hidden shrink-0 border border-slate-800">
              <img
                src={YULGOK_GIF}
                alt=""
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-mono font-bold text-amber-300 truncate">
                {lang === 'ko' ? '01 · 대표작' : '01 · FLAGSHIP'}
              </div>
              <div className="text-xs font-bold text-white truncate">
                {lang === 'ko' ? '율곡 이이 나전칠기' : 'Yulgok Yi I'}
              </div>
              <div className="text-[10px] font-mono text-slate-400 truncate">Tezos · #0</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedMintTab('OBJKT_LATEST')}
            className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${
              selectedMintTab === 'OBJKT_LATEST'
                ? 'bg-rose-500/15 border-rose-400/70'
                : 'bg-slate-900/70 border-slate-800 hover:border-rose-500/40'
            }`}
          >
            <div className="w-12 h-12 rounded-lg bg-black overflow-hidden shrink-0 border border-slate-800 flex items-center justify-center">
              {!slot2ImgFailed && latestObjktMint.imageUrl ? (
                <img
                  src={latestObjktMint.imageUrl}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const img = e.target as HTMLImageElement;
                    if (latestObjktMint.fallbackImageUrl && img.src !== latestObjktMint.fallbackImageUrl) {
                      img.src = latestObjktMint.fallbackImageUrl;
                    } else {
                      setSlot2ImgFailed(true);
                    }
                  }}
                />
              ) : (
                <Sparkles size={16} className="text-rose-300" />
              )}
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-mono font-bold text-rose-300 truncate">
                {lang === 'ko' ? '02 · OBJKT 신규' : '02 · OBJKT LATEST'}
              </div>
              <div className="text-xs font-bold text-white truncate">
                {isLatestBethell ? (lang === 'ko' ? '어니스트 베델' : 'Ernest Bethell') : latestObjktMint.name}
              </div>
              <div className="text-[10px] font-mono text-slate-400 truncate">
                Auto · #{latestObjktMint.token_id}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedMintTab('BASE_LATEST')}
            className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${
              selectedMintTab === 'BASE_LATEST'
                ? 'bg-blue-500/15 border-blue-400/70'
                : 'bg-slate-900/70 border-slate-800 hover:border-blue-500/40'
            }`}
          >
            <div className="w-12 h-12 rounded-lg bg-black overflow-hidden shrink-0 border border-slate-800">
              <img
                src={SEJONG_NAJEON_GIF}
                alt=""
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-mono font-bold text-blue-300 truncate">
                {lang === 'ko' ? '03 · BASE 체인' : '03 · BASE CHAIN'}
              </div>
              <div className="text-xs font-bold text-white truncate">
                {lang === 'ko' ? '킹세종 나전칠기 V2' : 'King Sejong V2'}
              </div>
              <div className="text-[10px] font-mono text-slate-400 truncate">ERC-721 · 14 Eds</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedMintTab('NEAR_FEATURED')}
            className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${
              selectedMintTab === 'NEAR_FEATURED'
                ? 'bg-emerald-500/15 border-emerald-400/70'
                : 'bg-slate-900/70 border-slate-800 hover:border-emerald-500/40'
            }`}
          >
            <div className="w-12 h-12 rounded-lg bg-black overflow-hidden shrink-0 border border-slate-800">
              <img
                src={SECP256K1_GIF}
                alt=""
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-mono font-bold text-emerald-300 truncate">
                {lang === 'ko' ? '04 · NEAR 체인' : '04 · NEAR PROTOCOL'}
              </div>
              <div className="text-xs font-bold text-white truncate">
                secp256k1 #2
              </div>
              <div className="text-[10px] font-mono text-slate-400 truncate">NEP-171 · 1/1</div>
            </div>
          </button>
        </div>

        {/* Focused Stage for Selected Slot */}
        {selectedMintTab === 'YULGOK_FLAGSHIP' ? (
          <article className="rounded-2xl bg-slate-900/80 border border-amber-500/40 p-5 sm:p-8 text-left">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between gap-3">
                <div
                  onClick={() => openLightbox(
                    'yulgokNajeon',
                    t.artworks.yulgokNajeon.title,
                    t.artworks.yulgokNajeon.subtitle,
                    YULGOK_GIF,
                    YULGOK_GIF_FALLBACK,
                    t.artworks.yulgokNajeon.objktBtn,
                    YULGOK_OBJKT
                  )}
                  className="relative aspect-[16/11] w-full rounded-xl bg-black overflow-hidden border border-amber-500/35 cursor-pointer group"
                  title={lang === 'ko' ? '클릭하여 확대 보기' : 'Click to inspect in HD'}
                >
                  <img
                    src={YULGOK_GIF}
                    alt={t.artworks.yulgokNajeon.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain bg-black"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = YULGOK_GIF_FALLBACK;
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-center justify-between text-xs">
                    <span className="font-mono text-amber-300">FLAGSHIP · NAJEON HERITAGE · 1575</span>
                    <span className="inline-flex items-center gap-1 text-white font-semibold bg-black/70 px-2.5 py-1 rounded-md border border-white/15">
                      <Maximize2 size={12} className="text-amber-400" />
                      <span>HD</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
                    <span className="text-amber-300 font-semibold">
                      {lang === 'ko' ? '대표작 · WRISTORY: NAJEON HERITAGE' : 'FLAGSHIP · WRISTORY: NAJEON HERITAGE'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-300 font-semibold">Tezos FA2 #0 (1 / 1)</span>
                  </div>

                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-snug">
                      {t.artworks.yulgokNajeon.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
                      {t.artworks.yulgokNajeon.subtitle}
                    </p>
                  </div>

                  <blockquote className="bg-slate-950/70 border border-amber-500/25 p-4 rounded-xl text-xs sm:text-sm text-amber-200/95 italic leading-relaxed">
                    {t.artworks.yulgokNajeon.quote}
                  </blockquote>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {t.artworks.yulgokNajeon.desc}
                  </p>

                  <div className="grid grid-cols-1 gap-2 text-xs font-mono text-slate-300 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80 tabular-nums">
                    <div className="truncate">{t.artworks.yulgokNajeon.detail1}</div>
                    <div className="truncate">{t.artworks.yulgokNajeon.detail2}</div>
                  </div>
                </div>

                <div className="space-y-2.5 pt-4 border-t border-slate-800">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={YULGOK_OBJKT}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 px-4 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      <Sparkles size={14} />
                      <span>{t.artworks.yulgokNajeon.objktBtn}</span>
                      <ArrowUpRight size={14} />
                    </a>
                    <a
                      href={YULGOK_COLLECTION}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 px-4 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/35 rounded-xl text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      <span>{t.artworks.yulgokNajeon.collectionBtn}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <a
                      href={YULGOK_GIF}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-semibold transition-colors border border-slate-700 flex items-center gap-1.5"
                    >
                      <span>{t.artworks.yulgokNajeon.ipfsBtn}</span>
                      <ExternalLink size={11} />
                    </a>
                    <button
                      onClick={() => openLightbox(
                        'yulgokNajeon',
                        t.artworks.yulgokNajeon.title,
                        t.artworks.yulgokNajeon.subtitle,
                        YULGOK_GIF,
                        YULGOK_GIF_FALLBACK,
                        t.artworks.yulgokNajeon.objktBtn,
                        YULGOK_OBJKT
                      )}
                      className="py-2 px-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-semibold transition-colors border border-slate-700 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Maximize2 size={11} className="text-amber-400" />
                      <span>{t.modal.hdView}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ) : selectedMintTab === 'OBJKT_LATEST' ? (
          <article className="rounded-2xl bg-slate-900/80 border border-rose-500/40 p-5 sm:p-8 text-left">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between gap-3">
                <div
                  onClick={() => {
                    if (!slot2ImgFailed) {
                      openLightbox(
                        'objktLatest',
                        isLatestBethell ? t.artworks.ernestBethell.title : latestObjktMint.name,
                        isLatestBethell ? t.artworks.ernestBethell.subtitle : latestObjktMint.collectionName,
                        latestObjktMint.imageUrl,
                        latestObjktMint.fallbackImageUrl,
                        lang === 'ko' ? 'Objkt에서 열기' : 'Open on Objkt',
                        latestObjktMint.url
                      );
                    }
                  }}
                  className="relative aspect-[16/11] w-full rounded-xl bg-black overflow-hidden border border-rose-500/35 cursor-pointer group flex items-center justify-center"
                  title={lang === 'ko' ? '클릭하여 확대 보기' : 'Click to inspect in HD'}
                >
                  {!slot2ImgFailed && latestObjktMint.imageUrl ? (
                    <img
                      src={latestObjktMint.imageUrl}
                      alt={latestObjktMint.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain bg-black"
                      onError={(e) => {
                        const img = e.target as HTMLImageElement;
                        if (latestObjktMint.fallbackImageUrl && img.src !== latestObjktMint.fallbackImageUrl) {
                          img.src = latestObjktMint.fallbackImageUrl;
                        } else {
                          setSlot2ImgFailed(true);
                        }
                      }}
                    />
                  ) : (
                    <div className="p-6 text-center space-y-2">
                      <Sparkles size={24} className="mx-auto text-rose-300" />
                      <p className="text-sm font-bold text-white">{latestObjktMint.name}</p>
                      <p className="text-xs font-mono text-slate-400">
                        {lang === 'ko' ? 'Objkt에서 원본 작품 보기' : 'View live piece directly on Objkt'}
                      </p>
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-center justify-between text-xs">
                    <span className="font-mono text-rose-300">
                      {isLatestBethell ? 'OBJKT AUTO-SYNC · TRIBUTE 1/1' : `OBJKT AUTO-SYNC · #${latestObjktMint.token_id}`}
                    </span>
                    <span className="inline-flex items-center gap-1 text-white font-semibold bg-black/70 px-2.5 py-1 rounded-md border border-white/15">
                      <Maximize2 size={12} className="text-rose-400" />
                      <span>HD</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
                    <span className="text-rose-300 font-semibold">
                      {isLatestBethell ? 'NOT FOR SALE · DEDICATED TRIBUTE' : latestObjktMint.collectionName}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-300 font-semibold">
                      Tezos FA2 #{latestObjktMint.token_id} ({latestObjktMint.supply} ed)
                    </span>
                  </div>

                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-snug">
                      {isLatestBethell ? t.artworks.ernestBethell.title : latestObjktMint.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
                      {isLatestBethell ? t.artworks.ernestBethell.subtitle : latestObjktMint.collectionName}
                    </p>
                  </div>

                  {isLatestBethell ? (
                    <>
                      <blockquote className="bg-slate-950/70 border border-rose-500/25 p-4 rounded-xl text-xs sm:text-sm text-rose-200/95 italic leading-relaxed">
                        {t.artworks.ernestBethell.quote}
                      </blockquote>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {t.artworks.ernestBethell.desc}
                      </p>
                      <div className="grid grid-cols-1 gap-2 text-xs font-mono text-slate-300 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80 tabular-nums">
                        <div className="truncate">{t.artworks.ernestBethell.detail1}</div>
                        <div className="truncate">{t.artworks.ernestBethell.detail2}</div>
                      </div>
                    </>
                  ) : (
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {latestObjktMint.description ||
                        (lang === 'ko'
                          ? 'Objkt.com에 새로 민팅된 최신 작품이 자동으로 연결되었습니다.'
                          : 'Automatically synced from the newest mint on Objkt.com.')}
                    </p>
                  )}
                </div>

                <div className="space-y-2.5 pt-4 border-t border-slate-800">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={latestObjktMint.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 px-4 bg-rose-500 hover:bg-rose-400 text-white rounded-xl text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      <Sparkles size={14} />
                      <span>{isLatestBethell ? t.artworks.ernestBethell.objktBtn : (lang === 'ko' ? 'Objkt에서 보기' : 'View on Objkt')}</span>
                      <ArrowUpRight size={14} />
                    </a>
                    <a
                      href={isLatestBethell ? CHARACTERS_COLLECTION : latestObjktMint.collectionUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 px-4 bg-slate-800 hover:bg-slate-700 text-rose-300 border border-rose-500/35 rounded-xl text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      <span>{isLatestBethell ? t.artworks.ernestBethell.collectionBtn : (lang === 'ko' ? '컬렉션 열기' : 'Open Collection')}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    {latestObjktMint.imageUrl && (
                      <a
                        href={latestObjktMint.imageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2 px-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-semibold transition-colors border border-slate-700 flex items-center gap-1.5"
                      >
                        <span>{lang === 'ko' ? 'IPFS 원본' : 'IPFS Media'}</span>
                        <ExternalLink size={11} />
                      </a>
                    )}
                    <button
                      onClick={() => openLightbox(
                        'objktLatest',
                        isLatestBethell ? t.artworks.ernestBethell.title : latestObjktMint.name,
                        isLatestBethell ? t.artworks.ernestBethell.subtitle : latestObjktMint.collectionName,
                        latestObjktMint.imageUrl,
                        latestObjktMint.fallbackImageUrl,
                        lang === 'ko' ? 'Objkt에서 보기' : 'View on Objkt',
                        latestObjktMint.url
                      )}
                      className="py-2 px-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-semibold transition-colors border border-slate-700 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Maximize2 size={11} className="text-rose-400" />
                      <span>{t.modal.hdView}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ) : selectedMintTab === 'BASE_LATEST' ? (
          <article className="rounded-2xl bg-slate-900/80 border border-blue-500/40 p-5 sm:p-8 text-left">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between gap-3">
                <div
                  onClick={() => openLightbox(
                    'sejongNajeon',
                    t.artworks.sejongNajeon.title,
                    t.artworks.sejongNajeon.subtitle,
                    SEJONG_NAJEON_GIF,
                    SEJONG_NAJEON_GIF_FALLBACK,
                    t.artworks.sejongNajeon.highlightBtn,
                    SEJONG_NAJEON_V2_HIGHLIGHT
                  )}
                  className="relative aspect-[16/11] w-full rounded-xl bg-black overflow-hidden border border-blue-500/35 cursor-pointer group"
                  title={lang === 'ko' ? '클릭하여 확대 보기' : 'Click to inspect in HD'}
                >
                  <img
                    src={SEJONG_NAJEON_GIF}
                    alt={t.artworks.sejongNajeon.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain bg-black"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = SEJONG_NAJEON_GIF_FALLBACK;
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-center justify-between text-xs">
                    <span className="font-mono text-blue-300">BASE ERC-721 · NAJEON CHILGI · V2</span>
                    <span className="inline-flex items-center gap-1 text-white font-semibold bg-black/70 px-2.5 py-1 rounded-md border border-white/15">
                      <Maximize2 size={12} className="text-blue-400" />
                      <span>HD</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
                    <span className="text-blue-300 font-semibold">BASE ERC-721 (V2)</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-300 font-semibold">14 EDS · 0.003 ETH · 10%</span>
                  </div>

                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-snug">
                      {t.artworks.sejongNajeon.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
                      {t.artworks.sejongNajeon.subtitle}
                    </p>
                  </div>

                  <blockquote className="bg-slate-950/70 border border-blue-500/25 p-4 rounded-xl text-xs sm:text-sm text-amber-200/95 italic leading-relaxed">
                    {t.artworks.sejongNajeon.quote}
                  </blockquote>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {t.artworks.sejongNajeon.desc}
                  </p>

                  <div className="grid grid-cols-1 gap-2 text-xs font-mono text-slate-300 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80 tabular-nums">
                    <div className="truncate">{t.artworks.sejongNajeon.detail1}</div>
                    <div className="truncate">{t.artworks.sejongNajeon.detail2}</div>
                  </div>
                </div>

                <div className="space-y-2.5 pt-4 border-t border-slate-800">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={SEJONG_NAJEON_V2_HIGHLIGHT}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      <Sparkles size={14} />
                      <span>{t.artworks.sejongNajeon.highlightBtn}</span>
                      <ArrowUpRight size={14} />
                    </a>
                    <a
                      href={SEJONG_NAJEON_V2_OPENSEA}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 px-4 bg-slate-800 hover:bg-slate-700 text-blue-300 border border-blue-500/35 rounded-xl text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      <span>{t.artworks.sejongNajeon.openseaBtn}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <a
                      href={SEJONG_NAJEON_V2_BASESCAN}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3.5 bg-slate-800 hover:bg-slate-700 text-emerald-300 rounded-lg font-semibold transition-colors border border-emerald-500/35 flex items-center gap-1.5"
                    >
                      <span>{t.artworks.sejongNajeon.basescanBtn}</span>
                      <ExternalLink size={11} />
                    </a>
                    <a
                      href={SEJONG_NAJEON_OBJKT}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3.5 bg-amber-950/60 hover:bg-amber-900/70 text-amber-200 rounded-lg font-semibold transition-colors border border-amber-500/40 flex items-center gap-1.5"
                    >
                      <span>{t.artworks.sejongNajeon.objktBtn}</span>
                      <ExternalLink size={11} />
                    </a>
                    <a
                      href={SEJONG_NAJEON_GALLERY}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-semibold transition-colors border border-slate-700 flex items-center gap-1.5"
                    >
                      <span>{t.artworks.sejongNajeon.galleryBtn}</span>
                      <ExternalLink size={11} />
                    </a>
                    <a
                      href={SEJONG_NAJEON_EXHIBITION}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-semibold transition-colors border border-slate-700 flex items-center gap-1.5"
                    >
                      <span>{t.artworks.sejongNajeon.exhibitionBtn}</span>
                      <ExternalLink size={11} />
                    </a>
                    <button
                      onClick={() => openLightbox(
                        'sejongNajeon',
                        t.artworks.sejongNajeon.title,
                        t.artworks.sejongNajeon.subtitle,
                        SEJONG_NAJEON_GIF,
                        SEJONG_NAJEON_GIF_FALLBACK,
                        t.artworks.sejongNajeon.highlightBtn,
                        SEJONG_NAJEON_V2_HIGHLIGHT
                      )}
                      className="py-2 px-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-semibold transition-colors border border-slate-700 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Maximize2 size={11} className="text-blue-400" />
                      <span>{t.modal.hdView}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ) : (
          <article className="rounded-2xl bg-slate-900/80 border border-emerald-500/40 p-5 sm:p-8 text-left">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between gap-3">
                <div
                  onClick={() => openLightbox(
                    'secp256k1',
                    t.artworks.secp256k1.title,
                    t.artworks.secp256k1.subtitle,
                    SECP256K1_GIF,
                    SECP256K1_GIF_FALLBACK,
                    t.artworks.secp256k1.liveBtn,
                    SECP256K1_LIVE_URL
                  )}
                  className="relative aspect-[16/11] w-full rounded-xl bg-black overflow-hidden border border-emerald-500/35 cursor-pointer group"
                  title={lang === 'ko' ? '클릭하여 확대 보기' : 'Click to inspect in HD'}
                >
                  <img
                    src={SECP256K1_GIF}
                    alt={t.artworks.secp256k1.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain bg-black"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = SECP256K1_GIF_FALLBACK;
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-center justify-between text-xs">
                    <span className="font-mono text-emerald-300">NEAR NEP-171 · y² = x³ + 7 · Q = 12P</span>
                    <span className="inline-flex items-center gap-1 text-white font-semibold bg-black/70 px-2.5 py-1 rounded-md border border-white/15">
                      <Maximize2 size={12} className="text-emerald-400" />
                      <span>HD</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
                    <span className="text-emerald-300 font-semibold">NEAR Protocol · Token #2</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-cyan-300 font-semibold">nft2.wristory.near (1 / 1)</span>
                  </div>

                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-snug">
                      {t.artworks.secp256k1.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
                      {t.artworks.secp256k1.subtitle}
                    </p>
                  </div>

                  <blockquote className="bg-slate-950/70 border border-emerald-500/25 p-4 rounded-xl text-xs sm:text-sm text-cyan-200/95 italic leading-relaxed">
                    {t.artworks.secp256k1.quote}
                  </blockquote>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {t.artworks.secp256k1.desc}
                  </p>

                  <div className="grid grid-cols-1 gap-2 text-xs font-mono text-slate-300 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80 tabular-nums">
                    <div className="truncate">{t.artworks.secp256k1.detail1}</div>
                    <div className="truncate">{t.artworks.secp256k1.detail2}</div>
                  </div>
                </div>

                <div className="space-y-2.5 pt-4 border-t border-slate-800">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={SECP256K1_LIVE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 px-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      <Sparkles size={14} />
                      <span>{t.artworks.secp256k1.liveBtn}</span>
                      <ArrowUpRight size={14} />
                    </a>
                    <a
                      href={SECP256K1_EXPLORER}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 px-4 bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/35 rounded-xl text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      <span>{t.artworks.secp256k1.explorerBtn}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <a
                      href={SECP256K1_GIF}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-semibold transition-colors border border-slate-700 flex items-center gap-1.5"
                    >
                      <span>{t.artworks.secp256k1.ipfsBtn}</span>
                      <ExternalLink size={11} />
                    </a>
                    <a
                      href={SECP256K1_ZIP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-semibold transition-colors border border-slate-700 flex items-center gap-1.5"
                    >
                      <span>{t.artworks.secp256k1.zipBtn}</span>
                      <ExternalLink size={11} />
                    </a>
                    <button
                      onClick={() => openLightbox(
                        'secp256k1',
                        t.artworks.secp256k1.title,
                        t.artworks.secp256k1.subtitle,
                        SECP256K1_GIF,
                        SECP256K1_GIF_FALLBACK,
                        t.artworks.secp256k1.liveBtn,
                        SECP256K1_LIVE_URL
                      )}
                      className="py-2 px-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-semibold transition-colors border border-slate-700 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Maximize2 size={11} className="text-emerald-400" />
                      <span>{t.modal.hdView}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* 3-Chain Explorer & Backup Directory (No broken thumbnail grid) */}
        <LiveObjktFeed
          lang={lang}
          collections={objktCollections}
          tokens={objktTokens}
          source={objktSource}
          loading={objktLoading}
          onRefresh={syncObjkt}
          onOpenArchive={() => onNavigate('COLLECTIONS')}
        />

        {/* Compact WRISTORY Identity & Multi-Chain Metrics Strip */}
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800/90 p-5 sm:p-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 relative aspect-[16/9] rounded-xl overflow-hidden bg-black border border-slate-800">
              <img
                src={PROJECT_BANNER_URL}
                alt="WRISTORY Multi-Chain Portal Banner"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = PROJECT_BANNER_FALLBACK;
                }}
              />
            </div>
            <div className="lg:col-span-7 text-left space-y-4">
              <div className="space-y-1.5">
                <div className="text-xs font-mono text-amber-300 font-semibold">
                  {t.hero.tagline}
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  {t.hero.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {t.hero.subtitle}
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-left font-mono">
                <div className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800/80">
                  <div className="text-[11px] text-slate-400">On-Chain</div>
                  <div className="text-xs font-bold text-amber-300">Tezos·Base·NEAR</div>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800/80">
                  <div className="text-[11px] text-slate-400">Main View</div>
                  <div className="text-xs font-bold text-white">4 Curated</div>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800/80">
                  <div className="text-[11px] text-slate-400">Objkt Sync</div>
                  <div className="text-xs font-bold text-emerald-300">Auto Live</div>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800/80">
                  <div className="text-[11px] text-slate-400">Backup</div>
                  <div className="text-xs font-bold text-cyan-300">13+ Works</div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('COLLECTIONS')}
                  className="py-2 px-4 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Layers size={13} className="text-cyan-300" />
                  <span>{lang === 'ko' ? '백업 아카이브 열기' : 'Open Backup Archive'}</span>
                </button>
                <a
                  href={WRISTORY_THEME_SHARE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-4 rounded-lg bg-amber-950/50 hover:bg-amber-900/60 border border-amber-500/40 text-xs font-bold text-amber-200 flex items-center gap-1.5 transition-colors"
                >
                  <Music size={13} />
                  <span>{lang === 'ko' ? 'WRISTORY 로고 송' : 'WRISTORY Theme Song'}</span>
                  <ExternalLink size={11} />
                </a>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-300 flex items-center gap-1.5 transition-colors"
                >
                  <span>GitHub</span>
                  <ExternalLink size={11} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2B. Keepers of the Signal · Don't You Worry, Bitcoin (Music Stage) */}
      <section id="bitcoin-music" className="max-w-6xl mx-auto px-4 sm:px-6 text-left scroll-mt-24">
        <div className="rounded-2xl bg-slate-900/75 border border-amber-500/25 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Visual Stage (cover.mp4 + cover.png on IPFS) */}
            <div className="lg:col-span-5 relative bg-black border-b lg:border-b-0 lg:border-r border-slate-800 aspect-[16/9] lg:aspect-auto min-h-[240px]">
              <video
                src={MUSIC_VIDEO_IPFS}
                poster={MUSIC_COVER_IPFS}
                autoPlay
                loop
                muted
                playsInline
                controls
                className="w-full h-full object-cover bg-black"
              />
              <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2 text-[10px] font-mono">
                <span className="px-2.5 py-1 rounded bg-black/75 border border-amber-500/40 text-amber-300 font-bold">
                  CYPHERPUNK CHOIR
                </span>
                <span className="px-2.5 py-1 rounded bg-black/75 border border-slate-700 text-slate-200">
                  3:42
                </span>
              </div>
            </div>

            {/* Suno Audio Embed & Controls */}
            <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-amber-300">
                    <Music size={13} />
                    <span>YESOKLAB SOUND ARCHIVE · SUNO AI</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <a
                      href={MUSIC_SUNO_SONG}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white rounded-lg font-bold transition-colors flex items-center gap-1 whitespace-nowrap"
                    >
                      <span>{lang === 'ko' ? 'Suno 새 창' : 'Open on Suno'}</span>
                      <ExternalLink size={11} />
                    </a>
                    <a
                      href={MUSIC_PAGE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg font-semibold transition-colors flex items-center gap-1 whitespace-nowrap"
                    >
                      <span>{lang === 'ko' ? '전용 뮤직 페이지' : 'Dedicated Player'}</span>
                      <ArrowUpRight size={11} />
                    </a>
                  </div>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  {lang === 'ko'
                    ? "신호의 수호자들 · Don't You Worry, Bitcoin"
                    : "Keepers of the Signal · Don't You Worry, Bitcoin"}
                </h2>
                <p className="text-xs text-slate-400">
                  {lang === 'ko'
                    ? '비트코인 걱정 말아요, 양자내성 괜찮아요 · SHA-256 · Lattice · Hash-based Signatures'
                    : 'Quantum-Resistant Bitcoin Anthem · SHA-256 · Lattice · Hash-based Signatures'}
                </p>
              </div>

              {/* Direct Suno Audio Player Embed */}
              <div className="rounded-xl overflow-hidden border border-slate-800 bg-[#0b0e14]">
                <iframe
                  src={MUSIC_SUNO_EMBED}
                  title="Keepers of the Signal — Don't You Worry, Bitcoin"
                  className="w-full h-[152px] border-0 block"
                  allow="autoplay; encrypted-media"
                  loading="lazy"
                />
              </div>

              {/* Footer Row: Cover IPFS + Lyrics Toggle */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={MUSIC_COVER_IPFS}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-md font-mono text-[11px] flex items-center gap-1"
                  >
                    <span>Cover Art (IPFS)</span>
                    <ExternalLink size={10} />
                  </a>
                  <a
                    href={MUSIC_VIDEO_IPFS}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-md font-mono text-[11px] flex items-center gap-1"
                  >
                    <span>Loop Video (MP4)</span>
                    <ExternalLink size={10} />
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => setIsLyricsOpen((prev) => !prev)}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 rounded-lg font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{isLyricsOpen ? (lang === 'ko' ? '가사 닫기' : 'Hide Lyrics') : (lang === 'ko' ? '한/영 가사 보기' : 'Bilingual Lyrics (EN/KO)')}</span>
                  <ChevronDown size={13} className={`transition-transform duration-200 ${isLyricsOpen ? 'rotate-180' : ''}`} />
                </button>
              </div>
            </div>
          </div>

          {/* Collapsible Bilingual Lyrics Drawer */}
          {isLyricsOpen && (
            <div className="border-t border-slate-800 bg-slate-950/75 px-5 sm:px-8 py-5 max-h-80 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
              <div className="space-y-3">
                <p className="font-mono text-amber-300 font-bold">[Verse 1 · Solo]</p>
                <p className="text-slate-200">
                  When the red lines fill the night / 붉은 차트가 밤을 덮고<br />
                  And the rumors start to climb / 소문은 파도처럼 밀려와도<br />
                  SHA-256 still keeps / SHA-256, 블록의 지문은<br />
                  A fingerprint of every time / 모든 순간의 흔적을 간직해요
                </p>
                <p className="font-mono text-amber-300 font-bold pt-1">[Chorus · Full Choir]</p>
                <p className="text-slate-200">
                  Don&apos;t you worry, Bitcoin / 비트코인 걱정 말아요<br />
                  We will mend it, hand in hand / 우리가 손을 맞잡고 고쳐 갈게요<br />
                  When the quantum morning comes / 양자의 새벽이 찾아온대도<br />
                  We&apos;ll build a stronger place to stand / 더 단단한 터전을 세울 거예요<br />
                  Block by block and heart to heart · We&apos;ll keep the signal alive
                </p>
              </div>
              <div className="space-y-3">
                <p className="font-mono text-amber-300 font-bold">[Verse 2 · Lattice &amp; Hashes]</p>
                <p className="text-slate-200">
                  The elliptic curve we sign with / 오늘 우리가 서명하는 타원곡선 암호도<br />
                  Will need a successor someday / 언젠가는 뒤를 이을 새 암호가 필요하겠죠<br />
                  Through the lattice, through the hashes / 격자암호와 해시서명의 길을 따라<br />
                  We will test and find the way / 두드리고 시험하며 해답을 찾을 거예요
                </p>
                <p className="font-mono text-amber-300 font-bold pt-1">[Final Chorus · Key Change]</p>
                <p className="text-slate-200">
                  No one king and no one door / 단 한 명의 왕도, 하나의 문지기도 없이<br />
                  We are the keepers, you and I / 깨어 있는 우리가 지키니까요<br />
                  Till the quantum-resistant morning · Together we will stand
                </p>
              </div>
            </div>
          )}

          {/* Official Brand Theme Track: WRISTORY (Suno v6-mini · 3:03) */}
          <div className="border-t border-slate-800 bg-slate-950/50 p-5 sm:p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2 text-[11px] font-mono text-cyan-300">
                  <Music size={12} />
                  <span>{lang === 'ko' ? 'NEW · 공식 브랜드 테마송 · 3:03' : 'NEW · OFFICIAL BRAND THEME · 3:03'}</span>
                </div>
                <h3 className="text-base sm:text-lg font-black text-white tracking-tight">
                  {lang === 'ko'
                    ? 'WRISTORY — 공식 테마송 (Folk-Electronic Duet)'
                    : 'WRISTORY — Official Theme Song (Folk-Electronic Duet)'}
                </h3>
                <p className="text-[11px] text-slate-400">
                  {lang === 'ko'
                    ? '따뜻하고 시네마틱한 포크-일렉트로닉 남녀 듀엣 · yesoklab (Suno Published)'
                    : 'Warm, hopeful cinematic folk-electronic female & male duet · yesoklab (Suno Published)'}
                </p>
              </div>
              <a
                href={WRISTORY_THEME_SHARE}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-lg text-xs font-bold transition-colors flex items-center gap-1 whitespace-nowrap"
              >
                <span>{lang === 'ko' ? 'Suno에서 듣기' : 'Listen on Suno'}</span>
                <ExternalLink size={11} />
              </a>
            </div>
            <div className="rounded-xl overflow-hidden border border-slate-800 bg-[#0b0e14]">
              <iframe
                src={WRISTORY_THEME_EMBED}
                title="WRISTORY — Official Theme Song (Suno)"
                className="w-full h-[152px] border-0 block"
                allow="autoplay; encrypted-media"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Connected Technical Essays & Archive Serialization (Paragraph × Naver Blog × LinkedIn × X) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 text-left">
        <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-300">
                <BookOpen size={13} />
                <span>YESOKLAB ARCHIVE SERIALIZATION</span>
                <span aria-hidden="true">·</span>
                <span className="text-slate-400">Paragraph Primary Hub</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                {lang === 'ko'
                  ? '암호화폐 원류 아카이브 연재 · 멀티채널 연결'
                  : 'Crypto-History Archive Serialization · Multi-Channel'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 max-w-2xl leading-relaxed">
                {lang === 'ko'
                  ? 'Paragraph를 중심으로 네이버 공식 블로그, LinkedIn, X(Twitter) 아티클에 동일한 기술·역사 아카이브를 연결 연재합니다.'
                  : 'Primary long-form technical archives published on Paragraph and synchronized across Naver Blog, LinkedIn, and X Articles.'}
              </p>
            </div>

            {/* 4 Connected Publication Channels */}
            <div className="flex flex-wrap items-center gap-2 shrink-0 text-xs">
              <a
                href={PARAGRAPH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold transition-colors flex items-center gap-1.5 whitespace-nowrap"
              >
                <BookOpen size={12} />
                <span>Paragraph</span>
                <ExternalLink size={11} />
              </a>
              <a
                href={NAVER_BLOG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 rounded-lg font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap"
              >
                <span>{lang === 'ko' ? '공식 블로그' : 'Naver Blog'}</span>
                <ExternalLink size={11} />
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-blue-300 border border-slate-700 rounded-lg font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap"
              >
                <Linkedin size={12} />
                <span>LinkedIn</span>
                <ExternalLink size={11} />
              </a>
              <a
                href={X_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-sky-300 border border-slate-700 rounded-lg font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap"
              >
                <span>X Articles</span>
                <ExternalLink size={11} />
              </a>
            </div>
          </div>

          {/* Serialized Articles List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {archiveEssays.map((essay) => (
              <a
                key={essay.title}
                href={essay.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-cyan-500/40 transition-colors flex flex-col justify-between gap-2 group"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 tabular-nums">
                    <span className="text-cyan-300 font-semibold">{essay.issue}</span>
                    <span>{essay.date}</span>
                  </div>
                  <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                    {essay.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                    {essay.subtitle}
                  </p>
                </div>
                <span className="text-[11px] font-mono text-slate-400 group-hover:text-cyan-300 flex items-center gap-1 pt-1">
                  <span>{lang === 'ko' ? 'Paragraph에서 전문 읽기' : 'Read on Paragraph'}</span>
                  <ArrowUpRight size={11} />
                </span>
              </a>
            ))}
          </div>
          {/* Special Feature & Direct Author/Editorial Contacts */}
          <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <a
              href={PARAGRAPH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-cyan-300 transition-colors flex items-center gap-1.5 font-medium"
            >
              <span className="font-mono text-amber-300">Special:</span>
              <span>YesOkLab Archive 10 Years Before Bitcoin</span>
              <ArrowUpRight size={12} />
            </a>
            <div className="flex flex-wrap items-center gap-3 text-slate-400 font-mono text-[11px]">
              <a href="mailto:yesoklab@gmail.com" className="hover:text-cyan-300 transition-colors flex items-center gap-1">
                <Mail size={11} className="text-cyan-400" />
                <span>yesoklab@gmail.com</span>
              </a>
              <span aria-hidden="true" className="text-slate-700">·</span>
              <a href="mailto:wakk5252@gmail.com" className="hover:text-amber-300 transition-colors flex items-center gap-1">
                <Mail size={11} className="text-amber-400" />
                <span>wakk5252@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Collapsed-by-Default Technical Token Disclosures ($WR & $BRAHMS) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-4 text-left">
        {/* Drawer 1: $WR & $BRAHMS Token Specifications, BaseScan & Asset Downloads */}
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 overflow-hidden">
          <button
            type="button"
            onClick={() => setIsTokenSpecsOpen((prev) => !prev)}
            aria-expanded={isTokenSpecsOpen}
            className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 hover:bg-slate-900/90 transition-colors cursor-pointer text-left"
          >
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <Coins size={15} className="text-cyan-400 shrink-0" />
                <h3 className="text-sm sm:text-base font-bold text-white">
                  {lang === 'ko'
                    ? '온체인 토큰 세부 사양 ($WR · $BRAHMS · $BUSTERS v2) 및 공식 에셋'
                    : 'On-Chain Token Specifications ($WR · $BRAHMS · $BUSTERS v2) & Brand Assets'}
                </h3>
              </div>
              <p className="text-xs text-slate-400 font-mono">
                {lang === 'ko'
                  ? 'Base ($WR · $BRAHMS) 및 NEAR ($BUSTERS v2) 컨트랙트, 탐색기, 스왑 풀 및 에셋이 궁금하신 분은 열어보세요.'
                  : 'Expand for Base ERC-20 ($WR · $BRAHMS) & NEAR NEP-141 ($BUSTERS v2) contracts, explorers, RHEA Swap & Pool #9027.'}
              </p>
            </div>
            <span className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1.5 whitespace-nowrap shrink-0">
              <span>{isTokenSpecsOpen ? (lang === 'ko' ? '접기' : 'Hide') : (lang === 'ko' ? '세부 정보 열기' : 'Expand')}</span>
              <ChevronDown size={14} className={`transition-transform duration-200 ${isTokenSpecsOpen ? 'rotate-180' : ''}`} />
            </span>
          </button>

          {isTokenSpecsOpen && (
            <div className="px-5 sm:px-6 pb-6 pt-4 border-t border-slate-800 space-y-6">
              {/* Token Switcher Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-950 rounded-xl border border-slate-800">
                  <button
                    onClick={() => setSelectedTokenTab('WR')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      selectedTokenTab === 'WR'
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    WRISTORY ($WR)
                  </button>
                  <button
                    onClick={() => setSelectedTokenTab('BRAHMS')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      selectedTokenTab === 'BRAHMS'
                        ? 'bg-amber-500 text-slate-950'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    불암스BRAHMS ($BRAHMS)
                  </button>
                  <button
                    onClick={() => setSelectedTokenTab('BUSTERS')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      selectedTokenTab === 'BUSTERS'
                        ? 'bg-emerald-500 text-slate-950'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Cyber Ghostbuster ($BUSTERS v2)
                  </button>
                </div>
                <span className="text-xs font-mono text-slate-400">
                  {selectedTokenTab === 'BUSTERS'
                    ? 'NEAR Protocol NEP-141 / 145 / 148'
                    : 'Base Mainnet ERC-20 (Chain ID: 8453)'}
                </span>
              </div>

              {/* Token Details Card */}
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 bg-slate-950/70 border border-slate-800 rounded-xl p-5">
                <div className="flex items-start sm:items-center gap-4">
                  <img
                    key={selectedTokenTab}
                    src={currentTokenConfig.image}
                    alt={`${currentTokenConfig.symbol} Official Token Logo`}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 rounded-xl object-cover border border-slate-700 bg-slate-900 shrink-0"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = currentTokenConfig.fallbackImage;
                    }}
                  />
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
                      <span className={`font-semibold ${selectedTokenTab === 'BUSTERS' ? 'text-emerald-300' : 'text-cyan-300'}`}>
                        {selectedTokenTab === 'BUSTERS' ? 'NEP-141 ($BUSTERS v2)' : `ERC-20 ($${currentTokenConfig.symbol})`}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">Decimals: 18</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {selectedTokenTab === 'WR'
                          ? 'Max Supply: 51,169,148'
                          : selectedTokenTab === 'BRAHMS'
                            ? 'Max Supply: 193,906,150'
                            : 'Supply: 999,999,000 (1,000 Audit Burn)'}
                      </span>
                    </div>
                    <h4 className="text-base sm:text-lg font-bold text-white">
                      {selectedTokenTab === 'WR'
                        ? (lang === 'ko' ? 'WRISTORY ($WR) 공식 토큰' : 'Official WRISTORY ($WR) Token')
                        : selectedTokenTab === 'BRAHMS'
                          ? (lang === 'ko' ? '불암스BRAHMS ($BRAHMS) 문화 헌정 토큰' : 'BRAHMS ($BRAHMS) Cultural Tribute Token')
                          : (lang === 'ko' ? 'Cyber Ghostbuster ($BUSTERS v2) 보안 유틸리티 토큰' : 'Cyber Ghostbuster ($BUSTERS v2)')}
                    </h4>
                    {selectedTokenTab === 'BUSTERS' && (
                      <p className="text-xs text-emerald-300/90">
                        {lang === 'ko'
                          ? 'Tier 3 보안 스테이킹 및 AI 에이전트 바운티 풀 지원 · 1,000 BUSTERS 감사 소각 완료'
                          : 'Tier 3 Security Staking & AI Bounty Pool · 1,000 BUSTERS Audit Burn Completed'}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-2">
                      <code className="text-xs font-mono text-[#00ffcc] bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800 select-all break-all">
                        {currentTokenConfig.address}
                      </code>
                      <button
                        onClick={handleCopyContract}
                        className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-md text-xs flex items-center gap-1 cursor-pointer"
                      >
                        {copiedContract ? <Check size={12} className="text-emerald-400" /> : <Share2 size={12} />}
                        <span>{copiedContract ? (lang === 'ko' ? '복사됨' : 'Copied') : (lang === 'ko' ? '복사' : 'Copy')}</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {selectedTokenTab === 'BUSTERS' ? (
                    <>
                      <a
                        href={BUSTERS_TOKEN_EXPLORER}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold text-xs flex items-center gap-1.5 whitespace-nowrap"
                      >
                        <ExternalLink size={13} />
                        <span>NearBlocks</span>
                      </a>
                      <a
                        href={BUSTERS_SWAP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold text-xs flex items-center gap-1.5 whitespace-nowrap"
                      >
                        <Coins size={13} />
                        <span>RHEA Swap</span>
                      </a>
                    </>
                  ) : (
                    <>
                      <a
                        href={`https://basescan.org/token/${currentTokenConfig.address}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold text-xs flex items-center gap-1.5 whitespace-nowrap"
                      >
                        <ExternalLink size={13} />
                        <span>BaseScan Explorer</span>
                      </a>
                      {selectedTokenTab === 'WR' && (
                        <a
                          href={UNISWAP_SWAP_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold text-xs flex items-center gap-1.5 whitespace-nowrap"
                        >
                          <Coins size={13} />
                          <span>Uniswap v4</span>
                        </a>
                      )}
                    </>
                  )}
                </div>
              </div>

              {/* Asset Downloads / NEAR Pool & Contracts Row (Inside Drawer Only) */}
              {selectedTokenTab === 'BUSTERS' ? (
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2 border-t border-slate-800/80 text-xs">
                  <div className="flex items-center gap-2 text-slate-400">
                    <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                    <span>
                      {lang === 'ko'
                        ? 'NEAR NEP-141/145/148 유동성 풀 및 검증 컨트랙트'
                        : 'NEAR NEP-141/145/148 liquidity pool & audited smart contracts'}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={BUSTERS_POOL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/35 rounded-lg font-semibold flex items-center gap-1.5"
                    >
                      <span>Pool #9027</span>
                      <ExternalLink size={11} />
                    </a>
                    <a
                      href={NEAR_CONTRACTS_REPO}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg font-semibold flex items-center gap-1.5"
                    >
                      <span>GitHub Contracts</span>
                      <ExternalLink size={11} />
                    </a>
                    <a
                      href={BUSTERS_TOKEN_CONFIG.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg font-semibold flex items-center gap-1.5"
                    >
                      <span>Logo 512 PNG</span>
                      <ExternalLink size={11} />
                    </a>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2 border-t border-slate-800/80 text-xs">
                  <div className="flex items-center gap-2 text-slate-400">
                    <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                    <span>
                      {lang === 'ko'
                        ? 'BaseScan 검증용 공식 로고 및 SVG 에셋'
                        : 'Official PNG (256x256) and BaseScan SVG (32x32) assets'}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => forceDownloadFile(
                        selectedTokenTab === 'WR' ? '/assets/tokens/wr_logo_256.png' : '/assets/tokens/brahms_logo_256.png',
                        `${selectedTokenTab.toLowerCase()}_logo_256.png`
                      )}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download size={12} className="text-amber-400" />
                      <span>{selectedTokenTab} 256 PNG</span>
                    </button>
                    <button
                      onClick={() => forceDownloadFile(
                        selectedTokenTab === 'WR' ? '/assets/tokens/wr_icon_32.svg' : '/assets/tokens/brahms_icon_32.svg',
                        `${selectedTokenTab.toLowerCase()}_icon_32.svg`
                      )}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download size={12} className="text-cyan-400" />
                      <span>{selectedTokenTab} 32 SVG</span>
                    </button>
                  </div>
                </div>
              )}

              {/* BRAHMS Cultural Tribute & Tokenomics Reference (Inside Drawer Only) */}
              <div className="pt-4 border-t border-slate-800/80 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-white flex items-center gap-2">
                      <Heart size={14} className="text-cyan-400" />
                      <span>불암스BRAHMS ($BRAHMS) — Digital Heritage & Memorial Initiative</span>
                    </h4>
                    <p className="text-xs text-slate-400 mt-1">
                      {lang === 'ko'
                        ? '배우 최불암 선생의 예술혼과 아동 복지 철학을 기리며 차세대 예술가 지원을 기록하는 비영리 문화 헌정 프로젝트입니다.'
                        : 'Non-profit cultural memorial initiative honoring actor Choi Bool-am and supporting youth creators and child welfare on Base.'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => forceDownloadFile('/BRAHMS_Whitepaper_v1.0.pdf', 'BRAHMS_Whitepaper_v1.0.pdf')}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <FileText size={12} className="text-rose-400" />
                      <span>BRAHMS 백서 (PDF)</span>
                    </button>
                    <button
                      onClick={() => forceDownloadFile('/BRAHMS_Whitepaper_v1.0.md', 'BRAHMS_Whitepaper_v1.0.md')}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <span>.md</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-300">
                  <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                    <p className="font-bold text-white">
                      {lang === 'ko' ? '1. 헌정 취지 및 인류애 계승' : '1. Cultural Legacy & Humanism'}
                    </p>
                    <p className="text-slate-400 leading-relaxed">
                      {lang === 'ko'
                        ? '반세기 동안 서민의 애환을 어루만져 온 최불암 선생의 헌신과 40여 년 아동 복지 철학을 온체인에 보존합니다.'
                        : 'Preserves over 50 years of artistic legacy and four decades of child welfare patronage on Base.'}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                    <p className="font-bold text-white">
                      {lang === 'ko' ? '2. 상표권 및 비영리 고지' : '2. Non-Infringement Statement'}
                    </p>
                    <p className="text-slate-400 leading-relaxed">
                      {lang === 'ko'
                        ? '무단 상업적 브랜딩이나 사칭이 아닌, 문화유산의 공익적 영구 보존을 지향하는 순수 커뮤니티 헌정입니다.'
                        : 'Non-profit cultural tribute initiative with zero commercial misrepresentation or infringement.'}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5 tabular-nums">
                    <p className="font-bold text-white">
                      {lang === 'ko' ? '3. 배분 구조 (193,906,150)' : '3. Supply (193,906,150)'}
                    </p>
                    <div className="flex justify-between text-slate-400">
                      <span>{lang === 'ko' ? '문화 아카이브' : 'Heritage Archive'}</span>
                      <span className="font-mono text-slate-200">51.58%</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>{lang === 'ko' ? '복지 & 청년 지원' : 'Welfare & Youth'}</span>
                      <span className="font-mono text-emerald-400">25.00%</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>{lang === 'ko' ? 'Base 유동성/운영' : 'Liquidity & Ops'}</span>
                      <span className="font-mono text-amber-300">23.42%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Drawer 2: Project Leadership, Whitepapers & Official Verification */}
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 overflow-hidden">
          <button
            type="button"
            onClick={() => setIsVerificationOpen((prev) => !prev)}
            aria-expanded={isVerificationOpen}
            className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 hover:bg-slate-900/90 transition-colors cursor-pointer text-left"
          >
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <User size={15} className="text-blue-400 shrink-0" />
                <h3 className="text-sm sm:text-base font-bold text-white">
                  {lang === 'ko'
                    ? 'YesOkLab 리더십 · 백서 다운로드 및 공식 검증 채널'
                    : 'YesOkLab Leadership, Whitepapers & Verification Channels'}
                </h3>
              </div>
              <p className="text-xs text-slate-400 font-mono">
                {lang === 'ko'
                  ? 'Kim Kyung-koo (YesOkLab) · WRISTORY v2.0 백서(PDF/MD) · GitHub · 공식 이메일'
                  : 'Kim Kyung-koo (YesOkLab) · WRISTORY v2.0 Whitepapers · GitHub · Official Contact'}
              </p>
            </div>
            <span className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1.5 whitespace-nowrap shrink-0">
              <span>{isVerificationOpen ? (lang === 'ko' ? '접기' : 'Hide') : (lang === 'ko' ? '세부 정보 열기' : 'Expand')}</span>
              <ChevronDown size={14} className={`transition-transform duration-200 ${isVerificationOpen ? 'rotate-180' : ''}`} />
            </span>
          </button>

          {isVerificationOpen && (
            <div className="px-5 sm:px-6 pb-6 pt-4 border-t border-slate-800 grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-4">
                <div className="flex items-center gap-4">
                  <img
                    src="https://amaranth-legal-sole-30.mypinata.cloud/ipfs/bafkreif6wcjc22dl3e7cd6ofteudzfzqxbjpfw5aoxa3svqwlrm6zwhjdu"
                    alt="Kim Kyung-koo (김경구)"
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 rounded-xl object-cover border border-slate-700 bg-slate-900 shrink-0"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://ipfs.io/ipfs/bafkreif6wcjc22dl3e7cd6ofteudzfzqxbjpfw5aoxa3svqwlrm6zwhjdu';
                    }}
                  />
                  <div>
                    <h4 className="text-base font-bold text-white">
                      {lang === 'ko' ? '김경구 (Kim Kyung-koo · Gyeonggu Kim)' : 'Kim Kyung-koo (Gyeonggu Kim)'}
                    </h4>
                    <p className="text-xs text-cyan-300 font-mono">
                      Founder & Chief Technology Architect · YesOkLab
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {lang === 'ko' ? '대한민국 서울특별시 · 한국방송통신대학교' : 'Seoul, Republic of Korea · Korea National Open Univ.'}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {lang === 'ko'
                    ? 'Base L2 스마트 컨트랙트(ERC-20/721, Uniswap v4 Hook) 및 Tezos 온체인 제너러티브 아트 아키텍트. WRISTORY($WR) 1:1 마이그레이션 포털과 순수 온체인 1-Bit 픽셀·한글 기하학 아카이브를 설계하고 있습니다.'
                    : 'Architect of Base L2 smart contracts and Tezos on-chain generative art, building pure on-chain pixel/Hangul preservation systems and serialized crypto-history archives.'}
                </p>
                <div className="flex flex-wrap gap-2 text-xs pt-2 border-t border-slate-800">
                  <a href={PARAGRAPH_URL} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg text-cyan-300 font-semibold flex items-center gap-1">
                    <span>Paragraph</span><ExternalLink size={10} />
                  </a>
                  <a href={NAVER_BLOG_URL} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg text-emerald-300 font-semibold flex items-center gap-1">
                    <span>{lang === 'ko' ? '네이버 블로그' : 'Naver Blog'}</span><ExternalLink size={10} />
                  </a>
                  <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg text-blue-300 font-semibold flex items-center gap-1">
                    <span>LinkedIn</span><ExternalLink size={10} />
                  </a>
                  <a href={X_URL} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg text-sky-300 font-semibold flex items-center gap-1">
                    <span>X</span><ExternalLink size={10} />
                  </a>
                  <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg text-slate-200 font-semibold flex items-center gap-1">
                    <span>GitHub</span><ExternalLink size={10} />
                  </a>
                </div>
              </div>

              <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center gap-2 text-slate-200 font-bold">
                    <Globe size={14} className="text-cyan-400" />
                    <span>https://www.wristory.co.kr</span>
                  </div>
                  <a href="mailto:yesoklab@gmail.com" className="flex items-center gap-2 text-slate-300 hover:text-cyan-300 font-mono">
                    <Mail size={14} className="text-cyan-400" />
                    <span>yesoklab@gmail.com</span>
                  </a>
                  <a href="mailto:wakk5252@gmail.com" className="flex items-center gap-2 text-slate-300 hover:text-amber-300 font-mono">
                    <Mail size={14} className="text-amber-400" />
                    <span>wakk5252@gmail.com</span>
                  </a>
                </div>
                <div className="space-y-2 pt-3 border-t border-slate-800">
                  <p className="text-[11px] text-slate-400 font-bold">
                    {lang === 'ko' ? '공식 백서 다운로드' : 'Official Whitepapers'}
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button
                      onClick={() => forceDownloadFile('/WRISTORY_Whitepaper_v2.0_Base.pdf', 'WRISTORY_Whitepaper_v2.0_Base.pdf')}
                      className="py-2 px-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Download size={12} />
                      <span>WR PDF</span>
                    </button>
                    <button
                      onClick={() => forceDownloadFile('/WHITEPAPER.md', 'WRISTORY_Whitepaper_v2.0_Base.md')}
                      className="py-2 px-3 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg font-semibold flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <span>WR (.md)</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5. HD Lightbox Modal */}
      {activeModalItem && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="max-w-6xl mx-auto w-full flex items-center justify-between pb-3 border-b border-white/10 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h3 className="text-base sm:text-xl font-bold">{activeModalItem.title}</h3>
              <p className="text-xs text-slate-400 mt-0.5">{activeModalItem.subtitle}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setZoomScale((prev) => Math.max(1, prev - 0.5))}
                className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
                title={t.modal.zoomOut}
              >
                <ZoomOut size={16} />
              </button>
              <span className="text-xs font-mono text-amber-400 font-bold px-1">{Math.round(zoomScale * 100)}%</span>
              <button
                onClick={() => setZoomScale((prev) => Math.min(3, prev + 0.5))}
                className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
                title={t.modal.zoomIn}
              >
                <ZoomIn size={16} />
              </button>
              <button
                onClick={closeLightbox}
                className="p-2 bg-red-600/30 hover:bg-red-600 rounded-lg text-white transition-colors ml-2"
                title={t.modal.close}
              >
                <X size={18} />
              </button>
            </div>
          </div>

          <div
            className="flex-1 max-w-6xl mx-auto w-full flex items-center justify-center overflow-auto my-3 p-2 select-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="relative transition-transform duration-200 origin-center flex items-center justify-center max-w-full max-h-full"
              style={{ transform: `scale(${zoomScale})` }}
            >
              {activeModalItem.mediaType === 'video' ? (
                isInteractiveMode ? (
                  <img
                    src={activeModalItem.poster || activeModalItem.fallbackImage}
                    alt={activeModalItem.title}
                    referrerPolicy="no-referrer"
                    className="max-w-[90vw] max-h-[72vh] object-contain rounded-xl border border-white/10"
                  />
                ) : (
                  <video
                    src={activeModalItem.image}
                    poster={activeModalItem.poster || activeModalItem.fallbackImage}
                    controls
                    autoPlay
                    loop
                    playsInline
                    className="max-w-[90vw] max-h-[72vh] object-contain rounded-xl border border-white/10 bg-black"
                  >
                    <source src={activeModalItem.image} type="video/webm" />
                  </video>
                )
              ) : isInteractiveMode && activeModalItem.liveUrl ? (
                <iframe
                  src={activeModalItem.liveUrl}
                  title={activeModalItem.title}
                  className="w-[88vw] max-w-[920px] h-[72vh] max-h-[680px] border border-cyan-500/30 rounded-xl bg-[#0e171c] shadow-2xl"
                  sandbox="allow-scripts allow-same-origin"
                />
              ) : (
                <img
                  src={activeModalItem.image}
                  alt={activeModalItem.title}
                  referrerPolicy="no-referrer"
                  className="max-w-[90vw] max-h-[72vh] object-contain rounded-xl border border-white/10"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = activeModalItem.fallbackImage;
                  }}
                />
              )}
            </div>
          </div>

          <div
            className="max-w-6xl mx-auto w-full pt-3 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2">
              {activeModalItem.liveUrl && (
                <button
                  onClick={() => setIsInteractiveMode((prev) => !prev)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border cursor-pointer ${
                    isInteractiveMode
                      ? 'bg-cyan-400 text-slate-950 border-cyan-300'
                      : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
                  }`}
                >
                  {isInteractiveMode ? t.modal.staticView : t.modal.interactive}
                </button>
              )}
              <a
                href={activeModalItem.ipfsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-xs font-bold transition-colors flex items-center gap-1"
              >
                <span>{t.modal.ipfsLink}</span>
                <ExternalLink size={12} />
              </a>
            </div>

            <a
              href={activeModalItem.primaryAction.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg text-xs transition-colors flex items-center gap-1"
            >
              <Sparkles size={13} className="text-amber-300" />
              <span>{activeModalItem.primaryAction.label}</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPageView;
