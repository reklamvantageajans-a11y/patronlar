import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Clock, MessageSquare, ChevronRight, BookmarkCheck, Newspaper } from "lucide-react";
import { NEWS_ARTICLES, getArticleBySlug } from "@/data/news";
import { TopicPills } from "@/components/TopicPills";
import { NewsImage } from "@/components/NewsImage";
import { NewsCard } from "@/components/NewsCard";
import { ShareBar, CommentSection } from "@/components/ArticleInteractions";

export async function generateStaticParams() {
  return NEWS_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return { title: "Haber Bulunamadı" };
  }
  return {
    title: article.title,
    description: article.spot,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const inlineRelated =
    (article.relatedSlug && getArticleBySlug(article.relatedSlug)) ||
    NEWS_ARTICLES.find((a) => a.slug !== article.slug && a.categorySlug === article.categorySlug) ||
    NEWS_ARTICLES.find((a) => a.slug !== article.slug);

  const sidebarArticles = NEWS_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 6);
  const bottomRelated = NEWS_ARTICLES.filter(
    (a) => a.slug !== article.slug && a.slug !== inlineRelated?.slug
  ).slice(6, 12);

  return (
    <>
      <TopicPills />

      <div className="pg-container pt-2 pb-14">
        {/* Exact SonDakika 1060px detail split: 740px main + 20px gap + 300px sidebar */}
        <div className="flex flex-col lg:flex-row gap-5 items-start">
          {/* MAIN ARTICLE COLUMN (740px) */}
          <article className="w-full lg:w-[740px] shrink-0">
            {/* Breadcrumb (.breadcrumb) */}
            <nav
              aria-label="Sayfa Yolu"
              className="flex flex-wrap items-center gap-1.5 text-[13.5px] text-[#595959] mb-3"
            >
              <Link href="/" className="hover:text-[#0078B8] transition-colors">
                Ana Sayfa
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#999]" />
              <Link
                href={`/kategori/${article.categorySlug}`}
                className="font-semibold text-[#0078B8] hover:underline"
              >
                {article.category}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#999]" />
              <span className="text-[#888] line-clamp-1 max-w-[340px]">
                {article.title}
              </span>
            </nav>

            {/* Headline (SonDakika h1.haber_baslik) */}
            <h1
              className="text-[28px] sm:text-[36px] lg:text-[40px] font-bold text-[#14171A] leading-[1.2] tracking-[-0.02em] mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {article.title}
            </h1>

            {/* Iconic SonDakika `.google-pref-bar` CTA (inverts to dark on hover) */}
            <a
              href="https://news.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 w-full rounded-[12px] border border-[#C8C8C8] bg-white hover:bg-[#11151A] hover:border-[#11151A] px-5 py-3.5 mb-5 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-[#F1F5F9] group-hover:bg-white/15 flex items-center justify-center text-[#0078B8] group-hover:text-[#4DC0FF] shrink-0">
                  <Newspaper className="w-4 h-4" />
                </span>
                <span className="text-[14.5px] sm:text-[16px] font-medium text-[#111111] group-hover:text-white transition-colors">
                  <strong>Patronlar Gündemi</strong> haberlerini Google Haberler&apos;de takip edin
                </span>
              </div>
              <span className="shrink-0 text-[12.5px] font-bold text-[#0078B8] group-hover:text-[#4DC0FF]">
                Abone Ol →
              </span>
            </a>

            {/* Hero Image (740x460 aspect) */}
            <div className="relative w-full aspect-[740/460] rounded-[4px] overflow-hidden bg-[#11151A] mb-4">
              <NewsImage
                src={article.image}
                alt={article.title}
                priority
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-[3px] bg-[#0078B8] text-white text-[11.5px] font-bold uppercase">
                {article.category}
              </span>
            </div>

            {/* Metadata & Share Bar (SonDakika .hbptDate .detay-verisi) */}
            <div className="flex flex-wrap items-center justify-between gap-3 py-3 mb-5 border-y border-[#E6E6E6]">
              <div className="flex flex-wrap items-center gap-4 text-[13.5px] text-[#595959]">
                <time className="inline-flex items-center gap-1.5 font-semibold text-[#272727]">
                  <Clock className="w-4 h-4 text-[#0078B8]" />
                  {article.date} · {article.time}
                </time>
                <span className="text-[#888]">Okuma süresi: {article.readTime}</span>
                <a
                  href="#cmt-box"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#272727] hover:text-[#0078B8] transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#0078B8]" />
                  Yorum Yap
                </a>
              </div>

              <ShareBar title={article.title} />
            </div>

            {/* Lead / Spot (SonDakika #spot.haber_ozet 20px) */}
            <h2 className="text-[19px] sm:text-[20.5px] font-medium text-[#111111] leading-[1.45] mb-6">
              {article.spot}
            </h2>

            {/* Article Body (18px, 1.6 line-height) */}
            <div className="space-y-5 text-[17.5px] text-[#222222] leading-[1.68]">
              {article.body.map((paragraph, idx) => (
                <React.Fragment key={idx}>
                  <p>{paragraph}</p>

                  {/* Inline Related News Card (exact SonDakika `a.spot` #EBEBEB card after 2nd paragraph) */}
                  {idx === 1 && inlineRelated && (
                    <Link
                      href={`/haber/${inlineRelated.slug}`}
                      className="group my-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 bg-[#EBEBEB] hover:bg-[#E2E6EA] rounded-[5px] p-3 border-l-4 border-[#0078B8] transition-colors"
                    >
                      <div className="w-full sm:w-[210px] aspect-[220/124] rounded-[3px] overflow-hidden shrink-0 bg-black">
                        <NewsImage
                          src={inlineRelated.image}
                          alt={inlineRelated.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase text-[#CC0700] mb-1">
                          <BookmarkCheck className="w-3.5 h-3.5" />
                          İLGİLİ HABER · {inlineRelated.category}
                        </span>
                        <div className="text-[17px] font-semibold text-[#1f2328] leading-[1.35] group-hover:text-[#0078B8] transition-colors">
                          {inlineRelated.title}
                        </div>
                      </div>
                    </Link>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Source Attribution & SEO Tags */}
            <div className="mt-7 pt-5 border-t border-[#E6E6E6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-[13.5px] font-semibold text-[#595959]">
                Kaynak: <span className="text-[#1f2328]">{article.source}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {article.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/arama?q=${encodeURIComponent(tag)}`}
                    className="px-2.5 py-1 rounded bg-[#F2F4F7] hover:bg-[#0078B8] text-[#333333] hover:text-white text-[12px] font-semibold transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </div>

            {/* Interactive Comments Box */}
            <CommentSection />

            {/* Bottom "İlginizi Çekebilir" Related Grid */}
            <section className="mt-10 pt-7 border-t border-[#E6E6E6]" aria-label="İlginizi Çekebilir">
              <div className="w-full h-[42px] bg-[#EEEEEE] border-l-[4px] border-[#0078B8] flex items-center px-3 mb-5">
                <h3
                  className="text-[20px] font-bold text-[#1f2328]"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  İlginizi Çekebilir
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {bottomRelated.map((item) => (
                  <NewsCard key={item.id} article={item} variant="standard" />
                ))}
              </div>
            </section>
          </article>

          {/* RIGHT SIDEBAR (300px, mirrors SonDakika detail sidebar stacked cards) */}
          <aside className="w-full lg:w-[300px] shrink-0 space-y-5">
            <div className="w-full h-[42px] bg-[#EEEEEE] border-l-[4px] border-[#CC0700] flex items-center justify-between px-3">
              <h3 className="text-[15px] font-bold uppercase tracking-wide text-[#1f2328]">
                Son Dakika İş Dünyası
              </h3>
              <Link
                href="/kategori/son-dakika"
                className="text-[12px] font-semibold text-[#0078B8] hover:underline"
              >
                Tümü
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {sidebarArticles.map((item) => (
                <NewsCard key={item.id} article={item} variant="standard" />
              ))}
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
