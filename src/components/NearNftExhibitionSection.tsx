import React, { useState } from 'react';
import { ExternalLink, Play, X, Download } from 'lucide-react';
import { NEAR_NFT_EXHIBITIONS, NearNftExhibitionItem } from '../data/nearNftExhibitions';
import { Lang } from '../lib/translations';

interface NearNftExhibitionSectionProps {
  lang?: Lang;
}

export const NearNftExhibitionSection: React.FC<NearNftExhibitionSectionProps> = ({ lang = 'en' }) => {
  const [livePreview, setLivePreview] = useState<NearNftExhibitionItem | null>(null);

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6 text-slate-100 text-left">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <p className="text-xs font-mono font-semibold tracking-widest text-cyan-400 uppercase">
            NEAR Protocol Mainnet · nft2.wristory.near
          </p>
          <h2 className="mt-1 text-xl font-black text-white tracking-tight">
            {lang === 'ko'
              ? 'NEAR 온체인 인터랙티브 NFT 전시 (Token #2 · #1)'
              : 'Featured Interactive Generative NFTs on NEAR'}
          </h2>
        </div>
        <a
          href="https://nearblocks.io/nft-tokens/nft2.wristory.near"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-3 py-1.5 text-xs font-bold text-cyan-300 hover:bg-cyan-500/20 transition-colors flex items-center gap-1.5 whitespace-nowrap"
        >
          <span>{lang === 'ko' ? 'NearBlocks 컨트랙트 보기' : 'View Contract on NearBlocks'}</span>
          <ExternalLink size={12} />
        </a>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {NEAR_NFT_EXHIBITIONS.map((item) => (
          <article
            key={item.tokenId}
            className="flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-950/70 hover:border-cyan-500/40 transition-colors"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-black border-b border-slate-800">
              <img
                src={item.mediaGifUrl}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain bg-black"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = item.fallbackGifUrl;
                }}
              />
              {item.shieldBadge && (
                <span className="absolute top-3 left-3 rounded-md border border-emerald-400/40 bg-slate-950/90 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                  {item.shieldBadge}
                </span>
              )}
              <span className="absolute top-3 right-3 rounded-md border border-slate-700 bg-slate-950/90 px-2 py-1 text-[11px] font-mono text-slate-300">
                Token #{item.tokenId}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-4 sm:p-5 space-y-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-400 mb-1">
                  <span className="text-emerald-300 font-semibold">{item.standard}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.edition}</span>
                </div>
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="mt-0.5 text-xs text-cyan-300/90">{item.titleKo}</p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                  {lang === 'ko' ? item.descriptionKo : item.description}
                </p>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  {item.attributes.map((attr) => (
                    <div
                      key={attr.label}
                      className="rounded-lg border border-slate-800 bg-slate-900/70 p-2"
                    >
                      <div className="text-[10px] text-slate-400">{attr.label}</div>
                      <div className="mt-0.5 truncate text-[11px] font-medium text-slate-200" title={attr.value}>
                        {attr.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-3 rounded-lg border border-slate-800/80 bg-slate-900/50 px-2.5 py-1.5 font-mono text-[10px] text-slate-400 truncate">
                  Seed: {item.onChainSeed}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800/80">
                <button
                  type="button"
                  onClick={() => setLivePreview(item)}
                  className="rounded-lg bg-cyan-500 hover:bg-cyan-400 px-3 py-1.5 text-xs font-bold text-slate-950 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Play size={11} className="fill-slate-950" />
                  <span>{lang === 'ko' ? '라이브 코드 실행' : 'Launch Live Code'}</span>
                </button>
                <a
                  href={item.explorerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-700 bg-slate-800/90 hover:bg-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors flex items-center gap-1"
                >
                  <span>{lang === 'ko' ? '탐색기 TX' : 'Explorer TX'}</span>
                  <ExternalLink size={11} />
                </a>
                {item.archiveZipUrl && (
                  <a
                    href={item.archiveZipUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-300 transition-colors flex items-center gap-1"
                  >
                    <Download size={11} />
                    <span>IPFS ZIP</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {livePreview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          onClick={() => setLivePreview(null)}
        >
          <div
            className="flex h-[85vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-slate-950 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3 gap-3">
              <div className="min-w-0">
                <div className="text-sm font-bold text-white truncate">
                  {livePreview.title} — Live Interactive Execution
                </div>
                <div className="text-[11px] font-mono text-cyan-400 truncate">
                  {livePreview.contract} · Token #{livePreview.tokenId} · {livePreview.royalty}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={livePreview.interactiveHtmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-cyan-500/40 bg-cyan-950/60 hover:bg-cyan-900/70 px-3 py-1 text-xs font-semibold text-cyan-200 flex items-center gap-1"
                >
                  <span>{lang === 'ko' ? '새 창' : 'New Tab'}</span>
                  <ExternalLink size={11} />
                </a>
                <button
                  type="button"
                  onClick={() => setLivePreview(null)}
                  className="rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-300 flex items-center gap-1 cursor-pointer"
                >
                  <X size={13} />
                  <span>{lang === 'ko' ? '닫기' : 'Close'}</span>
                </button>
              </div>
            </div>
            <iframe
              src={livePreview.interactiveHtmlUrl}
              title={livePreview.title}
              className="h-full w-full flex-1 border-0 bg-black"
              sandbox="allow-scripts allow-same-origin"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default NearNftExhibitionSection;
