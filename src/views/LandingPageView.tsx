import React, { useState } from 'react';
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
  Music
} from 'lucide-react';
import { translations, Lang } from '../lib/translations';
import {
  WR_TOKEN_CONFIG,
  BRAHMS_TOKEN_CONFIG
} from '../lib/metamask';
import { forceDownloadFile } from '../lib/download';
import { NearNftExhibitionSection } from '../components/NearNftExhibitionSection';
import LiveObjktFeed from '../components/LiveObjktFeed';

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

  const AI_SEC_OBJKT = 'https://objkt.com/tokens/KT1A687BCmwpCLmzFWMRbKKwQGoqZzrgx97y/16';
  const AI_SEC_NEAR = 'https://nearblocks.io/nft-tokens/nft2.wristory.near';
  const AI_SEC_3D_URL = 'https://www.wristory.co.kr/near-security/index.html?token_id=1&hash=0x1443a9f8c2d7e60b112233445566778899aabbccddeeff001122334455667788';
  const BUSTERS_SWAP_URL = 'https://app.rhea.finance/#near|busters2.wristory.near';
  const BUSTERS_POOL_URL = 'https://app.rhea.finance/pool/9027';
  const BUSTERS_TOKEN_EXPLORER = 'https://nearblocks.io/token/busters2.wristory.near';
  const NEAR_CONTRACTS_REPO = 'https://github.com/yesoklab/wristory-near-contracts';

  // Featured Archive (NEAR #2): Bitcoin's Sacred Geometry — secp256k1 #2
  const SECP256K1_LIVE_URL = 'https://ipfs.filebase.io/ipfs/bafkreic5o7psk7ctfp5conusxz7biz6zjzyrpv4umll2jbqpkbk5rho4um?token_id=2&hash=0x7b9e4a1f2c8d3065aa11bb22cc33dd44ee55ff6677889900aabbccddeeff1443';
  const SECP256K1_ZIP_URL = 'https://amaranth-legal-sole-30.mypinata.cloud/ipfs/bafkreifswperexy65hfd4gl2b5yq6ay7a263rybl4qe6bxjkhywsdemucy';
  const SECP256K1_EXPLORER = 'https://explorer.near.org/transactions/q8DYmgYUtcozs9fEqqYYcbWZDGTruYmQqiAH4LmmF3';

  // Featured New Mint #1 (Tezos 1/1 Master × Base Highlight 93 Eds): Nobody's Dog (이름 없는 개)
  const NOBODYS_DOG_GIF = '/nobodys-dog/NobodysDog_cover.gif';
  const NOBODYS_DOG_GIF_FALLBACK = 'https://raw.githubusercontent.com/yesoklab/nobodys-dog/main/NobodysDog_cover.gif';
  const NOBODYS_DOG_OBJKT = 'https://objkt.com/tokens/KT1T73QpdDyWtMEgVyFAbEH7kJ17HdijD8ff/2';
  const NOBODYS_DOG_COLLECTION = 'https://objkt.com/collections/KT1T73QpdDyWtMEgVyFAbEH7kJ17HdijD8ff';
  const NOBODYS_DOG_HIGHLIGHT = 'https://highlight.xyz/mint/8453:0xf6a19fbeab9531f9e9d56aed56870ea53e8f9f57:1';
  const NOBODYS_DOG_BASESCAN = 'https://basescan.org/address/0xf6a19fbeab9531f9e9d56aed56870ea53e8f9f57';
  const NOBODYS_DOG_LIVE_URL = '/nobodys-dog/index.html';
  const NOBODYS_DOG_GITHUB = 'https://github.com/yesoklab/nobodys-dog';

  // Featured New Mint #2: Portrait of King Sejong in Najeon Lacquer V2 (Base ERC-721 × Tezos V1 SOVREIGN Provenance)
  const SEJONG_NAJEON_GIF = 'https://amaranth-legal-sole-30.mypinata.cloud/ipfs/bafybeifri5hcfj54quxqle5rfaejovwu6swu2mnpfasi3upnzkxuvjgyli';
  const SEJONG_NAJEON_GIF_FALLBACK = 'https://ipfs.io/ipfs/bafybeifri5hcfj54quxqle5rfaejovwu6swu2mnpfasi3upnzkxuvjgyli';
  const SEJONG_NAJEON_V2_HIGHLIGHT = 'https://highlight.xyz/mint/01a29422-6abd-76aa-a98f-3628cbb94090';
  const SEJONG_NAJEON_V2_OPENSEA = 'https://opensea.io/item/base/0xafef4b99c11630f07fbbe5aff33022f3ca5888ec/2';
  const SEJONG_NAJEON_V2_BASESCAN = 'https://basescan.org/address/0xafef4b99c11630f07fbbe5aff33022f3ca5888ec';
  const SEJONG_NAJEON_OBJKT = 'https://objkt.com/tokens/KT1FYCpBuouzkRScrs265RsNDJS4PehNm7Bz/293';
  const SEJONG_NAJEON_GALLERY = 'https://objkt.com/galleries/sovreign';
  const SEJONG_NAJEON_EXHIBITION = 'https://objkt.com/exhibitions/permanent-collection-31549765';

  // Featured New Mint #1 (WRISTORY: NAJEON HERITAGE): Yulgok Yi I in Najeon Lacquer
  const YULGOK_GIF = 'https://amaranth-legal-sole-30.mypinata.cloud/ipfs/bafybeic6l6l55fgeqmheoeujdxnnl3e32kmjhzqicgw4pl3xxuikcrujbi';
  const YULGOK_GIF_FALLBACK = 'https://ipfs.io/ipfs/bafybeic6l6l55fgeqmheoeujdxnnl3e32kmjhzqicgw4pl3xxuikcrujbi';
  const YULGOK_OBJKT = 'https://objkt.com/tokens/KT1PoP5xeocC2tL5ZwGzyGD7eUnK7Qf4t1hq/0';
  const YULGOK_COLLECTION = 'https://objkt.com/collections/KT1PoP5xeocC2tL5ZwGzyGD7eUnK7Qf4t1hq';

  // Featured New Mint #2 (WRISTORY: CHARACTERS OF HERITAGE): An Jung-geun Calligraphy Portrait
  const AHN_CAL_GIF = 'https://amaranth-legal-sole-30.mypinata.cloud/ipfs/bafybeie6jlupjxfkkl2qn5x72ouz7q6lrhw7bc2ogk4uxmpvff5i4ppcwq';
  const AHN_CAL_GIF_FALLBACK = 'https://ipfs.io/ipfs/bafybeie6jlupjxfkkl2qn5x72ouz7q6lrhw7bc2ogk4uxmpvff5i4ppcwq';
  const AHN_CAL_OBJKT = 'https://objkt.com/tokens/KT1EJaThBtQm1MaAMU3TfT6aXQA5AGbCVfqE/3';
  const CHARACTERS_COLLECTION = 'https://objkt.com/collections/KT1EJaThBtQm1MaAMU3TfT6aXQA5AGbCVfqE';

  // Featured New Mint #3 (WRISTORY: CHARACTERS OF HERITAGE): Ernest Bethell (Daehan Maeil Sinbo)
  const BETHELL_GIF = 'https://amaranth-legal-sole-30.mypinata.cloud/ipfs/bafybeid4h7nf4vbejr3yv2xy26wnt3dyoetfl24bw2csfoft674uiocqga';
  const BETHELL_GIF_FALLBACK = 'https://ipfs.io/ipfs/bafybeid4h7nf4vbejr3yv2xy26wnt3dyoetfl24bw2csfoft674uiocqga';
  const BETHELL_OBJKT = 'https://objkt.com/tokens/KT1EJaThBtQm1MaAMU3TfT6aXQA5AGbCVfqE/4';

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

  // Prior Curated Collections (Direct Marketplace Index)
  const archiveCollections = [
    {
      id: 'secp256k1',
      chain: 'NEAR Mainnet',
      title: lang === 'ko' ? "비트코인의 신성 기하학 — secp256k1 #2" : "Bitcoin's Sacred Geometry — secp256k1 #2",
      spec: lang === 'ko' ? '타원곡선 y² = x³ + 7 · 실시간 스칼라 점 덧셈 (Q = 12P) · 1/1' : 'Elliptic Curve y² = x³ + 7 · Point Addition Q = 12P · 1/1',
      links: [
        { label: 'Launch Live', url: SECP256K1_LIVE_URL },
        { label: 'NEAR TX', url: SECP256K1_EXPLORER },
        { label: 'Archive ZIP', url: SECP256K1_ZIP_URL }
      ]
    },
    {
      id: 'ai-security',
      chain: 'Tezos · NEAR',
      title: lang === 'ko' ? 'WRISTORY AI Agent 3D Security Architecture #1' : 'WRISTORY AI Agent 3D Security Architecture #1',
      spec: lang === 'ko' ? 'SOVEREIGN INTENT — 3D WebGL Zero-Trust 보안 파이프라인' : 'SOVEREIGN INTENT — 3D WebGL Zero-Trust Pipeline',
      links: [
        { label: '3D WebGL', url: AI_SEC_3D_URL },
        { label: 'Objkt (#16)', url: AI_SEC_OBJKT },
        { label: 'NEAR NFT', url: AI_SEC_NEAR }
      ]
    },
    {
      id: 'hangul-clock',
      chain: 'Base ERC-721',
      title: 'HANGUL CLOCK (1446)',
      spec: lang === 'ko' ? '1446 훈민정음 6음절 라이브 제너러티브 시계 · Highlight' : '1446 Hunminjeongeum Six-Syllable Live Timepiece',
      links: [
        { label: 'Highlight Mint', url: 'https://highlight.xyz/mint/01a255ee-238e-70ff-bc08-7e3be1f70374' },
        { label: 'GIF IPFS', url: 'https://amaranth-legal-sole-30.mypinata.cloud/ipfs/bafybeih2onvakpdguscvaufzlevehdymnr3eodyzkdmnpwdovca4vra3lq' }
      ]
    },
    {
      id: 'ahn',
      chain: 'Base · Tezos',
      title: lang === 'ko' ? '하얼빈의 메아리: 안중근 의사 (1909.10.26) — 1-Bit 픽셀아트' : 'Echoes of Harbin: Ahn Jung-geun (1909.10.26) — 1-Bit Pixel Art',
      spec: lang === 'ko' ? '240×320 순수 온체인 1-비트 비트맵 · 64프레임 심리스 루프' : 'Pure On-Chain 240×320 1-Bit Bitmap · 64-Frame Seamless Loop',
      links: [
        { label: 'OpenSea (Base #1)', url: 'https://opensea.io/item/base/0x7fd83bf061878f7c8c1b07dbae14ce639f3dce43/1' },
        { label: 'Objkt (#46)', url: 'https://objkt.com/tokens/KT1BaZFPGsSfqe1wiz6MUKHKzWdZ3A7emLXR/46' },
        { label: 'GIF IPFS', url: 'https://amaranth-legal-sole-30.mypinata.cloud/ipfs/bafkreictf5iv6wmhkd556sbfpqvqa4fipq63zslnok3iylv2ryvuokuvwe' }
      ]
    },
    {
      id: 'homeland',
      chain: 'Base · Tezos',
      title: lang === 'ko' ? '조국아 울지 마라 (Do Not Cry, Homeland)' : 'Do Not Cry, Homeland (조국아 울지 마라)',
      spec: lang === 'ko' ? '3D 기념우표 공익 아트 · 수익 100% 굿네이버스 기증' : '3D Charity Stamp · 100% Donated to Good Neighbors',
      links: [
        { label: 'OpenSea', url: 'https://opensea.io/collection/do-not-cry-homeland-2026/overview' },
        { label: 'Objkt (#43)', url: 'https://objkt.com/tokens/KT1BaZFPGsSfqe1wiz6MUKHKzWdZ3A7emLXR/43' },
        { label: 'Good Neighbors', url: 'https://www.goodneighbors.kr/campaign/diaspora24a' }
      ]
    },
    {
      id: 'hunmin',
      chain: 'Tezos FA2',
      title: lang === 'ko' ? 'SOUND ALIGNMENT v2 — 훈민정음: 소리의 기하학' : 'SOUND ALIGNMENT v2 — Geometry of Hunminjeongeum',
      spec: lang === 'ko' ? '1446 해례본 3단계 형태 진화 알고리즘 · 14 Editions' : '1446 Haerye Three-Stage Algorithm · 14 Editions',
      links: [
        { label: 'Objkt (#45)', url: 'https://objkt.com/tokens/KT1BaZFPGsSfqe1wiz6MUKHKzWdZ3A7emLXR/45' },
        { label: 'IPFS Master', url: 'https://amaranth-legal-sole-30.mypinata.cloud/ipfs/bafybeiax5f365c2roqeyyvpuxxlt2zjp27e445oldekyte2gy7aec6keau' }
      ]
    },
    {
      id: 'buckwheat',
      chain: 'Base L2',
      title: lang === 'ko' ? '이효석 — 메밀꽃 필 무렵' : 'Lee Hyo-seok — When Buckwheat Flowers Bloom',
      spec: lang === 'ko' ? 'Perlin Noise 결정론적 문학 제너러티브 아트' : 'Deterministic Literary Generative Flow Fields',
      links: [
        { label: 'Highlight', url: 'https://highlight.xyz/mint/01a09a4c-618c-77a8-9065-0604b9428efa' },
        { label: 'OpenSea', url: 'https://opensea.io/collection/wristory-moonlit-heritage' },
        { label: 'Zora', url: 'https://zora.co/coin/base:0x5ea3b56bad0b76ad6d9855581ff15e66afdce993?referrer=0x58346be51802b17a3c5bb110df14f5487a92dbd6' }
      ]
    },
    {
      id: 'pizza',
      chain: 'Tezos FA2',
      title: lang === 'ko' ? '비트코인 피자 — Bitcoin Pizza Day' : 'Bitcoin Pizza — 10,000 BTC Heritage',
      spec: lang === 'ko' ? '2010.05.22 최초 실물 거래 온체인 아카이브' : 'May 22, 2010 Historic Transaction Archive',
      links: [
        { label: 'Objkt Collection', url: 'https://objkt.com/collections/KT1JxExPQijKy3jQdE1pHJXxoeyjHtXB3uxq' }
      ]
    }
  ];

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

  // Spotlight Switcher & Collapsed-by-Default Disclosures
  const [selectedMintTab, setSelectedMintTab] = useState<'YULGOK_NAJEON' | 'AHN_CALLIGRAPHY' | 'ERNEST_BETHELL' | 'NOBODYS_DOG' | 'SEJONG_NAJEON'>('YULGOK_NAJEON');
  const [isLyricsOpen, setIsLyricsOpen] = useState<boolean>(false);
  const [isTokenSpecsOpen, setIsTokenSpecsOpen] = useState<boolean>(false);
  const [isVerificationOpen, setIsVerificationOpen] = useState<boolean>(false);
  const [selectedTokenTab, setSelectedTokenTab] = useState<'WR' | 'BRAHMS' | 'BUSTERS'>('WR');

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
      {/* 1. Latest Minting Spotlight — Immediately Visible Above the Fold */}
      <section id="latest-mint" className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 sm:pt-7 space-y-5 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="text-left space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-amber-300">
              <span>{t.dualSection.badge}</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-300">Dec 26–27, 2026</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {lang === 'ko' ? '최신 민팅 스포트라이트 · Objkt 실시간 연동' : 'Latest On-Chain Mints · Live on Objkt'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              {lang === 'ko'
                ? '율곡 이이 나전칠기, 안중근 유묵 초상, 어니스트 베델 헌정작을 최상단에 배치했으며 아래에서 Objkt 신설 컬렉션·신작이 자동 업데이트됩니다.'
                : 'Yulgok Yi I, An Jung-geun, and Ernest Bethell lead the portal above the fold, followed by automatic live Objkt collection & mint sync.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 self-start sm:self-end">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-900 rounded-xl border border-slate-800">
              <button
                type="button"
                onClick={() => setSelectedMintTab('YULGOK_NAJEON')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  selectedMintTab === 'YULGOK_NAJEON'
                    ? 'bg-amber-400 text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                01 · Yulgok Yi I
              </button>
              <button
                type="button"
                onClick={() => setSelectedMintTab('AHN_CALLIGRAPHY')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  selectedMintTab === 'AHN_CALLIGRAPHY'
                    ? 'bg-cyan-400 text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                02 · An Jung-geun
              </button>
              <button
                type="button"
                onClick={() => setSelectedMintTab('ERNEST_BETHELL')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  selectedMintTab === 'ERNEST_BETHELL'
                    ? 'bg-rose-500 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                03 · Ernest Bethell
              </button>
              <button
                type="button"
                onClick={() => setSelectedMintTab('NOBODYS_DOG')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  selectedMintTab === 'NOBODYS_DOG'
                    ? 'bg-emerald-500 text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                04 · Nobody’s Dog
              </button>
              <button
                type="button"
                onClick={() => setSelectedMintTab('SEJONG_NAJEON')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  selectedMintTab === 'SEJONG_NAJEON'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                05 · King Sejong V2
              </button>
            </div>
            <button
              onClick={() => onNavigate('COLLECTIONS')}
              className="text-xs font-bold text-cyan-300 hover:text-cyan-200 flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer ml-1"
            >
              <Layers size={13} />
              <span>{lang === 'ko' ? '전체 아카이브 (13작품)' : 'Full Archive (13 Works)'}</span>
              <ArrowUpRight size={13} />
            </button>
          </div>
        </div>

        {/* Focused Showcase: Selected New Mint */}
        {selectedMintTab === 'YULGOK_NAJEON' ? (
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
                    <span className="font-mono text-amber-300">NAJEON HERITAGE · ~14,000 SHELLS · 1575</span>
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
                    <span className="text-amber-300 font-semibold">WRISTORY: NAJEON HERITAGE</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-300 font-semibold">Tezos FA2 #0 (1 / 1)</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-cyan-300 font-semibold">Dec 27, 2026</span>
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
        ) : selectedMintTab === 'AHN_CALLIGRAPHY' ? (
          <article className="rounded-2xl bg-slate-900/80 border border-cyan-500/40 p-5 sm:p-8 text-left">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between gap-3">
                <div
                  onClick={() => openLightbox(
                    'ahnCalligraphy',
                    t.artworks.ahnCalligraphy.title,
                    t.artworks.ahnCalligraphy.subtitle,
                    AHN_CAL_GIF,
                    AHN_CAL_GIF_FALLBACK,
                    t.artworks.ahnCalligraphy.objktBtn,
                    AHN_CAL_OBJKT
                  )}
                  className="relative aspect-[16/11] w-full rounded-xl bg-black overflow-hidden border border-cyan-500/35 cursor-pointer group"
                  title={lang === 'ko' ? '클릭하여 확대 보기' : 'Click to inspect in HD'}
                >
                  <img
                    src={AHN_CAL_GIF}
                    alt={t.artworks.ahnCalligraphy.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain bg-black"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = AHN_CAL_GIF_FALLBACK;
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-center justify-between text-xs">
                    <span className="font-mono text-cyan-300">CHARACTERS OF HERITAGE · CALLIGRAPHY · 1910</span>
                    <span className="inline-flex items-center gap-1 text-white font-semibold bg-black/70 px-2.5 py-1 rounded-md border border-white/15">
                      <Maximize2 size={12} className="text-cyan-400" />
                      <span>HD</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
                    <span className="text-cyan-300 font-semibold">WRISTORY: CHARACTERS OF HERITAGE</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-300 font-semibold">Tezos FA2 #3 (1 / 1)</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-amber-300 font-semibold">Dec 26, 2026</span>
                  </div>

                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-snug">
                      {t.artworks.ahnCalligraphy.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
                      {t.artworks.ahnCalligraphy.subtitle}
                    </p>
                  </div>

                  <blockquote className="bg-slate-950/70 border border-cyan-500/25 p-4 rounded-xl text-xs sm:text-sm text-cyan-200/95 italic leading-relaxed">
                    {t.artworks.ahnCalligraphy.quote}
                  </blockquote>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {t.artworks.ahnCalligraphy.desc}
                  </p>

                  <div className="grid grid-cols-1 gap-2 text-xs font-mono text-slate-300 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80 tabular-nums">
                    <div className="truncate">{t.artworks.ahnCalligraphy.detail1}</div>
                    <div className="truncate">{t.artworks.ahnCalligraphy.detail2}</div>
                  </div>
                </div>

                <div className="space-y-2.5 pt-4 border-t border-slate-800">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={AHN_CAL_OBJKT}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 px-4 bg-cyan-400 hover:bg-cyan-300 text-slate-950 rounded-xl text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      <Sparkles size={14} />
                      <span>{t.artworks.ahnCalligraphy.objktBtn}</span>
                      <ArrowUpRight size={14} />
                    </a>
                    <a
                      href={CHARACTERS_COLLECTION}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 px-4 bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-500/35 rounded-xl text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      <span>{t.artworks.ahnCalligraphy.collectionBtn}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <a
                      href={AHN_CAL_GIF}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-semibold transition-colors border border-slate-700 flex items-center gap-1.5"
                    >
                      <span>{t.artworks.ahnCalligraphy.ipfsBtn}</span>
                      <ExternalLink size={11} />
                    </a>
                    <button
                      onClick={() => openLightbox(
                        'ahnCalligraphy',
                        t.artworks.ahnCalligraphy.title,
                        t.artworks.ahnCalligraphy.subtitle,
                        AHN_CAL_GIF,
                        AHN_CAL_GIF_FALLBACK,
                        t.artworks.ahnCalligraphy.objktBtn,
                        AHN_CAL_OBJKT
                      )}
                      className="py-2 px-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-semibold transition-colors border border-slate-700 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Maximize2 size={11} className="text-cyan-400" />
                      <span>{t.modal.hdView}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ) : selectedMintTab === 'ERNEST_BETHELL' ? (
          <article className="rounded-2xl bg-slate-900/80 border border-rose-500/40 p-5 sm:p-8 text-left">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between gap-3">
                <div
                  onClick={() => openLightbox(
                    'ernestBethell',
                    t.artworks.ernestBethell.title,
                    t.artworks.ernestBethell.subtitle,
                    BETHELL_GIF,
                    BETHELL_GIF_FALLBACK,
                    t.artworks.ernestBethell.objktBtn,
                    BETHELL_OBJKT
                  )}
                  className="relative aspect-[16/11] w-full rounded-xl bg-black overflow-hidden border border-rose-500/35 cursor-pointer group"
                  title={lang === 'ko' ? '클릭하여 확대 보기' : 'Click to inspect in HD'}
                >
                  <img
                    src={BETHELL_GIF}
                    alt={t.artworks.ernestBethell.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain bg-black"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = BETHELL_GIF_FALLBACK;
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-center justify-between text-xs">
                    <span className="font-mono text-rose-300">DAEHAN MAEIL SINBO · 1904 · TRIBUTE 1/1</span>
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
                    <span className="text-rose-300 font-semibold">NOT FOR SALE · DEDICATED TRIBUTE</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-300 font-semibold">Tezos FA2 #4 (1 / 1)</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-amber-300 font-semibold">Dec 27, 2026</span>
                  </div>

                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-snug">
                      {t.artworks.ernestBethell.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
                      {t.artworks.ernestBethell.subtitle}
                    </p>
                  </div>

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
                </div>

                <div className="space-y-2.5 pt-4 border-t border-slate-800">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={BETHELL_OBJKT}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 px-4 bg-rose-500 hover:bg-rose-400 text-white rounded-xl text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      <Sparkles size={14} />
                      <span>{t.artworks.ernestBethell.objktBtn}</span>
                      <ArrowUpRight size={14} />
                    </a>
                    <a
                      href={CHARACTERS_COLLECTION}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 px-4 bg-slate-800 hover:bg-slate-700 text-rose-300 border border-rose-500/35 rounded-xl text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      <span>{t.artworks.ernestBethell.collectionBtn}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <a
                      href={BETHELL_GIF}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-semibold transition-colors border border-slate-700 flex items-center gap-1.5"
                    >
                      <span>{t.artworks.ernestBethell.ipfsBtn}</span>
                      <ExternalLink size={11} />
                    </a>
                    <button
                      onClick={() => openLightbox(
                        'ernestBethell',
                        t.artworks.ernestBethell.title,
                        t.artworks.ernestBethell.subtitle,
                        BETHELL_GIF,
                        BETHELL_GIF_FALLBACK,
                        t.artworks.ernestBethell.objktBtn,
                        BETHELL_OBJKT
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
        ) : selectedMintTab === 'NOBODYS_DOG' ? (
          <article className="rounded-2xl bg-slate-900/80 border border-cyan-500/35 p-5 sm:p-8 text-left">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between gap-3">
                <div
                  onClick={() => openLightbox(
                    'nobodysDog',
                    t.artworks.nobodysDog.title,
                    t.artworks.nobodysDog.subtitle,
                    NOBODYS_DOG_GIF,
                    NOBODYS_DOG_GIF_FALLBACK,
                    t.artworks.nobodysDog.objktBtn,
                    NOBODYS_DOG_OBJKT,
                    'image',
                    undefined,
                    NOBODYS_DOG_LIVE_URL
                  )}
                  className="relative aspect-[16/11] w-full rounded-xl bg-[#0e171c] overflow-hidden border border-cyan-500/30 cursor-pointer group"
                  title={lang === 'ko' ? '클릭하여 확대 및 라이브 인터랙티브 실행' : 'Click to inspect in HD or launch live'}
                >
                  <img
                    src={NOBODYS_DOG_GIF}
                    alt={t.artworks.nobodysDog.title}
                    className="w-full h-full object-contain bg-[#0e171c]"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = NOBODYS_DOG_GIF_FALLBACK;
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-center justify-between text-xs">
                    <span className="font-mono text-cyan-300">4 CHAPTERS · SHA-256 COMMIT-REVEAL · ZERO NETWORK</span>
                    <span className="inline-flex items-center gap-1 text-white font-semibold bg-black/70 px-2.5 py-1 rounded-md border border-white/15">
                      <Maximize2 size={12} className="text-cyan-400" />
                      <span>HD / LIVE</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
                    <span className="text-cyan-300 font-semibold">TEZOS 1/1 (300 XTZ)</span>
                    <span aria-hidden="true">×</span>
                    <span className="text-emerald-300 font-semibold">BASE ERC-1155 (93 EDS · 0.0027 ETH)</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-amber-300 font-semibold">Opens 2027-01-03</span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-snug">
                      {t.artworks.nobodysDog.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
                      {t.artworks.nobodysDog.subtitle}
                    </p>
                  </div>

                  <blockquote className="bg-slate-950/70 border border-cyan-500/25 p-4 rounded-xl text-xs sm:text-sm text-cyan-200/95 italic leading-relaxed">
                    {t.artworks.nobodysDog.quote}
                  </blockquote>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {t.artworks.nobodysDog.desc}
                  </p>

                  <div className="grid grid-cols-1 gap-2 text-xs font-mono text-slate-300 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80 tabular-nums">
                    <div className="truncate">{t.artworks.nobodysDog.detail1}</div>
                    <div className="truncate">{t.artworks.nobodysDog.detail2}</div>
                  </div>
                </div>

                <div className="space-y-2.5 pt-4 border-t border-slate-800">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={NOBODYS_DOG_OBJKT}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 px-4 bg-cyan-400 hover:bg-cyan-300 text-slate-950 rounded-xl text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      <Sparkles size={14} />
                      <span>{t.artworks.nobodysDog.objktBtn}</span>
                      <ArrowUpRight size={14} />
                    </a>
                    <a
                      href={NOBODYS_DOG_HIGHLIGHT}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      <span>{t.artworks.nobodysDog.highlightBtn}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <a
                      href={NOBODYS_DOG_LIVE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3.5 bg-cyan-950/60 hover:bg-cyan-900/70 text-cyan-200 rounded-lg font-semibold transition-colors border border-cyan-500/40 flex items-center gap-1.5"
                    >
                      <span>{t.artworks.nobodysDog.liveBtn}</span>
                      <ExternalLink size={11} />
                    </a>
                    <a
                      href={NOBODYS_DOG_COLLECTION}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-semibold transition-colors border border-slate-700 flex items-center gap-1.5"
                    >
                      <span>{t.artworks.nobodysDog.collectionBtn}</span>
                      <ExternalLink size={11} />
                    </a>
                    <a
                      href={NOBODYS_DOG_BASESCAN}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3.5 bg-slate-800 hover:bg-slate-700 text-emerald-300 rounded-lg font-semibold transition-colors border border-emerald-500/35 flex items-center gap-1.5"
                    >
                      <span>BaseScan</span>
                      <ExternalLink size={11} />
                    </a>
                    <a
                      href={NOBODYS_DOG_GITHUB}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-semibold transition-colors border border-slate-700 flex items-center gap-1.5"
                    >
                      <span>{t.artworks.nobodysDog.githubBtn}</span>
                      <ExternalLink size={11} />
                    </a>
                    <button
                      onClick={() => openLightbox(
                        'nobodysDog',
                        t.artworks.nobodysDog.title,
                        t.artworks.nobodysDog.subtitle,
                        NOBODYS_DOG_GIF,
                        NOBODYS_DOG_GIF_FALLBACK,
                        t.artworks.nobodysDog.objktBtn,
                        NOBODYS_DOG_OBJKT,
                        'image',
                        undefined,
                        NOBODYS_DOG_LIVE_URL
                      )}
                      className="py-2 px-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-semibold transition-colors border border-slate-700 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Maximize2 size={11} className="text-cyan-400" />
                      <span>{t.modal.interactive}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ) : selectedMintTab === 'SEJONG_NAJEON' ? (
          <article className="rounded-2xl bg-slate-900/80 border border-amber-500/35 p-5 sm:p-8 text-left">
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
                  className="relative aspect-[16/11] w-full rounded-xl bg-black overflow-hidden border border-amber-500/30 cursor-pointer group"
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
                    <span className="font-mono text-amber-300">BASE ERC-721 · NAJEON CHILGI · 1446 · V2</span>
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
                    <span className="text-amber-300 font-semibold">BASE ERC-721 (V2)</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-300 font-semibold">14 EDS · 0.003 ETH · 10%</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-cyan-300 font-semibold">Dec 2026</span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-snug">
                      {t.artworks.sejongNajeon.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
                      {t.artworks.sejongNajeon.subtitle}
                    </p>
                  </div>

                  <blockquote className="bg-slate-950/70 border border-amber-500/25 p-4 rounded-xl text-xs sm:text-sm text-amber-200/95 italic leading-relaxed">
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
                      className="py-3 px-4 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      <Sparkles size={14} />
                      <span>{t.artworks.sejongNajeon.highlightBtn}</span>
                      <ArrowUpRight size={14} />
                    </a>
                    <a
                      href={SEJONG_NAJEON_V2_OPENSEA}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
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
                      className="py-2 px-3.5 bg-slate-800 hover:bg-slate-700 text-amber-200 rounded-lg font-semibold transition-colors border border-slate-700 flex items-center gap-1.5"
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
                    <a
                      href={SEJONG_NAJEON_GIF}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-semibold transition-colors border border-slate-700 flex items-center gap-1.5"
                    >
                      <span>{t.artworks.sejongNajeon.ipfsBtn}</span>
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
                      <Maximize2 size={11} className="text-amber-400" />
                      <span>{t.modal.hdView}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ) : null}

        {/* Live Objkt Auto-Sync (Collections & Newly Minted Artworks) */}
        <LiveObjktFeed lang={lang} />

        {/* Compact WRISTORY Identity & Multi-Chain Metrics Strip (below live artworks) */}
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
                  <div className="text-xs sm:text-sm font-bold text-amber-300">Base · Tezos · NEAR</div>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800/80">
                  <div className="text-[11px] text-slate-400">Curated</div>
                  <div className="text-xs sm:text-sm font-bold text-white">13+ Works</div>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800/80">
                  <div className="text-[11px] text-slate-400">Objkt Sync</div>
                  <div className="text-xs sm:text-sm font-bold text-emerald-300">Auto Live</div>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800/80">
                  <div className="text-[11px] text-slate-400">Archive</div>
                  <div className="text-xs sm:text-sm font-bold text-cyan-300">IPFS Pinata</div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('COLLECTIONS')}
                  className="py-2 px-4 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Layers size={13} className="text-cyan-300" />
                  <span>{lang === 'ko' ? '전체 아카이브 열기' : 'Browse Archive'}</span>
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

        {/* NEAR Protocol Interactive NFT Exhibition (Token #2 secp256k1 & Token #1 AI Security) */}
        <NearNftExhibitionSection lang={lang} />

        {/* Compact External Marketplace Directory for Previous Collections */}
        <div className="rounded-2xl bg-slate-900/50 border border-slate-800/90 divide-y divide-slate-800/80 text-left">
          <div className="px-5 py-3.5 flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-300">
              {lang === 'ko' ? '기존 온체인 컬렉션 바로 연결 (External Collections Index)' : 'On-Chain Collections Directory'}
            </span>
            <button
              onClick={() => onNavigate('COLLECTIONS')}
              className="text-xs text-cyan-300 hover:underline font-semibold cursor-pointer"
            >
              {lang === 'ko' ? '갤러리 뷰 →' : 'Gallery View →'}
            </button>
          </div>
          {archiveCollections.map((col) => (
            <div
              key={col.id}
              className="px-5 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-2.5 hover:bg-slate-900/80 transition-colors"
            >
              <div className="space-y-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono text-cyan-400">{col.chain}</span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <h4 className="text-sm font-bold text-white">{col.title}</h4>
                </div>
                <p className="text-xs text-slate-400">{col.spec}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {col.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1 whitespace-nowrap"
                  >
                    <span>{link.label}</span>
                    <ExternalLink size={11} className="text-slate-400" />
                  </a>
                ))}
              </div>
            </div>
          ))}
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
