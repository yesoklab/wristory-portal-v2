import React, { useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { Lang } from '../lib/translations';

interface WinterGreetingModalProps {
  isOpen: boolean;
  lang: Lang;
  onClose: () => void;
  onDismissToday: () => void;
}

interface SnowflakeSpec {
  id: number;
  left: string;
  size: number;
  opacity: number;
  duration: string;
  delay: string;
  drift: string;
}

const WinterGreetingModal: React.FC<WinterGreetingModalProps> = ({
  isOpen,
  lang,
  onClose,
  onDismissToday,
}) => {
  const [cardLang, setCardLang] = useState<Lang>(lang);

  useEffect(() => {
    setCardLang(lang);
  }, [lang, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const snowflakes = useMemo<SnowflakeSpec[]>(() => {
    return Array.from({ length: 85 }, (_, i) => {
      const seed = (i * 9301 + 49297) % 233280;
      const r1 = seed / 233280;
      const r2 = ((seed * 7 + 131) % 233280) / 233280;
      const r3 = ((seed * 13 + 733) % 233280) / 233280;
      const r4 = ((seed * 17 + 1993) % 233280) / 233280;
      return {
        id: i,
        left: `${(r1 * 100).toFixed(2)}%`,
        size: 2 + r2 * 4,
        opacity: 0.35 + r3 * 0.6,
        duration: `${(9 + r4 * 14).toFixed(2)}s`,
        delay: `${(-r2 * 22).toFixed(2)}s`,
        drift: `${(-34 + r3 * 68).toFixed(1)}px`,
      };
    });
  }, []);

  if (!isOpen) return null;

  const isKo = cardLang === 'ko';

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#041016]/85 backdrop-blur-md animate-in fade-in duration-300"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={isKo ? 'YESOKLAB 2026 연말 감사 카드' : 'YESOKLAB 2026 winter greeting card'}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative isolate w-full max-w-[760px] max-h-[92vh] overflow-y-auto overflow-x-hidden rounded-[26px] border border-[#dcf5f6]/35 bg-[linear-gradient(145deg,#06151e_0%,#0a2934_52%,#102f38_100%)] shadow-[0_28px_80px_rgba(0,0,0,0.6),inset_0_0_50px_rgba(191,239,238,0.08)] px-6 py-10 sm:px-14 sm:py-14 text-center text-[#f4fbff]"
      >
        {/* Bottom teal radial mist */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_100%,rgba(47,122,117,0.45),transparent_58%),radial-gradient(ellipse_at_50%_5%,rgba(47,112,124,0.45),transparent_48%)]"
        />

        {/* Subtle aurora ribbon */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -z-20 w-[120%] h-[55%] -left-[10%] -top-[16%] -rotate-6 blur-2xl bg-[linear-gradient(110deg,transparent_15%,rgba(89,211,184,0.2),rgba(102,172,217,0.16),transparent_80%)]"
        />

        {/* Inner gold hairline frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 sm:inset-3.5 -z-10 rounded-[17px] border border-[#f5cf79]/40"
        />

        {/* Drifting snowfall */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          {snowflakes.map((flake) => (
            <i
              key={flake.id}
              className="xmas-flake absolute -top-3 rounded-full bg-white shadow-[0_0_8px_rgba(220,248,255,0.4)]"
              style={
                {
                  left: flake.left,
                  width: `${flake.size}px`,
                  height: `${flake.size}px`,
                  opacity: flake.opacity,
                  '--dur': flake.duration,
                  '--delay': flake.delay,
                  '--drift': flake.drift,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        {/* Top controls: Language switch & Close */}
        <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
          <div className="flex items-center gap-0.5 rounded-lg border border-[#dcf5f6]/25 bg-[#04131a]/60 p-0.5 text-[10px] font-bold">
            <button
              type="button"
              onClick={() => setCardLang('ko')}
              className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                isKo ? 'bg-[#f5cf79] text-[#071b24]' : 'text-[#b8d0d8] hover:text-white'
              }`}
            >
              KO
            </button>
            <button
              type="button"
              onClick={() => setCardLang('en')}
              className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                !isKo ? 'bg-[#f5cf79] text-[#071b24]' : 'text-[#b8d0d8] hover:text-white'
              }`}
            >
              EN
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isKo ? '카드 닫기' : 'Close card'}
            className="p-1.5 rounded-full border border-[#dcf5f6]/25 bg-[#04131a]/60 text-[#d8eef0] hover:text-white hover:border-[#f5cf79]/60 transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Brand */}
        <div className="pt-4 font-sans text-xs sm:text-[13px] font-bold tracking-[0.24em] text-[#75d8c7] uppercase">
          YESOKLAB <span className="text-[#f5cf79]">|</span> WRISTORY
        </div>

        <div className="mx-auto my-5 sm:my-6 h-px w-[76px] bg-gradient-to-r from-transparent via-[#f5cf79] to-transparent" />

        {/* Eyebrow */}
        <div className="font-sans text-[11px] sm:text-xs font-semibold tracking-[0.26em] text-[#f5cf79] uppercase">
          {isKo ? '2026년 총평 · 감사의 인사' : 'A 2026 Year of Connection'}
        </div>

        {/* Display Heading */}
        <h2
          className="mt-3 sm:mt-4 text-4xl sm:text-6xl font-medium leading-[1.02] tracking-tight text-[#f4fbff] drop-shadow-[0_4px_24px_rgba(0,0,0,0.35)]"
          style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
        >
          {isKo ? (
            <>
              함께 빛난{' '}
              <span className="block italic text-[#f5cf79] mt-1">2026</span>
            </>
          ) : (
            <>
              Stronger{' '}
              <span className="block italic text-[#f5cf79]">Together</span>
            </>
          )}
        </h2>

        {/* Subtitle */}
        <p className="mx-auto mt-5 max-w-[540px] font-sans text-sm sm:text-[15px] leading-relaxed text-[#e4f1f2]">
          {isKo
            ? 'Tezos · Base · NEAR 커뮤니티와 컬렉터, 창작자, 그리고 열린 디지털 헤리티지의 여정을 함께해 주신 모든 분들께 진심으로 감사드립니다.'
            : 'Warm wishes to the Tezos, Base, and NEAR communities—and to everyone building an open, creative digital heritage future.'}
        </p>

        {/* Quiet 2026 Milestone Line */}
        <div className="mx-auto mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[11px] text-[#75d8c7] tracking-wider">
          <span>{isKo ? '1,100+ 지갑 커뮤니티' : '1,100+ Wallets'}</span>
          <span aria-hidden="true" className="text-[#f5cf79]/60">·</span>
          <span>Tezos · Base · NEAR</span>
          <span aria-hidden="true" className="text-[#f5cf79]/60">·</span>
          <span>{isKo ? '10+ 온체인 헤리티지' : '10+ Heritage Works'}</span>
        </div>

        {/* Ornament */}
        <div aria-hidden="true" className="my-5 sm:my-6 text-2xl tracking-[0.45em] text-[#f5cf79]">
          ✧ ❄ ✧
        </div>

        {/* Season Greeting */}
        <div className="font-sans text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-[#f5cf79] uppercase">
          {isKo ? '메리 크리스마스 & 새해 복 많이 받으세요' : 'Merry Christmas & Happy New Year'}
        </div>

        {/* Year-End Message */}
        <p className="mx-auto mt-4 max-w-[560px] font-sans text-[13px] sm:text-sm leading-[1.85] text-[#b8d0d8]">
          {isKo ? (
            <>
              독립정신과 훈민정음, 암호학의 역사를 순수 온체인 코드로 기록할 수 있었던 것은
              모두 여러분의 믿음과 응원 덕분입니다.
              <br />
              다가오는 2027년에도 더 깊은 연결과 새로운 가능성으로 보답하겠습니다.
            </>
          ) : (
            <>
              In 2026, history lived on in pure on-chain code—from Korean heritage and
              Hunminjeongeum to cryptography and sovereign AI.
              <br />
              Thank you for walking this journey with us into 2027.
            </>
          )}
        </p>

        {/* Actions */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-[#f5cf79] hover:bg-[#fae09e] text-[#071b24] font-sans text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          >
            {isKo ? '포털 둘러보기' : 'Enter Portal'}
          </button>
          <a
            href="/xmas-2026/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl border border-[#f5cf79]/40 bg-[#04131a]/55 hover:bg-[#f5cf79]/15 text-[#f5cf79] font-sans text-xs font-semibold transition-colors"
          >
            {isKo ? '카드 단독 보기 ↗' : 'Standalone Card ↗'}
          </a>
          <button
            type="button"
            onClick={onDismissToday}
            className="px-4 py-2.5 rounded-xl border border-[#dcf5f6]/25 bg-[#04131a]/50 hover:bg-[#04131a]/80 text-[#c9e0e5] hover:text-white font-sans text-xs font-semibold transition-colors cursor-pointer"
          >
            {isKo ? '오늘 하루 보지 않기' : "Don't show today"}
          </button>
        </div>

        {/* Footer */}
        <div className="mt-6 font-sans text-[10px] sm:text-[11px] tracking-[0.16em] text-[#e6f6f7]/70 uppercase">
          {isKo
            ? 'YesOkLab · WRISTORY Project — 손목 위의 역사 · 디지털 헤리티지'
            : 'History on Your Wrist · Digital Heritage · YesOkLab'}
        </div>
      </div>
    </div>
  );
};

export default WinterGreetingModal;
