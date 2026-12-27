export type Lang = 'ko' | 'en';

export interface TranslationDictionary {
  nav: {
    home: string;
    gallery: string;
    migration: string;
    whitepaper: string;
    research: string;
    wallet: string;
    guide: string;
    admin: string;
  };
  hero: {
    tagline: string;
    title: string;
    subtitle: string;
    description: string;
    exploreMasterpieces: string;
    viewOpenSea: string;
    swapUniswap: string;
  };
  metrics: {
    chains: string;
    chainsVal: string;
    masterpieces: string;
    masterpiecesVal: string;
    curation: string;
    curationVal: string;
    storage: string;
    storageVal: string;
  };
  dualSection: {
    badge: string;
    title: string;
    subtitle: string;
    baseChain: string;
    tezosChain: string;
  };
  artworks: {
    homeland: {
      title: string;
      subtitle: string;
      chainBadge: string;
      quote: string;
      desc: string;
      impactNote: string;
      controlsNote: string;
      detail1: string;
      detail2: string;
      openseaBtn: string;
      goodNeighborsBtn: string;
      objktBtn: string;
      ipfsBtn: string;
    };
    buckwheat: {
      title: string;
      subtitle: string;
      chainBadge: string;
      quote: string;
      desc: string;
      detail1: string;
      detail2: string;
      mintBtn: string;
      openseaBtn: string;
      zoraBtn: string;
      ipfsBtn: string;
    };
    hunmin: {
      title: string;
      subtitle: string;
      chainBadge: string;
      quote: string;
      desc: string;
      detail1: string;
      detail2: string;
      objktBtn: string;
      ipfsBtn: string;
    };
    ahn: {
      title: string;
      subtitle: string;
      chainBadge: string;
      quote: string;
      desc: string;
      detail1: string;
      detail2: string;
      openseaBtn: string;
      objktBtn: string;
      ipfsBtn: string;
    };
    pizza: {
      title: string;
      subtitle: string;
      chainBadge: string;
      quote: string;
      desc: string;
      detail1: string;
      detail2: string;
      objktBtn: string;
      ipfsBtn: string;
    };
    aiSecurity: {
      title: string;
      subtitle: string;
      chainBadge: string;
      quote: string;
      desc: string;
      detail1: string;
      detail2: string;
      objktBtn: string;
      nearBtn: string;
      ipfsBtn: string;
    };
    hangulClock: {
      title: string;
      subtitle: string;
      chainBadge: string;
      quote: string;
      desc: string;
      detail1: string;
      detail2: string;
      mintBtn: string;
      ipfsBtn: string;
    };
    secp256k1: {
      title: string;
      subtitle: string;
      chainBadge: string;
      quote: string;
      desc: string;
      detail1: string;
      detail2: string;
      liveBtn: string;
      explorerBtn: string;
      zipBtn: string;
      ipfsBtn: string;
    };
    sejongNajeon: {
      title: string;
      subtitle: string;
      chainBadge: string;
      quote: string;
      desc: string;
      detail1: string;
      detail2: string;
      highlightBtn: string;
      openseaBtn: string;
      basescanBtn: string;
      objktBtn: string;
      galleryBtn: string;
      exhibitionBtn: string;
      ipfsBtn: string;
    };
    nobodysDog: {
      title: string;
      subtitle: string;
      chainBadge: string;
      quote: string;
      desc: string;
      detail1: string;
      detail2: string;
      objktBtn: string;
      highlightBtn: string;
      liveBtn: string;
      collectionBtn: string;
      githubBtn: string;
    };
    yulgokNajeon: {
      title: string;
      subtitle: string;
      chainBadge: string;
      quote: string;
      desc: string;
      detail1: string;
      detail2: string;
      objktBtn: string;
      collectionBtn: string;
      ipfsBtn: string;
    };
    ahnCalligraphy: {
      title: string;
      subtitle: string;
      chainBadge: string;
      quote: string;
      desc: string;
      detail1: string;
      detail2: string;
      objktBtn: string;
      collectionBtn: string;
      ipfsBtn: string;
    };
    ernestBethell: {
      title: string;
      subtitle: string;
      chainBadge: string;
      quote: string;
      desc: string;
      detail1: string;
      detail2: string;
      objktBtn: string;
      collectionBtn: string;
      ipfsBtn: string;
    };
  };
  modal: {
    hdView: string;
    interactive: string;
    staticView: string;
    zoomIn: string;
    zoomOut: string;
    close: string;
    ipfsLink: string;
  };
  walletAction: {
    addTokenBtn: string;
    addingToken: string;
    tokenAddedSuccess: string;
    contractCopied: string;
  };
  footer: {
    mission: string;
    copyright: string;
    channels: string;
  };
}

export const translations: Record<Lang, TranslationDictionary> = {
  ko: {
    nav: {
      home: '홈',
      gallery: '대표 명작 (Masterpieces)',
      migration: 'Base 마이그레이션',
      whitepaper: '백서',
      research: '규제 리서치',
      wallet: '지갑',
      guide: '가이드',
      admin: '관리자'
    },
    hero: {
      tagline: '온체인 디지털 헤리티지 & 제너러티브 아카이브',
      title: 'THE BRIDGE OF TIME & HERITAGE',
      subtitle: '역사는 순수 온체인 코드 위에서 영원히 살아 숨 쉽니다.',
      description: 'WRISTORY는 한국의 독립정신·문자·문학·암호화폐 역사를 Base(ERC-721/20)와 Tezos(FA2) 온체인 아트로 기록하고, 아카이브 연재를 통해 그 뿌리를 탐구합니다.',
      exploreMasterpieces: '신규 민팅작 감상하기',
      viewOpenSea: 'Paragraph 아카이브 연재',
      swapUniswap: 'Uniswap v4 풀 확인'
    },
    metrics: {
      chains: '멀티체인 생태계',
      chainsVal: 'Base · Tezos · NEAR',
      masterpieces: '아카이브 작품',
      masterpiecesVal: '13대 헤리티지',
      curation: '아키텍처',
      curationVal: 'Pure On-Chain Code',
      storage: '연재 · 뮤직',
      storageVal: 'Paragraph · Suno'
    },
    dualSection: {
      badge: 'LATEST ON-CHAIN MINT',
      title: '신규 민팅 스포트라이트',
      subtitle: '가장 최근 온체인에 기록된 작품에 집중하고, 이전 컬렉션은 아래 아카이브 디렉터리에서 바로 연결해 감상하세요.',
      baseChain: 'BASE MAINNET',
      tezosChain: 'TEZOS MAINNET'
    },
    artworks: {
      homeland: {
        title: '조국아 울지 마라 (Do Not Cry, Homeland)',
        subtitle: 'Public-Good Dual-Chain Generative Art — Koryo-saram 1937 Memorial',
        chainBadge: 'Base (OpenSea · Highlight) × Tezos (Objkt)',
        quote: '"조국아 울지 마라 / 우리들이 울어도 너는 울지 마라 / 눈물 감추면서 우리 옛날 수도 서울 보고있다." — 시인 이 스타니슬라브 (Lee Stanislav)',
        desc: '연해주 의병과 독립전쟁에 헌신한 최재형·한창걸 부대·이종국 선생의 숭고한 정신, 그리고 1937년 가을 블라디보스토크에서 카자흐스탄 우슈토베(Үштөбе)까지 6,500 km 시베리아 철길(조선에서 약 8,000 km)을 따라 강제이주 당해 토굴에서 혹한을 견뎌낸 17만여 고려인의 아픔과 후손 시인 이 스타니슬라브의 시를 3D 기념우표 코드 아트로 영구 기록합니다.',
        impactNote: '판매 수익금 및 크리에이터 로열티(10%) 전액(100%)을 굿네이버스 고려인 지원 캠페인에 투명하게 기증합니다.',
        controlsNote: '[1][2][3] 또는 스와이프: 악장 전환 · [S] 3D 우표 모드 · [Space]/클릭: 추모 등불 · [M] 사운드',
        detail1: 'Base OpenSea 민팅: 0.0019 ETH · 100 에디션 · 10% 로열티 전액 기부',
        detail2: 'Tezos Objkt 연동: KT1BaZFPGsSfqe1wiz6MUKHKzWdZ3A7emLXR/43',
        openseaBtn: 'OpenSea 민팅 (0.0019 ETH)',
        goodNeighborsBtn: '굿네이버스 캠페인',
        objktBtn: 'Tezos Objkt (#43)',
        ipfsBtn: 'WEBC IPFS 원본'
      },
      buckwheat: {
        title: '이효석 — 메밀꽃 필 무렵',
        subtitle: 'When Buckwheat Flowers Bloom',
        chainBadge: 'Base L2 • Highlight & OpenSea',
        quote: '"산허리는 온통 메밀밭이어서 피기 시작한 꽃이 소금을 뿌린 듯이 흐뭇한 달빛에 숨이 막힐 지경이다."',
        desc: '한국 근대 서정문학의 정점인 가산(可山) 이효석 선생의 1936년 불멸의 단편소설을 온체인 자율 생성 예술(Generative Art)로 구현한 신작입니다. 결정론적 난수와 펄린 노이즈(Perlin Noise) 알고리즘을 통해 봉평 밤하늘의 흐뭇한 달빛과 소금을 뿌린 듯 하얗게 일렁이는 메밀꽃밭을 디지털 헤리티지로 영구 보존합니다.',
        detail1: '알고리즘: Autonomous Deterministic PRNG / Canvas Flow Fields',
        detail2: '아카이브: Highlight 공식 민팅 • OpenSea 정식 등재 • Zora 온체인 연동',
        mintBtn: 'Highlight 공식 신작 민팅',
        openseaBtn: 'OpenSea 컬렉션',
        zoraBtn: 'Zora 코인',
        ipfsBtn: 'IPFS 원본 보기'
      },
      hunmin: {
        title: 'SOUND ALIGNMENT v2 — 훈민정음: 소리의 기하학',
        subtitle: 'Geometry of Hunminjeongeum Haerye (1446) · Interactive Archive',
        chainBadge: 'Tezos FA2 • OBJKT #45 (14 Editions)',
        quote: '"Stage 01 — Cosmic Triad (천·지·인 / ·, ㅡ, ㅣ) → 오음(ㄱ·ㄴ·ㅁ·ㅅ·ㅇ) → 음절과 시간의 엔트로피를 건너는 언어의 기하학."',
        desc: '1446년 「훈민정음 해례본」에서 영감을 받아 탄생한 인터랙티브 제너러티브 아카이브입니다. 정적 문자를 단순히 출력하지 않고, 감상자의 시선 앞에서 천·지·인 삼재(·, ㅡ, ㅣ)의 입자 수렴부터 오음 상형, 음절 진화까지 한글의 철학적·음운학적 구조를 3단계 알고리즘으로 재구성합니다.',
        detail1: '구성: 3-Stage Morphological Evolution · 14 Editions (Nov 25, 2026)',
        detail2: '아카이브: Tezos Objkt #45 (KT1BaZFPGsSfqe1wiz6MUKHKzWdZ3A7emLXR/45)',
        objktBtn: 'Tezos Objkt (#45) 감상하기',
        ipfsBtn: 'IPFS 마스터 (GIF)'
      },
      ahn: {
        title: '하얼빈의 메아리: 안중근 의사 (1909.10.26) — 1-Bit 픽셀아트',
        subtitle: 'Echoes of Harbin: Ahn Jung-geun · 100% Pure On-Chain 1-Bit Pixel Art',
        chainBadge: 'Base ERC-721 (#1) × Tezos Objkt (#46)',
        quote: '"대한독립의 소리가 천국에 들려오면 나는 마땅히 춤추며 만세를 부를 것이다." — 안중근 의사',
        desc: '1909년 10월 26일 하얼빈 의거와 도마 안중근 의사의 단지(斷指) 수인, 「大韓獨立」 유묵을 기리는 100% 순수 온체인 1-비트 디더링 픽셀아트입니다. 외부 이미지 의존성 없이 순수 바닐라 코드 내부에 240×320 1-비트 비트맵과 64프레임 심리스 루프(별빛·새·흩날리는 꽃잎)를 Base64로 내장했습니다.',
        detail1: '스펙: 240×320 1-Bit Bitmap · 64-Frame Loop · Zero External Dependencies',
        detail2: '체인: Base OpenSea (Token #1) × Tezos Objkt (#46 · 1.9K Eds)',
        openseaBtn: 'OpenSea (Base #1)',
        objktBtn: 'Tezos Objkt (#46)',
        ipfsBtn: 'GIF IPFS 원본'
      },
      pizza: {
        title: '비트코인 피자 — Bitcoin Pizza Day',
        subtitle: '10,000 BTC Transaction Heritage',
        chainBadge: 'Tezos FA2 • OBJKT 대표작',
        quote: '"I\'ll pay 10,000 bitcoins for a couple of pizzas.. like maybe 2 large ones so I have some left over for the next day." — Laszlo Hanyecz (2010.05.18)',
        desc: '2010년 5월 22일, 암호화폐가 인류 역사상 최초로 현실 세계의 실물 재화(피자 2판)와 교환되며 화폐로서의 첫걸음을 뗀 위대한 순간을 기념하는 온체인 제너러티브 마스터피스입니다. 테조스(Tezos) 메인넷 위에서 자율 생성된 기하학적 텍스처와 디지털 캔버스로 영구히 기록되었습니다.',
        detail1: '기념 역사: 2010.05.22 라스즐로의 10,000 BTC 피자 역사적 교환',
        detail2: '플랫폼: Tezos 메인넷 OBJKT 공식 컬렉션 영구 등재',
        objktBtn: 'OBJKT 대표 컬렉션 감상',
        ipfsBtn: 'IPFS 원본 보기'
      },
      aiSecurity: {
        title: 'WRISTORY AI Agent 3D Security Architecture #1',
        subtitle: 'SOVEREIGN INTENT — User-Owned AI Security Pipeline · Tezos × NEAR',
        chainBadge: 'Tezos Objkt (#16 · 45 Eds) × NEAR Protocol (nft2.wristory.near)',
        quote: '"Intent Flow: ① Scoped Access Key → ② Hardware TEE Enclave → ③ Decentralized MPC Chain Signatures → ④ Cross-Chain Execution without ever exposing master keys."',
        desc: '자율 AI 에이전트가 소유자의 마스터 개인키를 노출하지 않고 멀티체인 상에서 안전하게 실행되는 암호학적 Zero-Trust 보안 파이프라인을 인터랙티브 WebGL 3D 공간 조형물로 구현했습니다. Tezos Objkt(#16)와 NEAR 프로토콜 콘솔(nft2.wristory.near)에 동시 민팅되었습니다.',
        detail1: '파이프라인: 0·Intent Vault → ① Session Key → ② TEE Vault → ③ MPC Sign → ④ Multi-Chain',
        detail2: '체인: Tezos Objkt #16 (45 Eds) × NEAR NFT (nft2.wristory.near)',
        objktBtn: 'Tezos Objkt (#16)',
        nearBtn: 'NEAR NFT (nft2.wristory.near)',
        ipfsBtn: 'GIF IPFS 원본'
      },
      hangulClock: {
        title: 'HANGUL CLOCK (1446)',
        subtitle: '1446 훈민정음 라이브 제너러티브 타임피스 · Base L2 Highlight',
        chainBadge: 'Base ERC-721 • Highlight Official Mint',
        quote: '"Hunminjeongeum: the correct sounds for the instruction of the people. This is Hangul time." — SINGULARITY: HUNMINJEONGEUM 7/7',
        desc: '1446년에 창제된 훈민정음 문자로 현재 시각을 실시간 기록하는 라이브 온체인 시계입니다. 0부터 9까지의 십진 숫자를 한글 음절(공·일·이·삼·사·오·육·칠·팔·구)에 대응시켜 시·분·초를 6개의 살아 움직이는 한글 음절 블록으로 그려냅니다.',
        detail1: '구성: 공(0) ~ 구(9) 실시간 6음절 타임피스 · Live Vector Glyphs',
        detail2: '체인: Base L2 (Highlight: 0x187c7915c4868d8ccaa5dd776f621952bd9f38b9)',
        mintBtn: 'Highlight에서 민팅하기',
        ipfsBtn: 'GIF IPFS 원본'
      },
      secp256k1: {
        title: "Bitcoin's Sacred Geometry — secp256k1 #2",
        subtitle: '비트코인의 신성 기하학 — 타원곡선 y² = x³ + 7 · NEAR Protocol (nft2.wristory.near #2)',
        chainBadge: 'NEAR Mainnet · NEP-171 / 177 / 199 (1 / 1 Sovereign Mint)',
        quote: '"y² = x³ + 7 — From a single generator point P, twelve scalar additions trace Q = 12P across Bitcoin’s elliptic manifold."',
        desc: '비트코인과 현대 암호경제학의 핵심인 secp256k1 타원곡선(y² = x³ + 7)을 연속 세제곱근 매개변수화와 실시간 스칼라 점 덧셈(Q = 12P) 궤적으로 구현한 인터랙티브 HTML5 Canvas 2D 제너러티브 NFT입니다. NEAR 메인넷 컨트랙트 nft2.wristory.near 토큰 #2로 1/1 발행되었습니다.',
        detail1: '알고리즘: secp256k1 Elliptic Curve · Point Addition (Q = 12P) · HiDPI Canvas 2D',
        detail2: '민팅: NEAR Mainnet nft2.wristory.near Token #2 (5% Perpetual NEP-199)',
        liveBtn: '라이브 인터랙티브 실행',
        explorerBtn: 'NEAR 트랜잭션 확인',
        zipBtn: 'IPFS 아카이브 ZIP',
        ipfsBtn: 'GIF IPFS 원본'
      },
      sejongNajeon: {
        title: '세종대왕 나전칠기 어진 V2 (Portrait of King Sejong in Najeon Lacquer)',
        subtitle: 'Base ERC-721 · Highlight 14 Editions (0.003 ETH) × Tezos SOVREIGN 영구 전시 아카이브',
        chainBadge: 'Base ERC-721 V2 (14 Eds · 0.003 ETH) × Tezos FA2 V1 (#293 · 1/1)',
        quote: '"검은 옻칠 바탕 위에 수천 개의 자개 조각을 하나하나 상감하고, 빛의 각도에 따라 에메랄드·로열 바이올렛·진주·금빛으로 일렁이는 세종대왕 어진과 1446년 훈민정음 해례본."',
        desc: '한국 전통 나전칠기 공예의 언어로 세종대왕 어진을 재해석한 디지털 헤리티지 아트워크 V2입니다. 붉은 곤룡포와 진주빛 용보, 어좌가 각기 다른 자개 질감으로 놓이고 금선·청동선 윤곽이 어우러지며, 마우스 움직임과 느린 빛의 흐름에 따라 자개 빛깔이 살아 숨 쉽니다. 하단에는 발음기관을 본뜬 오음 기본자(ㄱ·ㄴ·ㅁ·ㅅ·ㅇ)와 천·지·인 삼재(·, ㅡ, ㅣ)를 통해 1446년 훈민정음 해례본의 창제 원리를 기리며, 외부 라이브러리·네트워크 요청 없는 단일 HTML로 Base ERC-721(Highlight 14 에디션 · 2/14 발행 중 · OpenSea 메타데이터 등록 완료)에 민팅되었습니다. 기존 Tezos SOVREIGN 영구 전시 초청작(#293 · 1/1) 아카이브도 함께 보존합니다.',
        detail1: 'Base V2: ERC-721 · 2/14 Minted · 0.003 ETH · 10% 로열티 · Vector ID 10594',
        detail2: 'Contract: 0xafef...88ec (8453:...0) · V1 아카이브: Tezos SOVREIGN #293 (1/1)',
        highlightBtn: 'Highlight 민팅 (0.003 ETH)',
        openseaBtn: 'OpenSea (#2)',
        basescanBtn: 'BaseScan',
        objktBtn: 'Tezos V1 (#293)',
        galleryBtn: 'SOVREIGN 갤러리',
        exhibitionBtn: '영구 전시관',
        ipfsBtn: 'GIF IPFS 원본'
      },
      nobodysDog: {
        title: 'Nobody’s Dog (이름 없는 개)',
        subtitle: '4장 인터랙티브 제너러티브 아트 · 비트코인 논쟁 2025–2026 (Tezos 1/1 × Base 93 Eds)',
        chainBadge: 'Tezos FA2 1/1 Master (Objkt #2 · 300 XTZ) × Base ERC-1155 (Highlight · 93 Eds)',
        quote: '"On the Internet, nobody knows you’re a dog. — 누가 말했는가가 아니라 무엇이 말해졌으며, 검증할 수 있는가가 중요하다."',
        desc: '해시 문자로 그려진 개가 2025년과 2026년의 비트코인 논쟁을 지켜보는 4부작(Debate, Dispute, Prediction, Proposal) 인터랙티브 제너러티브 아트워크입니다. III장은 다섯 개의 예언을 신뢰도와 함께 SHA-256 해시로 봉인하여 2027-12-31 및 2028-12-31에 원문을 공개·검증할 수 있으며, 외부 라이브러리와 네트워크 요청이 전혀 없는 단일 자립 HTML 코드로 Tezos 1/1 마스터(#2)와 Base ERC-1155 93 에디션(Highlight · 2027-01-03 민팅 오픈)으로 연결됩니다.',
        detail1: '구성: 4 Chapters · III장 SHA-256 봉인 예언 (crypto.subtle 검증) · Zero Network HTML',
        detail2: 'Tezos 1/1 (300 XTZ · #2) × Base Highlight 93 Eds (0.0027 ETH · 2027.01.03 오픈 · 0xF6A1...9F57)',
        objktBtn: 'Objkt (1/1 · 300 XTZ)',
        highlightBtn: 'Base Highlight (93 Eds · 2027.01.03)',
        liveBtn: '인터랙티브 작품 실행',
        collectionBtn: 'Nobody’s Dog 컬렉션',
        githubBtn: 'GitHub & SHA-256'
      },
      yulgokNajeon: {
        title: '율곡 이이 나전칠기 (Yulgok Yi I in Najeon Lacquer)',
        subtitle: 'WRISTORY: NAJEON HERITAGE · 성학집요(聖學輯要) 1575 · Tezos FA2 (1/1)',
        chainBadge: 'Tezos FA2 · WRISTORY: NAJEON HERITAGE (#0 · 1/1)',
        quote: '"修己治人 — 먼저 자신을 닦은 뒤에 남을 다스린다." (율곡 이이, 1575 「성학집요」)',
        desc: '조선의 대학자이자 개혁가 율곡 이이(1536–1584)와 1575년 선조에게 올린 제왕학 교과서 「성학집요(聖學輯要)」를 약 14,000개의 자개 조각으로 검은 옻칠 바탕 위에 상감한 인터랙티브 나전칠기 아트워크입니다. 배경에는 修己治人, 聖學輯要, 5편 구성과 「대학」 8조목이 금선·나전 각인으로 새겨져 있으며, 빛의 각도와 모바일 확대·패닝에 따라 살아 숨 쉽니다.',
        detail1: '구성: 단일 자립 HTML (내장 폰트 · Zero Network) · 약 14,000 나전 조각',
        detail2: '컬렉션: WRISTORY: NAJEON HERITAGE (#0 · 1/1 · Dec 27, 2026)',
        objktBtn: 'Objkt (#0 · 1/1) 감상',
        collectionBtn: 'NAJEON HERITAGE 컬렉션',
        ipfsBtn: 'GIF IPFS 원본'
      },
      ahnCalligraphy: {
        title: '안중근 — 자신의 유묵으로 그린 초상 (Written in His Own Words)',
        subtitle: 'WRISTORY: CHARACTERS OF HERITAGE · Tezos FA2 (#3 · 1/1)',
        chainBadge: 'Tezos FA2 · WRISTORY: CHARACTERS OF HERITAGE (#3 · 1/1)',
        quote: '"一日不讀書 口中生荊棘 · 爲國獻身 軍人本分 · 見利思義 見危授命 · 忍耐"',
        desc: '안중근 의사(1879–1910)의 얼굴과 손을 그의 친필 유묵 글씨만으로 그려내고, 1910년 3월 뤼순 감옥에서 남긴 「忍耐」의 붉은 수인(단지 손바닥 도장)으로 봉인한 인터랙티브 아트워크입니다. 확대하여 유묵을 읽고, 터치하면 글자들이 흩어졌다가 다시 초상으로 되돌아옵니다.',
        detail1: '유묵: 一日不讀書 口中生荊棘 · 爲國獻身 軍人本分 · 見利思義 見危授命 · 忍耐',
        detail2: '컬렉션: WRISTORY: CHARACTERS OF HERITAGE (#3 · 1/1 · Dec 26, 2026)',
        objktBtn: 'Objkt (#3 · 1/1) 감상',
        collectionBtn: 'CHARACTERS OF HERITAGE',
        ipfsBtn: 'GIF IPFS 원본'
      },
      ernestBethell: {
        title: '대한매일신보 — 어니스트 베델 (Ernest Bethell: Let the Paper Live)',
        subtitle: 'WRISTORY: CHARACTERS OF HERITAGE · 배설(裵說) 1872–1909 · 비매품 헌정작',
        chainBadge: 'Tezos FA2 · WRISTORY: CHARACTERS OF HERITAGE (#4 · 1/1 헌정작)',
        quote: '"나는 죽을지라도 신보는 영생케 하여 한국 동포를 구하라." — 어니스트 베델(裵說)의 유언',
        desc: '1904년 7월 18일 서울에서 「대한매일신보」를 창간해 일제의 탄압에 맞선 영국 언론인 어니스트 T. 베델(1872–1909)의 초상을 그의 유언 문장으로 빚어낸 헌정 아트워크입니다. 검은 검열 막대를 문질러 지우며 자유언론의 기억을 되살리며, 본 작품은 비매품으로 경제적 권리 일체를 베델기념사업회와 유족에게 헌정합니다.',
        detail1: '형식: 검열 막대 인터랙션 · 비매품 헌정작 (베델기념사업회 · 유족 헌정)',
        detail2: '컬렉션: WRISTORY: CHARACTERS OF HERITAGE (#4 · 1/1 · Dec 27, 2026)',
        objktBtn: 'Objkt (#4 · 1/1) 감상',
        collectionBtn: 'CHARACTERS OF HERITAGE',
        ipfsBtn: 'GIF IPFS 원본'
      }
    },
    modal: {
      hdView: '무손실 HD 확대 뷰',
      interactive: '라이브 인터랙티브 캔버스 실행',
      staticView: '정적 고화질 이미지로 보기',
      zoomIn: '확대',
      zoomOut: '축소',
      close: '닫기',
      ipfsLink: 'IPFS 탈중앙화 게이트웨이'
    },
    walletAction: {
      addTokenBtn: '메타마스크에 $WR 토큰 & 로고 등록하기',
      addingToken: '메타마스크 승인 대기 중...',
      tokenAddedSuccess: '✅ 메타마스크에 $WR 토큰과 공식 로고가 성공적으로 등록되었습니다!',
      contractCopied: '컨트랙트 주소가 복사되었습니다.'
    },
    footer: {
      mission: '블록체인 기술을 통한 인류 문학·역사적 유산의 영구적 보존',
      copyright: '© 2026 YesOkLab | WRISTORY Project. All Rights Reserved.',
      channels: '공식 채널'
    }
  },
  en: {
    nav: {
      home: 'Home',
      gallery: 'Masterpieces',
      migration: 'Base Migration',
      whitepaper: 'Whitepaper',
      research: 'Research',
      wallet: 'Wallet',
      guide: 'Guide',
      admin: 'Admin'
    },
    hero: {
      tagline: 'On-Chain Digital Heritage & Generative Archive',
      title: 'THE BRIDGE OF TIME & HERITAGE',
      subtitle: 'History breathes eternal life in pure on-chain code.',
      description: 'WRISTORY preserves Korean independence heritage, Hangul geometry, literature, and cryptographic history on Base & Tezos alongside serialized essays on Paragraph.',
      exploreMasterpieces: 'Explore Latest Mint',
      viewOpenSea: 'Paragraph Archive',
      swapUniswap: 'Uniswap v4 Pool'
    },
    metrics: {
      chains: 'Multi-Chain',
      chainsVal: 'Base · Tezos · NEAR',
      masterpieces: 'Archived Works',
      masterpiecesVal: '13 Heritage Works',
      curation: 'Architecture',
      curationVal: 'Pure On-Chain Code',
      storage: 'Archive & Audio',
      storageVal: 'Paragraph · Suno'
    },
    dualSection: {
      badge: 'LATEST ON-CHAIN MINT',
      title: 'Featured New Mint',
      subtitle: 'Focused spotlight on our newest on-chain release, with direct archive links to all prior collections below.',
      baseChain: 'BASE MAINNET',
      tezosChain: 'TEZOS MAINNET'
    },
    artworks: {
      homeland: {
        title: 'Do Not Cry, Homeland (조국아 울지 마라)',
        subtitle: 'Public-Good Dual-Chain Generative Art — Koryo-saram 1937 Memorial',
        chainBadge: 'Base (OpenSea · Highlight) × Tezos (Objkt)',
        quote: '"Do not cry, homeland / Even if we weep, do not weep / Hiding tears, we gaze toward our old capital Seoul." — Poet Lee Stanislav',
        desc: 'This 3D commemorative charity-seal generative artwork honors Korean independence heroes in Primorye—Choi Jae-hyung, Commander Han Chang-geol\'s armed unit, and freedom fighter Lee Jong-guk—and preserves the haunting poem "Do Not Cry, Homeland" by descendant poet Lee Stanislav, remembering over 170,000 Koryo-saram deported in autumn 1937 across 6,500 km of Siberian rail from Vladivostok to Ushtobe (Үштөбе), Kazakhstan (~8,000 km from Joseon).',
        impactNote: '100% of primary sales and creator royalties (10%) are donated directly to the Good Neighbors Koryo-saram Support Campaign.',
        controlsNote: 'Controls: [1][2][3] or swipe for Movements · [S] 3D Stamp Mode · [Space]/Click for memorial light · [M] Sound',
        detail1: 'Base OpenSea Drop: 0.0019 ETH · 100 Editions · 10% Royalty Donated',
        detail2: 'Tezos Objkt Token: KT1BaZFPGsSfqe1wiz6MUKHKzWdZ3A7emLXR/43',
        openseaBtn: 'Mint on OpenSea (0.0019 ETH)',
        goodNeighborsBtn: 'Good Neighbors Campaign',
        objktBtn: 'Tezos Objkt (#43)',
        ipfsBtn: 'WEBC IPFS Master'
      },
      buckwheat: {
        title: 'Lee Hyo-seok — When Buckwheat Flowers Bloom',
        subtitle: 'The Moonlit Heritage (메밀꽃 필 무렵)',
        chainBadge: 'Base L2 • Highlight & OpenSea',
        quote: '"The hillside was covered entirely in buckwheat, and the blooming flowers looked as if salt had been sprinkled under the breathtakingly soft moonlight."',
        desc: 'Translating Lee Hyo-seok\'s 1936 Korean literary masterpiece into autonomous Web3 generative art. Driven by deterministic PRNG algorithms and Perlin noise, this piece archives Korean modern literature on-chain forever upon Ethereum Layer-2 (Base Mainnet).',
        detail1: 'Algorithm: Autonomous Deterministic PRNG / Canvas Flow Fields',
        detail2: 'Archive: Highlight Official Mint • OpenSea Verified • Zora On-Chain Coin',
        mintBtn: 'Mint on Highlight.xyz',
        openseaBtn: 'OpenSea Collection',
        zoraBtn: 'Zora Coin',
        ipfsBtn: 'View IPFS Master'
      },
      hunmin: {
        title: 'SOUND ALIGNMENT v2 — Geometry of Hunminjeongeum',
        subtitle: '1446 Hunminjeongeum Haerye · Interactive Generative Archive',
        chainBadge: 'Tezos FA2 • OBJKT #45 (14 Editions)',
        quote: '"Stage 01 — Cosmic Triad (천·지·인 / ·, ㅡ, ㅣ): Scattered particles converge into the three foundational geometric primitives of Hangul."',
        desc: 'An interactive generative archive inspired by the 1446 Hunminjeongeum Haerye (훈민정음 해례본), exploring how linguistic geometry and cultural memory resist entropy across time. Rather than displaying static characters, the algorithm reconstructs the philosophical and phonetic evolution of Hangul in three progressive stages.',
        detail1: 'Evolution: Three-Stage Morphological Reconstruction · 14 Editions',
        detail2: 'Archive: Tezos Objkt #45 (KT1BaZFPGsSfqe1wiz6MUKHKzWdZ3A7emLXR/45)',
        objktBtn: 'View on OBJKT (#45)',
        ipfsBtn: 'IPFS Master (GIF)'
      },
      ahn: {
        title: 'Echoes of Harbin: Ahn Jung-geun (1909.10.26) — 1-Bit Pixel Art',
        subtitle: '100% Pure On-Chain 1-Bit Dithered Generative Archive',
        chainBadge: 'Base ERC-721 (#1) × Tezos Objkt (#46)',
        quote: '"When the sound of Korea\'s independence reaches Heaven, I shall dance and shout Mansei." — General Ahn Jung-geun',
        desc: 'A 100% pure on-chain, 1-bit dithered pixel art generative work commemorating General Ahn Jung-geun (Doma) and the historic October 26, 1909 Harbin righteousness. Built with zero external image dependencies: the entire 240×320 1-bit bitmap and 64-frame loop (twinkling stars, night bird, spirit glint, drifting petals) are Base64-encoded in pure vanilla code.',
        detail1: 'Spec: 240×320 1-Bit Bitmap · 64-Frame Loop · Zero External Assets',
        detail2: 'Chains: Base OpenSea (Token #1) × Tezos Objkt (#46 · 1.9K Eds)',
        openseaBtn: 'OpenSea (Base #1)',
        objktBtn: 'Tezos Objkt (#46)',
        ipfsBtn: 'GIF IPFS Master'
      },
      pizza: {
        title: 'Bitcoin Pizza — 10,000 BTC Heritage',
        subtitle: 'The Dawn of Cryptographic Commerce',
        chainBadge: 'Tezos FA2 • OBJKT Masterpiece',
        quote: '"I\'ll pay 10,000 bitcoins for a couple of pizzas.. like maybe 2 large ones so I have some left over for the next day." — Laszlo Hanyecz (May 18, 2010)',
        desc: 'Commemorating May 22, 2010, when cryptocurrency was exchanged for real-world goods (two pizzas) for the first time in human history. Curated and permanently rendered as generative art upon the Tezos blockchain.',
        detail1: 'History: May 22, 2010 — Laszlo\'s Historic 10,000 BTC Pizza Transaction',
        detail2: 'Platform: OBJKT Official Collection on Tezos Mainnet',
        objktBtn: 'View on OBJKT.com',
        ipfsBtn: 'View IPFS Master'
      },
      aiSecurity: {
        title: 'WRISTORY AI Agent 3D Security Architecture #1',
        subtitle: 'SOVEREIGN INTENT — User-Owned AI 3D Security Pipeline · Tezos × NEAR',
        chainBadge: 'Tezos Objkt (#16 · 45 Eds) × NEAR Protocol (nft2.wristory.near)',
        quote: '"Intent Flow: ① Scoped Access Key → ② Hardware TEE Enclave → ③ Decentralized MPC Chain Signatures → ④ Cross-Chain Execution without ever exposing master keys."',
        desc: 'SOVEREIGN INTENT translates the zero-trust cryptographic execution pipeline of NEAR User-Owned AI into a self-contained interactive 3D WebGL spatial sculpture. Minted across Tezos Objkt (#16) and NEAR Protocol (nft2.wristory.near).',
        detail1: 'Pipeline: 0·Intent Vault → ① Session Key → ② TEE Vault → ③ MPC Sign → ④ Multi-Chain',
        detail2: 'Chains: Tezos Objkt #16 (45 Eds) × NEAR NFT (nft2.wristory.near)',
        objktBtn: 'Tezos Objkt (#16)',
        nearBtn: 'NEAR NFT (nft2.wristory.near)',
        ipfsBtn: 'GIF IPFS Master'
      },
      hangulClock: {
        title: 'HANGUL CLOCK (1446)',
        subtitle: '1446 Hunminjeongeum Live Generative Timepiece · Base L2 Highlight',
        chainBadge: 'Base ERC-721 • Highlight Official Mint',
        quote: '"Hunminjeongeum: the correct sounds for the instruction of the people. This is Hangul time." — SINGULARITY: HUNMINJEONGEUM 7/7',
        desc: 'A live on-chain timepiece that writes the present in the Korean script designed in 1446. Each decimal digit (0–9) maps to one Hangul syllable (공·일·이·삼·사·오·육·칠·팔·구), rendering hour, minute, and second as six live syllable blocks.',
        detail1: 'Spec: 공(0)–구(9) Six-Syllable Live Timepiece · Procedural Vector Glyphs',
        detail2: 'Chain: Base L2 Highlight (0x187c7915c4868d8ccaa5dd776f621952bd9f38b9)',
        mintBtn: 'Mint on Highlight',
        ipfsBtn: 'GIF IPFS Master'
      },
      secp256k1: {
        title: "Bitcoin's Sacred Geometry — secp256k1 #2",
        subtitle: 'Elliptic Curve y² = x³ + 7 · Real-Time Scalar Point Addition (Q = 12P) · NEAR',
        chainBadge: 'NEAR Mainnet · nft2.wristory.near Token #2 (NEP-171/177/199)',
        quote: '"y² = x³ + 7 — Tracing Bitcoin’s cryptographic manifold through continuous parameterization and scalar addition Q = 12P."',
        desc: 'Interactive Canvas 2D generative artwork projecting Bitcoin’s secp256k1 elliptic curve (y² = x³ + 7) with continuous cube-root parameterization and real-time scalar point addition (Q = 12P). Minted 1/1 on NEAR Protocol (nft2.wristory.near #2).',
        detail1: 'Spec: y² = x³ + 7 (secp256k1) · Point Addition Q = 12P · HiDPI Canvas 2D',
        detail2: 'Mint: NEAR Mainnet nft2.wristory.near #2 · 5% Perpetual Royalty (NEP-199)',
        liveBtn: 'Launch Live Code',
        explorerBtn: 'Explorer TX',
        zipBtn: 'IPFS Archive ZIP',
        ipfsBtn: 'GIF IPFS Master'
      },
      sejongNajeon: {
        title: 'Portrait of King Sejong in Najeon Lacquer (V2)',
        subtitle: 'Base ERC-721 · Highlight 14 Editions (0.003 ETH) × Tezos SOVREIGN Provenance Archive',
        chainBadge: 'Base ERC-721 V2 (14 Eds · 0.003 ETH) × Tezos FA2 V1 (#293 · 1/1)',
        quote: '"Thousands of tiny mother-of-pearl shell pieces laid one by one on deep black lacquer—shifting through emerald, royal violet, pearl, and gold."',
        desc: 'V2 Base edition of the digital heritage artwork translating the royal portrait of King Sejong the Great into Korea’s traditional najeon chilgi (mother-of-pearl lacquer craft). The red royal robe, pearl-white dragon roundel, and throne shimmer in gold and bronze wire outlines as light drifts across the surface. Below the portrait, the five basic consonants and three basic vowels honor the 1446 Hunminjeongeum Haerye—built as one self-contained HTML file with zero network requests or external libraries. Minted on Base ERC-721 via Highlight (14 editions, 0.003 ETH, 10% royalty, 2/14 minted, OpenSea metadata live), preserving the invited Tezos SOVREIGN Permanent Exhibition (#293 · 1/1) provenance link.',
        detail1: 'Base V2: ERC-721 · 2/14 Minted · 0.003 ETH · 10% Royalty · Vector ID 10594',
        detail2: 'Contract: 0xafef...88ec (8453:...0) · V1 Provenance: Tezos SOVREIGN #293 (1/1)',
        highlightBtn: 'Mint on Highlight (0.003 ETH)',
        openseaBtn: 'OpenSea (#2)',
        basescanBtn: 'BaseScan',
        objktBtn: 'Tezos V1 (#293)',
        galleryBtn: 'SOVREIGN Gallery',
        exhibitionBtn: 'Permanent Exhibition',
        ipfsBtn: 'GIF IPFS Master'
      },
      nobodysDog: {
        title: 'Nobody’s Dog',
        subtitle: 'Four-Chapter Interactive Generative Artwork · Tezos 1/1 Master × Base 93 Editions',
        chainBadge: 'Tezos FA2 1/1 (Objkt #2 · 300 XTZ) × Base ERC-1155 (Highlight · 93 Eds)',
        quote: '"Nobody’s name is shown; what matters is what was said, and whether it can be checked."',
        desc: 'An interactive generative artwork in four chapters—Debate, Dispute, Prediction, Proposal—where a dog drawn in hash characters watches the Bitcoin debates of 2025 and 2026. Chapter III seals five dated forecasts as SHA-256 hashes with confidence levels for reveal on 2027-12-31 and 2028-12-31 via an offline Verify box. Built as one self-contained HTML file with zero external dependencies—minted as a Tezos 1/1 master (#2) with a companion Base ERC-1155 edition of 93 opening January 3, 2027 on Highlight.',
        detail1: 'Spec: 4 Chapters · Chapter III SHA-256 Sealed Predictions · Zero Network HTML',
        detail2: 'Tezos 1/1 (300 XTZ · #2) × Base Highlight 93 Eds (0.0027 ETH · Opens 2027-01-03 · 0xF6A1...9F57)',
        objktBtn: 'View on Objkt (300 XTZ)',
        highlightBtn: 'Base Highlight (93 Eds · Jan 3)',
        liveBtn: 'Launch Interactive Work',
        collectionBtn: 'Objkt Collection',
        githubBtn: 'GitHub & SHA-256'
      },
      yulgokNajeon: {
        title: 'Yulgok Yi I in Najeon Lacquer',
        subtitle: 'WRISTORY: NAJEON HERITAGE · Seonghak Jibyo (1575) · Tezos FA2 (1/1)',
        chainBadge: 'Tezos FA2 · WRISTORY: NAJEON HERITAGE (#0 · 1/1)',
        quote: '"修己治人 — Cultivate yourself, then guide others." (Yulgok Yi I, Seonghak Jibyo, 1575)',
        desc: 'Interactive digital heritage artwork rendering Joseon scholar-statesman Yulgok Yi I (1536–1584) in ~14,000 tiny abalone-style mother-of-pearl pieces set on black lacquer. Behind the portrait, Hanja and English inscriptions trace Seonghak Jibyo (聖學輯要), its five sections, and the eight steps of the Great Learning. Built as one self-contained HTML file with embedded font and zero network requests.',
        detail1: 'Spec: Single HTML (Embedded Font · Zero Network) · ~14,000 Najeon Shell Pieces',
        detail2: 'Collection: WRISTORY: NAJEON HERITAGE (#0 · 1/1 · Dec 27, 2026)',
        objktBtn: 'View on Objkt (#0 · 1/1)',
        collectionBtn: 'NAJEON HERITAGE',
        ipfsBtn: 'GIF IPFS Master'
      },
      ahnCalligraphy: {
        title: '安重根 — An Jung-geun: Written in His Own Words',
        subtitle: 'WRISTORY: CHARACTERS OF HERITAGE · Tezos FA2 (#3 · 1/1)',
        chainBadge: 'Tezos FA2 · WRISTORY: CHARACTERS OF HERITAGE (#3 · 1/1)',
        quote: '"The portrait is made of his words, and sealed with his hand." — 忍耐 (1910)',
        desc: 'Interactive portrait of Korean independence commander An Jung-geun (1879–1910) built entirely from his calligraphy—一日不讀書口中生荊棘, 爲國獻身軍人本分, 見利思義見危授命, and 忍耐—and sealed with the red palm print bearing the mark of his severed ring finger. Zoom to read; touch to scatter the words and watch them return.',
        detail1: 'Calligraphy: Built from his historic prison & independence calligraphy · Handprint seal',
        detail2: 'Collection: WRISTORY: CHARACTERS OF HERITAGE (#3 · 1/1 · Dec 26, 2026)',
        objktBtn: 'View on Objkt (#3 · 1/1)',
        collectionBtn: 'CHARACTERS OF HERITAGE',
        ipfsBtn: 'GIF IPFS Master'
      },
      ernestBethell: {
        title: '大韓每日申報 — Ernest Bethell: Let the Paper Live',
        subtitle: 'WRISTORY: CHARACTERS OF HERITAGE · 1872–1909 · Non-Commercial Tribute',
        chainBadge: 'Tezos FA2 · WRISTORY: CHARACTERS OF HERITAGE (#4 · 1/1 Tribute)',
        quote: '"Though I may die, let the paper live forever, and save the Korean people."',
        desc: 'Portrait of British journalist Ernest T. Bethell (1872–1909), founder of Daehan Maeil Sinbo (Korea Daily News, July 18, 1904), composed from his final words. Rub away the black censorship bars across his portrait. This work is not for sale; all economic rights held by YesOkLab are dedicated to the Bethell Memorial Society and the Bethell family.',
        detail1: 'Format: Interactive Censorship Rub-Away · Not for Sale (Dedicated Tribute)',
        detail2: 'Collection: WRISTORY: CHARACTERS OF HERITAGE (#4 · 1/1 · Dec 27, 2026)',
        objktBtn: 'View on Objkt (#4 · 1/1)',
        collectionBtn: 'CHARACTERS OF HERITAGE',
        ipfsBtn: 'GIF IPFS Master'
      }
    },
    modal: {
      hdView: 'Lossless HD Master View',
      interactive: 'Launch Interactive Live Canvas',
      staticView: 'View High-Res Image',
      zoomIn: 'Zoom In',
      zoomOut: 'Zoom Out',
      close: 'Close',
      ipfsLink: 'IPFS Decentralized Gateway'
    },
    walletAction: {
      addTokenBtn: 'Add $WR & Logo to MetaMask',
      addingToken: 'Confirming in MetaMask...',
      tokenAddedSuccess: '✅ $WR Token & official logo registered in MetaMask!',
      contractCopied: 'Contract address copied.'
    },
    footer: {
      mission: 'Preserving human cultural & cryptographic heritage through decentralized blockchain technology.',
      copyright: '© 2026 YesOkLab | WRISTORY Project. All Rights Reserved.',
      channels: 'Official Channels'
    }
  }
};
