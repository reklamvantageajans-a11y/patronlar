import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { HourlyNewsStream } from "@/components/HourlyNewsStream";
import { MediaShowcase } from "@/components/MediaShowcase";
import {
  NEWS_ARTICLES,
  SLIDER_ARTICLES,
  FEATURED_SIDE_ARTICLES,
  VIDEO_ARTICLES,
  getCategoryGroups,
} from "@/data/news";

export default function HomePage() {
  const categoryGroups = getCategoryGroups();
  const topArticles = NEWS_ARTICLES.filter(
    (a) => !a.isFeaturedSide && a.id !== SLIDER_ARTICLES[0]?.id
  ).slice(0, 4);
  const liveStreamArticles = NEWS_ARTICLES.slice(0, 6);
  const photoArticles = NEWS_ARTICLES.filter((a) => !a.isVideo).slice(0, 4);

  return (
    <>
      <HeroSection
        topArticles={topArticles}
        sliderArticles={SLIDER_ARTICLES}
        sideArticles={FEATURED_SIDE_ARTICLES}
        liveStreamArticles={liveStreamArticles}
      />
      <HourlyNewsStream
        categoryGroups={categoryGroups}
        videoArticles={VIDEO_ARTICLES}
      />
      <MediaShowcase
        videoArticles={VIDEO_ARTICLES}
        photoArticles={photoArticles}
      />
    </>
  );
}
