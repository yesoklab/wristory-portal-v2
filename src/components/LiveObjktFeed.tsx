import React from 'react';
import { ArrowUpRight, ExternalLink, Layers, RefreshCw } from 'lucide-react';
import { Lang } from '../lib/translations';
import {
  OBJKT_CREATOR_ADDRESS,
  ObjktCollection,
  ObjktToken,
} from '../services/objktService';

interface LiveObjktFeedProps {
  lang: Lang;
  collections: ObjktCollection[];
  tokens: ObjktToken[];
  source: 'live' | 'fallback';
  loading: boolean;
  onRefresh: () => void;
  onOpenArchive: () => void;
}

const formatShortDate = (iso: string): string => {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toISOString().slice(0, 10);
};

const LiveObjktFeed: React.FC<LiveObjktFeedProps> = ({
  lang,
  collections,
  tokens,
  source,
  loading,
  onRefresh,
  onOpenArchive,
}) => {
  const isKo = lang === 'ko';

  const baseLinks = [
    {
      name: isKo ? '킹세종 나전칠기 V2 (Highlight)' : 'King Sejong V2 (Highlight)',
      meta: 'ERC-721 · 14 Eds · 0.003 ETH',
      url: 'https://highlight.xyz/mint/01a29422-6abd-76aa-a98f-3628cbb94090',
    },
    {
      name: isKo ? '킹세종 나전칠기 V2 (OpenSea #2)' : 'King Sejong V2 (OpenSea #2)',
      meta: '0xafef...88ec',
      url: 'https://opensea.io/item/base/0xafef4b99c11630f07fbbe5aff33022f3ca5888ec/2',
    },
    {
      name: isKo ? 'Nobody’s Dog (Highlight)' : 'Nobody’s Dog (Highlight)',
      meta: 'ERC-721 · 93 Eds',
      url: 'https://highlight.xyz/mint/8453:0xf6a19fbeab9531f9e9d56aed56870ea53e8f9f57:1',
    },
    {
      name: 'HANGUL CLOCK (1446)',
      meta: 'Base · Live Vector Timepiece',
      url: 'https://highlight.xyz/mint/01a255ee-238e-70ff-bc08-7e3be1f70374',
    },
    {
      name: isKo ? '하얼빈의 메아리: 안중근 (OpenSea)' : 'Echoes of Harbin: Ahn (OpenSea)',
      meta: 'Base · 1-Bit Pixel Art',
      url: 'https://opensea.io/item/base/0x7fd83bf061878f7c8c1b07dbae14ce639f3dce43/1',
    },
    {
      name: isKo ? '이효석 — 메밀꽃 필 무렵' : 'Lee Hyo-seok — Buckwheat Flowers',
      meta: 'OpenSea Collection',
      url: 'https://opensea.io/collection/wristory-moonlit-heritage',
    },
    {
      name: isKo ? '조국아 울지 마라 (공익 아트)' : 'Do Not Cry, Homeland (Charity)',
      meta: 'OpenSea Collection',
      url: 'https://opensea.io/collection/do-not-cry-homeland-2026/overview',
    },
  ];

  const nearLinks = [
    {
      name: isKo ? 'secp256k1 #2 (라이브 캔버스)' : 'secp256k1 #2 (Live Canvas)',
      meta: 'nft2.wristory.near · 1/1',
      url: 'https://ipfs.filebase.io/ipfs/bafkreic5o7psk7ctfp5conusxz7biz6zjzyrpv4umll2jbqpkbk5rho4um?token_id=2&hash=0x7b9e4a1f2c8d3065aa11bb22cc33dd44ee55ff6677889900aabbccddeeff1443',
    },
    {
      name: isKo ? 'AI Agent 3D Security #1' : 'AI Agent 3D Security #1',
      meta: '3D WebGL · Zero-Trust',
      url: 'https://www.wristory.co.kr/near-security/index.html?token_id=1&hash=0x1443a9f8c2d7e60b112233445566778899aabbccddeeff001122334455667788',
    },
    {
      name: isKo ? 'NearBlocks NFT 컨트랙트' : 'NearBlocks NFT Contract',
      meta: 'nft2.wristory.near',
      url: 'https://nearblocks.io/nft-tokens/nft2.wristory.near',
    },
    {
      name: '$BUSTERS v2 · RHEA Swap',
      meta: 'busters2.wristory.near',
      url: 'https://app.rhea.finance/#near|busters2.wristory.near',
    },
    {
      name: isKo ? 'NEAR 컨트랙트 저장소 (GitHub)' : 'NEAR Contracts Repo (GitHub)',
      meta: 'yesoklab/wristory-near-contracts',
      url: 'https://github.com/yesoklab/wristory-near-contracts',
    },
  ];

  // Compact text list of recent Tezos tokens (e.g., An Jung-geun #3, Dosan #0, etc.) with zero broken thumbnails
  const recentObjktLinks = tokens.slice(0, 6);

  return (
    <section
      id="onchain-backup"
      className="max-w-6xl mx-auto px-4 sm:px-6 text-left scroll-mt-24"
    >
      <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-5 sm:p-6 space-y-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="inline-flex items-center gap-1.5 text-emerald-300 font-bold">
                <span
                  className={`w-2 h-2 rounded-full ${
                    source === 'live' ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
                  }`}
                />
                {source === 'live' ? 'ON-CHAIN DIRECTORY · LIVE' : 'ON-CHAIN DIRECTORY'}
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-slate-400" title={OBJKT_CREATOR_ADDRESS}>
                {isKo ? '체인별 직접 확인 · 백업' : 'Verify & Backup by Chain'}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              {isKo ? '나머지 작품은 각 블록체인에서 확인' : 'Explore Remaining Works On-Chain'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              {isKo
                ? '메인 화면은 핵심 4작품만 간결하게 보여드리며, 안중근 유묵(#3)·도산(#0)·Nobody’s Dog·AI 보안(#1) 등 모든 작품은 백업 아카이브와 각 체인 탐색기에서 바로 열 수 있습니다.'
                : 'The homepage highlights 4 core works. Every other piece—An Jung-geun (#3), Dosan (#0), Nobody’s Dog, AI Security (#1), and more—lives cleanly in the backup archive and on-chain.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60"
            >
              <RefreshCw size={12} className={loading ? 'animate-spin text-cyan-300' : 'text-cyan-300'} />
              <span>{isKo ? 'Objkt 동기화' : 'Sync Objkt'}</span>
            </button>
            <button
              type="button"
              onClick={onOpenArchive}
              className="px-3 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/35 text-cyan-300 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Layers size={12} />
              <span>{isKo ? '백업 아카이브 (13작품)' : 'Backup Archive (13 Works)'}</span>
              <ArrowUpRight size={12} />
            </button>
          </div>
        </div>

        {/* 3-Chain Explorer Columns (Clean Text Links — Zero Broken Images) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Tezos / Objkt */}
          <div className="rounded-xl bg-slate-950/70 border border-slate-800/90 p-4 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                <span className="text-xs font-mono font-bold text-amber-300">TEZOS · OBJKT.COM</span>
                <a
                  href={`https://objkt.com/profile/${OBJKT_CREATOR_ADDRESS}/created`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-mono text-cyan-300 hover:underline flex items-center gap-1"
                >
                  <span>{isKo ? '전체 보기' : 'All Created'}</span>
                  <ExternalLink size={10} />
                </a>
              </div>

              <div className="space-y-1">
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                  {isKo ? '자동 연동 컬렉션' : 'Auto-Synced Collections'}
                </div>
                <div className="divide-y divide-slate-800/60">
                  {collections.slice(0, 6).map((col) => (
                    <a
                      key={col.contract}
                      href={col.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 flex items-center justify-between gap-2 group"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-200 group-hover:text-amber-300 transition-colors truncate">
                          {col.name}
                        </p>
                        <p className="text-[10px] font-mono text-slate-500">
                          {col.items} {col.items === 1 ? 'item' : 'items'}
                          {col.timestamp ? ` · ${formatShortDate(col.timestamp)}` : ''}
                        </p>
                      </div>
                      <ArrowUpRight size={12} className="text-slate-500 group-hover:text-amber-300 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="space-y-1 pt-1">
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                  {isKo ? '최근 민팅 기록 (바로 이동)' : 'Recent Mints (Direct Links)'}
                </div>
                <div className="divide-y divide-slate-800/60">
                  {recentObjktLinks.map((tk) => (
                    <a
                      key={`${tk.fa_contract}:${tk.token_id}`}
                      href={tk.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-1.5 flex items-center justify-between gap-2 group"
                    >
                      <p className="text-xs text-slate-300 group-hover:text-cyan-300 transition-colors truncate">
                        <span className="font-mono text-slate-500 mr-1.5">#{tk.token_id}</span>
                        {tk.name}
                      </p>
                      <ExternalLink size={10} className="text-slate-500 group-hover:text-cyan-300 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Base Chain */}
          <div className="rounded-xl bg-slate-950/70 border border-slate-800/90 p-4 flex flex-col justify-between space-y-3">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                <span className="text-xs font-mono font-bold text-blue-300">BASE CHAIN · ERC-721</span>
                <a
                  href="https://basescan.org/address/0xafef4b99c11630f07fbbe5aff33022f3ca5888ec"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-mono text-cyan-300 hover:underline flex items-center gap-1"
                >
                  <span>BaseScan</span>
                  <ExternalLink size={10} />
                </a>
              </div>
              <div className="divide-y divide-slate-800/60">
                {baseLinks.map((item) => (
                  <a
                    key={item.url}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 flex items-center justify-between gap-2 group"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-200 group-hover:text-blue-300 transition-colors truncate">
                        {item.name}
                      </p>
                      <p className="text-[10px] font-mono text-slate-500 truncate">{item.meta}</p>
                    </div>
                    <ArrowUpRight size={12} className="text-slate-500 group-hover:text-blue-300 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* NEAR Protocol */}
          <div className="rounded-xl bg-slate-950/70 border border-slate-800/90 p-4 flex flex-col justify-between space-y-3">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                <span className="text-xs font-mono font-bold text-emerald-300">NEAR PROTOCOL · NEP-171</span>
                <a
                  href="https://nearblocks.io/nft-tokens/nft2.wristory.near"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-mono text-cyan-300 hover:underline flex items-center gap-1"
                >
                  <span>NearBlocks</span>
                  <ExternalLink size={10} />
                </a>
              </div>
              <div className="divide-y divide-slate-800/60">
                {nearLinks.map((item) => (
                  <a
                    key={item.url}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 flex items-center justify-between gap-2 group"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-200 group-hover:text-emerald-300 transition-colors truncate">
                        {item.name}
                      </p>
                      <p className="text-[10px] font-mono text-slate-500 truncate">{item.meta}</p>
                    </div>
                    <ArrowUpRight size={12} className="text-slate-500 group-hover:text-emerald-300 shrink-0" />
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800/80 text-[11px] text-slate-400 leading-relaxed">
              {isKo
                ? '모든 이전 작품의 상세 이미지와 설명은 상단 ‘백업 아카이브 (13작품)’에 안전하게 보관되어 있습니다.'
                : 'All earlier works remain safely backed up with full previews inside the Backup Archive (13 Works).'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveObjktFeed;
