"use client";

import React, { useState, FormEvent } from "react";
import { Share2, Check, ThumbsUp, MessageSquare, Send } from "lucide-react";

interface CommentItem {
  id: string;
  author: string;
  time: string;
  text: string;
  likes: number;
  liked?: boolean;
}

const INITIAL_COMMENTS: CommentItem[] = [
  {
    id: "c1",
    author: "Mehmet Karaca",
    time: "18 dakika önce",
    text: "Türk şirketlerinin sürdürülebilirlik ve kurumsal dönüşüm yatırımlarını artırması ihracat pazarlarında elimizi ciddi şekilde güçlendiriyor.",
    likes: 12,
  },
  {
    id: "c2",
    author: "Selin Aydın",
    time: "41 dakika önce",
    text: "Sektör açısından oldukça sevindirici bir gelişme. Yeni dönemde yatırım ve istihdam tarafına olumlu yansımasını bekliyoruz.",
    likes: 7,
  },
];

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

export function CommentSection() {
  const [comments, setComments] = useState<CommentItem[]>(INITIAL_COMMENTS);
  const [author, setAuthor] = useState("");
  const [text, setText] = useState("");
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !text.trim()) return;
    const newComment: CommentItem = {
      id: `c-${Date.now()}`,
      author: author.trim(),
      time: "Az önce",
      text: text.trim(),
      likes: 0,
    };
    setComments((prev) => [newComment, ...prev]);
    setAuthor("");
    setText("");
    setSubmittedNotice(true);
    setTimeout(() => setSubmittedNotice(false), 3000);
  };

  const toggleLike = (id: string) => {
    setComments((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              liked: !c.liked,
              likes: c.liked ? c.likes - 1 : c.likes + 1,
            }
          : c
      )
    );
  };

  return (
    <section
      id="cmt-box"
      className="mt-10 pt-7 border-t border-[#E6E6E6] scroll-mt-[120px]"
      aria-label="Yorumlar"
    >
      <div className="flex items-center justify-between mb-4">
        <h3
          className="text-[20px] font-bold text-[#1f2328] flex items-center gap-2"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          <MessageSquare className="w-5 h-5 text-[#0078B8]" />
          Yorumlar ({comments.length})
        </h3>
      </div>

      {/* SonDakika-style Comment Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-[#F9F9F9] border border-[#E1E1E1] rounded-[5px] p-4 mb-6 space-y-3"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            required
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Adınız Soyadınız"
            className="h-[40px] px-3 rounded-[5px] border border-[#E1E1E1] bg-white text-sm text-[#1f2328] focus:border-[#0078B8] outline-none"
          />
          <input
            type="email"
            placeholder="E-posta (isteğe bağlı, yayınlanmaz)"
            className="h-[40px] px-3 rounded-[5px] border border-[#E1E1E1] bg-white text-sm text-[#1f2328] focus:border-[#0078B8] outline-none"
          />
        </div>
        <textarea
          required
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Haber hakkındaki görüşünüzü yazın..."
          className="w-full p-3 rounded-[5px] border border-[#E1E1E1] bg-white text-sm text-[#1f2328] focus:border-[#0078B8] outline-none resize-y"
        />
        <div className="flex items-center justify-between gap-3">
          <span className="text-[12px] text-[#666]">
            {submittedNotice ? (
              <span className="text-[#006633] font-semibold">
                Yorumunuz başarıyla eklendi.
              </span>
            ) : (
              "Yorumlarınız topluluk kurallarına uygun olarak yayınlanır."
            )}
          </span>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 h-[40px] px-6 rounded-[5px] bg-[#0078B8] hover:bg-[#005F96] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            Yorumu Gönder
          </button>
        </div>
      </form>

      {/* SonDakika-style #EEEEEE Comment Cards */}
      <div className="space-y-3.5">
        {comments.map((comment) => (
          <div
            key={comment.id}
            className="bg-[#EEEEEE] rounded-[5px] p-5 border-l-4 border-[#0078B8]"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-[14.5px] text-[#1f2328]">
                {comment.author}
              </span>
              <span className="text-[12px] text-[#666666]">{comment.time}</span>
            </div>
            <p className="text-[14.5px] text-[#2B2F36] leading-[1.55] mb-3">
              {comment.text}
            </p>
            <button
              type="button"
              onClick={() => toggleLike(comment.id)}
              className={`inline-flex items-center gap-1.5 text-[12.5px] font-semibold px-2.5 py-1 rounded transition-colors cursor-pointer ${
                comment.liked
                  ? "bg-[#0078B8] text-white"
                  : "bg-white text-[#444] hover:text-[#0078B8]"
              }`}
            >
              <ThumbsUp className="w-3.5 h-3.5" />
              Beğen ({comment.likes})
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
