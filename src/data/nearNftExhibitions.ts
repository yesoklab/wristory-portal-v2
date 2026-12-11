
export interface NearNftExhibitionItem {
  tokenId: string;
  contract: string;
  title: string;
  titleKo: string;
  edition: string;
  standard: string;
  royalty: string;
  description: string;
  descriptionKo: string;
  mediaGifUrl: string;
  fallbackGifUrl: string;
  interactiveHtmlUrl: string;
  archiveZipUrl?: string;
  explorerUrl: string;
  onChainSeed: string;
  shieldBadge?: string;
  attributes: { label: string; value: string }[];
}

export const NEAR_NFT_EXHIBITIONS: NearNftExhibitionItem[] = [
  {
    tokenId: '2',
    contract: 'nft2.wristory.near',
    title: "Bitcoin's Sacred Geometry — secp256k1 #2",
    titleKo: '비트코인의 신성 기하학 — secp256k1 타원곡선 #2',
    edition: '1 / 1 Sovereign Mint',
    standard: 'NEAR NEP-171 / 177 / 199',
    royalty: '5% Perpetual (NEP-199)',
    description:
      'Interactive Canvas 2D artwork projecting Bitcoin’s secp256k1 elliptic curve (y² = x³ + 7) with continuous cube-root parameterization and real-time scalar point addition (Q = 12P).',
    descriptionKo:
      '비트코인 서명의 근간인 secp256k1 타원곡선(y² = x³ + 7)의 실수체 기하학과 점 덧셈(Q = 12P) 스칼라 연산 궤적을 실시간 HTML5 Canvas 2D로 시각화한 온체인 제너러티브 작품입니다.',
    mediaGifUrl:
      'https://amaranth-legal-sole-30.mypinata.cloud/ipfs/bafybeifwwbfzd62cyphlg4jm7jh6e4qwbuachylzbiwqka32odjjw4ufz4',
    fallbackGifUrl:
      'https://ipfs.io/ipfs/bafybeifwwbfzd62cyphlg4jm7jh6e4qwbuachylzbiwqka32odjjw4ufz4',
    interactiveHtmlUrl:
      'https://ipfs.filebase.io/ipfs/bafkreic5o7psk7ctfp5conusxz7biz6zjzyrpv4umll2jbqpkbk5rho4um?token_id=2&hash=0x7b9e4a1f2c8d3065aa11bb22cc33dd44ee55ff6677889900aabbccddeeff1443',
    archiveZipUrl:
      'https://amaranth-legal-sole-30.mypinata.cloud/ipfs/bafkreifswperexy65hfd4gl2b5yq6ay7a263rybl4qe6bxjkhywsdemucy',
    explorerUrl:
      'https://explorer.near.org/transactions/q8DYmgYUtcozs9fEqqYYcbWZDGTruYmQqiAH4LmmF3',
    onChainSeed:
      '0x64c5985886ac721daf4e5f0c04364cacd40bdb7bb066df359cac0ac1ca587cd9',
    shieldBadge: 'NEW MINT · secp256k1',
    attributes: [
      { label: 'Curve', value: 'y² = x³ + 7 (secp256k1)' },
      { label: 'Algorithm', value: 'Point Addition (Q = 12P)' },
      { label: 'Medium', value: 'HiDPI HTML5 Canvas 2D' },
    ],
  },
  {
    tokenId: '1',
    contract: 'nft2.wristory.near',
    title: 'WRISTORY AI Agent 3D Security Architecture #1',
    titleKo: '유저 소유 AI 에이전트 3D 보안 아키텍처 #1',
    edition: '1 / 1 Genesis Mint',
    standard: 'NEAR NEP-171 / 177 / 199',
    royalty: '5% Perpetual (NEP-199)',
    description:
      'Self-contained Three.js r187 WebGL PBR artwork visualizing Zero-Trust AI Agent execution across Scoped Access Key, Hardware TEE Enclave, MPC Chain Signatures, and Cross-Chain finality.',
    descriptionKo:
      '마스터 개인키 노출 없이 제한적 세션 키, 하드웨어 TEE 기밀 금고, 분산 MPC 임계 서명, 멀티체인 실행으로 이어지는 Zero-Trust AI 보안 파이프라인을 시각화한 3D WebGL 작품입니다.',
    mediaGifUrl:
      'https://amaranth-legal-sole-30.mypinata.cloud/ipfs/bafybeidkwwrjxuxnubkksck3y5bty3b6jk6a42dp7ivmqwa6xtjm5vqrgm',
    fallbackGifUrl:
      'https://ipfs.io/ipfs/bafybeidkwwrjxuxnubkksck3y5bty3b6jk6a42dp7ivmqwa6xtjm5vqrgm',
    interactiveHtmlUrl:
      'https://www.wristory.co.kr/near-security/index.html?token_id=1&hash=0x1443a9f8c2d7e60b112233445566778899aabbccddeeff001122334455667788',
    explorerUrl: 'https://nearblocks.io/nft-tokens/nft2.wristory.near',
    onChainSeed: 'On-Chain Genesis Seed (nft2.wristory.near #1)',
    shieldBadge: 'TIER 3 MPC SOVEREIGN ($BUSTERS v2)',
    attributes: [
      { label: 'Architecture', value: 'Zero-Trust 4-Stage Pipeline' },
      { label: 'Enclave', value: 'Hardware TEE Neural Mesh' },
      { label: 'Shield', value: 'busters2.wristory.near' },
    ],
  },
];
