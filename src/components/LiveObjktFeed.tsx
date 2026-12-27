import React, { useCallback, useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, RefreshCw, Sparkles, Layers } from 'lucide-react';
import { Lang } from '../lib/translations';
import {
  FALLBACK_OBJKT_COLLECTIONS,
  FALLBACK_OBJKT_TOKENS,
  OBJKT_CREATOR_ADDRESS,
  ObjktCollection,
  ObjktToken,
  fetchLiveObjktPortfolio,
} from '../services/objktService';

interface LiveObjktFeedProps {
  lang: Lang;
}

const formatShortDate = (iso: string): string => {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toISOString().slice(0, 10);
};

const LiveObjktFeed: React.FC<LiveObjktFeedProps> = ({ lang }) => {
  const isKo = lang === 'ko';
  const [collections, setCollections] = useState<ObjktCollection[]>(FALLBACK_OBJKT_COLLECTIONS);
  const [tokens, setTokens] = useState<ObjktToken[]>(FALLBACK_OBJKT_TOKENS);
  const [source, setSource] = useState<'live' | 'fallback'>('fallback');
  const [loading, setLoading] = useState<boolean>(false);

  const loadFeed = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchLiveObjktPortfolio();
      setCollections(data.collections);
      setTokens(data.tokens);
      setSource(data.source);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFeed();
  }, [loadFeed]);

  return (
    <section
      id="live-objkt-sync"
      className="max-w-6xl mx-auto px-4 sm:px-6 text-left scroll-mt-24 space-y-6"
    >
      <div className="rounded-2xl bg-slate-900/75 border border-cyan-500/25 p-5 sm:p-7 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="inline-flex items-center gap-1.5 text-emerald-300 font-bold">
                <span className={`w-2 h-2 rounded-full ${source === 'live' ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
                {source === 'live' ? 'OBJKT LIVE AUTO-SYNC' : 'OBJKT ARCHIVE SNAPSHOT'}
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-slate-400 truncate max-w-[200px] sm:max-w-none" title={OBJKT_CREATOR_ADDRESS}>
                {OBJKT_CREATOR_ADDRESS.slice(0, 8)}...{OBJKT_CREATOR_ADDRESS.slice(-5)}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              {isKo ? 'Objkt 실시간 자동 연동 · 최신 컬렉션 & 민팅작' : 'Live Objkt Auto-Sync · Collections & Latest Mints'}
            </h2>
            <p className="text-xs text-slate-400">
              {isKo
                ? 'Objkt에 새 컬렉션이나 작품이 민팅되면 코드 수정 없이 이곳에 자동으로 표시되고 연결됩니다.'
                : 'Any new collection or artwork minted on Objkt by YesOkLab appears and links here automatically—no manual deploy required.'}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={loadFeed}
              disabled={loading}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60"
            >
              <RefreshCw size={12} className={loading ? 'animate-spin text-cyan-300' : 'text-cyan-300'} />
              <span>{isKo ? '새로고침' : 'Refresh'}</span>
            </button>
            <a
              href={`https://objkt.com/profile/${OBJKT_CREATOR_ADDRESS}/created`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/35 text-cyan-300 text-xs font-bold flex items-center gap-1 transition-colors"
            >
              <span>Objkt Profile</span>
              <ExternalLink size={11} />
            </a>
          </div>
        </div>

        {/* Auto-synced Collections Strip */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold">
            <Layers size={12} />
            <span>{isKo ? '신설 · 전체 컬렉션' : 'Collections (Newest First)'}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {collections.slice(0, 8).map((col) => (
              <a
                key={col.contract}
                href={col.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl bg-slate-950/75 hover:bg-slate-800/80 border border-slate-800 hover:border-amber-500/45 p-3.5 transition-all flex flex-col justify-between gap-2"
              >
                <div className="space-y-1">
                  <p className="text-xs font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-2 leading-snug">
                    {col.name}
                  </p>
                  <p className="text-[10px] font-mono text-slate-400">
                    {col.items} {col.items === 1 ? 'item' : 'items'}
                    {col.timestamp ? ` · ${formatShortDate(col.timestamp)}` : ''}
                  </p>
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono text-cyan-300">
                  <span>{col.contract.slice(0, 7)}...{col.contract.slice(-4)}</span>
                  <ArrowUpRight size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Auto-synced Latest Minted Tokens Grid */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold">
            <Sparkles size={12} />
            <span>{isKo ? '실시간 최신 민팅작' : 'Latest Minted Works'}</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {tokens.slice(0, 8).map((tk) => (
              <a
                key={`${tk.fa_contract}:${tk.token_id}`}
                href={tk.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl bg-slate-950/80 border border-slate-800 hover:border-cyan-400/50 overflow-hidden transition-all flex flex-col justify-between"
              >
                <div className="aspect-square bg-black overflow-hidden relative border-b border-slate-800/80">
                  <img
                    src={tk.imageUrl}
                    alt={tk.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain bg-black group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      const img = e.target as HTMLImageElement;
                      if (img.src !== tk.fallbackImageUrl && tk.fallbackImageUrl) {
                        img.src = tk.fallbackImageUrl;
                      }
                    }}
                  />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/75 border border-white/15 text-[10px] font-mono font-bold text-amber-300">
                    #{tk.token_id} · {tk.supply} ed
                  </span>
                </div>
                <div className="p-3 space-y-1">
                  <p className="text-[10px] font-mono text-cyan-300/90 truncate">
                    {tk.collectionName}
                  </p>
                  <p className="text-xs font-bold text-white group-hover:text-cyan-200 transition-colors line-clamp-2 leading-snug">
                    {tk.name}
                  </p>
                  <p className="text-[10px] font-mono text-slate-500">
                    {formatShortDate(tk.timestamp)}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveObjktFeed;
