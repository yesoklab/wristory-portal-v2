import React, { useEffect, useState } from 'react';
import { ExternalLink, Minus, Music, X } from 'lucide-react';
import { Lang } from '../lib/translations';

interface FloatingThemePlayerProps {
  lang: Lang;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}

const SUNO_EMBED_URL = 'https://suno.com/embed/5e010115-a610-489e-9de3-9c34f79114ff';
const SUNO_SHARE_URL = 'https://suno.com/s/gZRB5EXcm2FGPFuc';

const FloatingThemePlayer: React.FC<FloatingThemePlayerProps> = ({
  lang,
  isOpen,
  onToggle,
  onClose,
}) => {
  const [hasLoaded, setHasLoaded] = useState<boolean>(isOpen);

  useEffect(() => {
    if (isOpen) setHasLoaded(true);
  }, [isOpen]);

  const isKo = lang === 'ko';

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-2">
      {/* Keep iframe mounted after first open so audio doesn't cut when minimized */}
      {hasLoaded && (
        <div
          className={`w-[calc(100vw-2rem)] max-w-[350px] rounded-2xl border border-cyan-500/35 bg-[#0b1019]/95 backdrop-blur-md shadow-[0_18px_50px_rgba(0,0,0,0.65)] overflow-hidden transition-all duration-200 ${
            isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'hidden'
          }`}
          role="region"
          aria-label={isKo ? 'WRISTORY 공식 로고송 플레이어' : 'WRISTORY Official Theme Player'}
        >
          <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-slate-800/90 bg-slate-950/70">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-6 h-6 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-300 shrink-0">
                <Music size={12} />
              </span>
              <div className="min-w-0 text-left">
                <p className="text-[11px] font-bold text-white truncate">
                  {isKo ? 'WRISTORY 로고송' : 'WRISTORY Theme'}
                </p>
                <p className="text-[10px] font-mono text-slate-400 truncate">
                  3:03 · Folk-Electronic Duet
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <a
                href={SUNO_SHARE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-cyan-300 text-[10px] font-bold flex items-center gap-1 transition-colors"
                title={isKo ? 'Suno에서 열기' : 'Open on Suno'}
              >
                <span>Suno</span>
                <ExternalLink size={9} />
              </a>
              <button
                type="button"
                onClick={onToggle}
                aria-label={isKo ? '최소화 (재생 유지)' : 'Minimize (keep playing)'}
                title={isKo ? '최소화 (재생 유지)' : 'Minimize (keep playing)'}
                className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <Minus size={14} />
              </button>
              <button
                type="button"
                onClick={() => {
                  setHasLoaded(false);
                  onClose();
                }}
                aria-label={isKo ? '플레이어 닫기' : 'Close player'}
                title={isKo ? '플레이어 닫기' : 'Close player'}
                className="p-1 rounded-md text-slate-400 hover:text-rose-300 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>
          </div>

          <div className="bg-[#0b0e14]">
            <iframe
              src={SUNO_EMBED_URL}
              title="WRISTORY — Official Theme Song (Suno Mini Player)"
              className="w-full h-[152px] border-0 block"
              allow="autoplay; encrypted-media"
            />
          </div>
        </div>
      )}

      {/* Compact Floating Toggle Button */}
      <button
        type="button"
        onClick={onToggle}
        className={`group flex items-center gap-2 px-3.5 py-2 rounded-full border backdrop-blur-md shadow-lg transition-all cursor-pointer active:scale-95 ${
          isOpen
            ? 'bg-cyan-500 text-slate-950 border-cyan-300 font-black'
            : 'bg-[#0b1019]/92 hover:bg-slate-800 text-cyan-300 border-cyan-500/40 font-bold'
        }`}
        aria-expanded={isOpen}
      >
        <Music size={14} className={isOpen ? 'text-slate-950' : 'text-cyan-300'} />
        <span className="text-xs whitespace-nowrap">
          {isKo ? 'WRISTORY 로고송' : 'WRISTORY Theme'}
        </span>
      </button>
    </div>
  );
};

export default FloatingThemePlayer;
