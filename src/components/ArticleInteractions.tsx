"use client";

import React, { useState } from "react";
import { Share2, Check } from "lucide-react";

interface ReactionItem {
  id: string;
  label: string;
  count: number;
}

const INITIAL_REACTIONS: ReactionItem[] = [
  { id: "Angry", label: "Kızgın", count: 1 },
  { id: "Gorgeous", label: "Bayıldım", count: 0 },
  { id: "Happy", label: "Hahaha", count: 8 },
  { id: "Liked", label: "Beğendim", count: 5 },
  { id: "Amazing", label: "Muhteşem", count: 1 },
  { id: "Sad", label: "Üzgün", count: 0 },
  { id: "Incredible", label: "İnanılmaz", count: 0 },
];

function ReactionEmojiIcon({ id }: { id: string }) {
  switch (id) {
    case "Angry":
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10 sm:w-11 sm:h-11 drop-shadow-sm" aria-hidden="true">
          <defs>
            <radialGradient id="rg-angry" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FF9A52" />
              <stop offset="55%" stopColor="#F44336" />
              <stop offset="100%" stopColor="#B71C1C" />
            </radialGradient>
          </defs>
          <circle cx="24" cy="24" r="21" fill="url(#rg-angry)" />
          <ellipse cx="17" cy="13" rx="9" ry="4" fill="white" opacity="0.22" />
          <path d="M13 18 L20 21" stroke="#3E110E" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M35 18 L28 21" stroke="#3E110E" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="17" cy="23.5" r="2.5" fill="#2A0907" />
          <circle cx="31" cy="23.5" r="2.5" fill="#2A0907" />
          <path d="M17 34 C20 30.5, 28 30.5, 31 34" stroke="#2A0907" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "Gorgeous":
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10 sm:w-11 sm:h-11 drop-shadow-sm" aria-hidden="true">
          <defs>
            <radialGradient id="rg-gorgeous" cx="45%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFF176" />
              <stop offset="60%" stopColor="#FFC107" />
              <stop offset="100%" stopColor="#E68A00" />
            </radialGradient>
          </defs>
          <circle cx="24" cy="24" r="21" fill="url(#rg-gorgeous)" />
          <ellipse cx="17" cy="12" rx="9" ry="3.5" fill="white" opacity="0.3" />
          <path d="M15.5 23.5 C12 20.5, 10.5 16.5, 13.5 15 C15.2 14.1, 16.5 15.5, 17 16.8 C17.5 15.5, 18.8 14.1, 20.5 15 C23.5 16.5, 22 20.5, 18.5 23.5 L17 24.8 Z" fill="#E53935" />
          <path d="M29.5 23.5 C26 20.5, 24.5 16.5, 27.5 15 C29.2 14.1, 30.5 15.5, 31 16.8 C31.5 15.5, 32.8 14.1, 34.5 15 C37.5 16.5, 36 20.5, 32.5 23.5 L31 24.8 Z" fill="#E53935" />
          <path d="M15.5 29.5 C18.5 36, 29.5 36, 32.5 29.5 Z" fill="#5D2906" />
          <path d="M19.5 33.8 C21.5 32.5, 26.5 32.5, 28.5 33.8 C26.5 35.2, 21.5 35.2, 19.5 33.8 Z" fill="#FF6B81" />
        </svg>
      );
    case "Happy":
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10 sm:w-11 sm:h-11 drop-shadow-sm" aria-hidden="true">
          <defs>
            <radialGradient id="rg-happy" cx="45%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFF176" />
              <stop offset="60%" stopColor="#FFC107" />
              <stop offset="100%" stopColor="#E68A00" />
            </radialGradient>
          </defs>
          <circle cx="24" cy="24" r="21" fill="url(#rg-happy)" />
          <ellipse cx="17" cy="12" rx="9" ry="3.5" fill="white" opacity="0.3" />
          <path d="M12.5 19.5 Q16.5 15.5 20.5 19.5" stroke="#5D2906" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <path d="M27.5 19.5 Q31.5 15.5 35.5 19.5" stroke="#5D2906" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <circle cx="11.5" cy="24.5" r="3" fill="#FF7043" opacity="0.45" />
          <circle cx="36.5" cy="24.5" r="3" fill="#FF7043" opacity="0.45" />
          <path d="M13.5 26.5 C16.5 37.5, 31.5 37.5, 34.5 26.5 Z" fill="#5D2906" />
          <path d="M16 26.5 L32 26.5 L31 29.5 L17 29.5 Z" fill="#FFFFFF" />
          <path d="M18.5 33.5 C21.5 31.5, 26.5 31.5, 29.5 33.5 C27 35.8, 21 35.8, 18.5 33.5 Z" fill="#FF6B81" />
        </svg>
      );
    case "Liked":
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10 sm:w-11 sm:h-11 drop-shadow-sm" aria-hidden="true">
          <defs>
            <linearGradient id="lg-thumb" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4DC0FF" />
              <stop offset="55%" stopColor="#0078B8" />
              <stop offset="100%" stopColor="#005282" />
            </linearGradient>
          </defs>
          <circle cx="24" cy="24" r="21" fill="url(#lg-thumb)" />
          <ellipse cx="17" cy="12" rx="9" ry="3.5" fill="white" opacity="0.24" />
          <path
            d="M14 23 H18 V34 H14 C12.9 34 12 33.1 12 32 V25 C12 23.9 12.9 23 14 23 Z M20 23 L24.5 14.5 C25.2 13.2 27.1 13.4 27.6 14.8 C27.9 15.7 27.7 16.8 27.2 18 L26 21 H33.2 C34.8 21 36 22.4 35.7 24 L34.2 31.8 C33.9 33.1 32.8 34 31.5 34 H20 V23 Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "Amazing":
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10 sm:w-11 sm:h-11 drop-shadow-sm" aria-hidden="true">
          <defs>
            <radialGradient id="rg-amazing" cx="45%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFF176" />
              <stop offset="60%" stopColor="#FFC107" />
              <stop offset="100%" stopColor="#E68A00" />
            </radialGradient>
          </defs>
          <circle cx="24" cy="24" r="21" fill="url(#rg-amazing)" />
          <ellipse cx="17" cy="12" rx="9" ry="3.5" fill="white" opacity="0.3" />
          <polygon points="16.5,14 18.2,18.2 22.7,18.5 19.2,21.4 20.3,25.8 16.5,23.3 12.7,25.8 13.8,21.4 10.3,18.5 14.8,18.2" fill="#E53935" />
          <polygon points="31.5,14 33.2,18.2 37.7,18.5 34.2,21.4 35.3,25.8 31.5,23.3 27.7,25.8 28.8,21.4 25.3,18.5 29.8,18.2" fill="#E53935" />
          <path d="M15.5 29.5 C18.5 36.5, 29.5 36.5, 32.5 29.5 Z" fill="#5D2906" />
          <path d="M19.5 33.8 C21.5 32.5, 26.5 32.5, 28.5 33.8 C26.5 35.2, 21.5 35.2, 19.5 33.8 Z" fill="#FF6B81" />
        </svg>
      );
    case "Sad":
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10 sm:w-11 sm:h-11 drop-shadow-sm" aria-hidden="true">
          <defs>
            <radialGradient id="rg-sad" cx="45%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFF176" />
              <stop offset="60%" stopColor="#FFC107" />
              <stop offset="100%" stopColor="#E68A00" />
            </radialGradient>
          </defs>
          <circle cx="24" cy="24" r="21" fill="url(#rg-sad)" />
          <ellipse cx="17" cy="12" rx="9" ry="3.5" fill="white" opacity="0.3" />
          <path d="M12.5 18 Q16 15 19.5 17" stroke="#5D2906" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M35.5 18 Q32 15 28.5 17" stroke="#5D2906" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <circle cx="17" cy="22.5" r="2.5" fill="#5D2906" />
          <circle cx="31" cy="22.5" r="2.5" fill="#5D2906" />
          <path d="M17.5 33.5 C20.5 29.5, 27.5 29.5, 30.5 33.5" stroke="#5D2906" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M34 25 C34 25, 37.5 29.5, 37.5 31.8 C37.5 33.7, 35.9 35.2, 34 35.2 C32.1 35.2, 30.5 33.7, 30.5 31.8 C30.5 29.5, 34 25, 34 25 Z" fill="#29B6F6" />
        </svg>
      );
    case "Incredible":
    default:
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10 sm:w-11 sm:h-11 drop-shadow-sm" aria-hidden="true">
          <defs>
            <radialGradient id="rg-incredible" cx="45%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFF176" />
              <stop offset="60%" stopColor="#FFC107" />
              <stop offset="100%" stopColor="#E68A00" />
            </radialGradient>
          </defs>
          <circle cx="24" cy="24" r="21" fill="url(#rg-incredible)" />
          <ellipse cx="17" cy="12" rx="9" ry="3.5" fill="white" opacity="0.3" />
          <path d="M13 15.5 Q17 12.5 21 15.5" stroke="#5D2906" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M27 15.5 Q31 12.5 35 15.5" stroke="#5D2906" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <ellipse cx="17" cy="22" rx="2.6" ry="3.2" fill="#5D2906" />
          <ellipse cx="31" cy="22" rx="2.6" ry="3.2" fill="#5D2906" />
          <ellipse cx="24" cy="32.5" rx="4.2" ry="5.5" fill="#5D2906" />
        </svg>
      );
  }
}

export function ShareBar({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const encodedTitle = encodeURIComponent(title);

  return (
    <div className="flex items-center gap-1.5">
      <a
        href={`https://x.com/intent/tweet?text=${encodedTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        title="X'te Paylaş"
        aria-label="X'te Paylaş"
        className="w-8 h-8 rounded-full bg-[#11151A] hover:bg-[#0078B8] text-white text-xs font-bold flex items-center justify-center transition-colors"
      >
        𝕏
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?quote=${encodedTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        title="Facebook'ta Paylaş"
        aria-label="Facebook'ta Paylaş"
        className="w-8 h-8 rounded-full bg-[#2C497B] hover:opacity-90 text-white text-xs font-bold flex items-center justify-center transition-opacity"
      >
        f
      </a>
      <a
        href={`https://wa.me/?text=${encodedTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        title="WhatsApp'ta Paylaş"
        aria-label="WhatsApp'ta Paylaş"
        className="w-8 h-8 rounded-full bg-[#3A8F44] hover:opacity-90 text-white text-xs font-bold flex items-center justify-center transition-opacity"
      >
        W
      </a>
      <button
        type="button"
        onClick={handleCopy}
        title="Bağlantıyı Kopyala"
        aria-label="Bağlantıyı Kopyala"
        className="inline-flex items-center gap-1 h-8 px-2.5 rounded-full bg-[#EEEEEE] hover:bg-[#E0E4E8] text-[#272727] text-xs font-semibold transition-colors cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-[#006633]" />
            <span className="text-[#006633]">Kopyalandı</span>
          </>
        ) : (
          <>
            <Share2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Paylaş</span>
          </>
        )}
      </button>
    </div>
  );
}

export function ReactionSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [counts, setCounts] = useState<Record<string, number>>(() =>
    Object.fromEntries(INITIAL_REACTIONS.map((r) => [r.id, r.count]))
  );

  const handleReact = (id: string) => {
    setCounts((prev) => {
      const next = { ...prev };
      if (selectedId === id) {
        next[id] = Math.max(0, (next[id] ?? 0) - 1);
        return next;
      }
      if (selectedId) {
        next[selectedId] = Math.max(0, (next[selectedId] ?? 0) - 1);
      }
      next[id] = (next[id] ?? 0) + 1;
      return next;
    });
    setSelectedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="reactions-box"
      className="mt-10 pt-7 border-t border-[#E6E6E6]"
      aria-label="Emoji Tepkileri"
    >
      <h3
        className="text-[20px] font-bold text-[#1f2328] mb-4"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        Bu habere emoji ile tepki ver
      </h3>

      <div className="inline-flex flex-wrap items-center gap-1 sm:gap-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-full border border-[#E2E6EA] bg-[#F9FAFB]">
        {INITIAL_REACTIONS.map((reaction) => {
          const isSelected = selectedId === reaction.id;
          const count = counts[reaction.id] ?? 0;

          return (
            <button
              key={reaction.id}
              type="button"
              onClick={() => handleReact(reaction.id)}
              aria-pressed={isSelected}
              aria-label={`${reaction.label} (${count})`}
              title={reaction.label}
              className={`group relative flex items-center justify-center p-1.5 rounded-full transition-all cursor-pointer ${
                isSelected
                  ? "bg-[#0078B8]/12 ring-2 ring-[#0078B8]"
                  : "hover:bg-white hover:shadow-xs"
              }`}
            >
              <span className="transition-transform duration-150 group-hover:scale-115">
                <ReactionEmojiIcon id={reaction.id} />
              </span>
              {count > 0 && (
                <span
                  className={`absolute -bottom-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full text-[10.5px] font-bold flex items-center justify-center shadow-xs ${
                    isSelected
                      ? "bg-[#0078B8] text-white"
                      : "bg-white text-[#1f2328] border border-[#DCE1E7]"
                  }`}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
