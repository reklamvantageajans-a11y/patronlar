import React from "react";
import { TopicPills } from "@/components/TopicPills";
import { HeroSection } from "@/components/HeroSection";
import { HourlyNewsStream } from "@/components/HourlyNewsStream";
import { MediaShowcase } from "@/components/MediaShowcase";
import {
  NEWS_ARTICLES,
  SLIDER_ARTICLES,
  FEATURED_SIDE_ARTICLES,
  VIDEO_ARTICLES,
  getHourlyGroups,
} from "@/data/news";

export default function HomePage() {
  const hourlyGroups = getHourlyGroups();
  const liveStreamArticles = NEWS_ARTICLES.slice(0, 6);
  const photoArticles = NEWS_ARTICLES.filter((a) => !a.isVideo).slice(0, 4);

  return (
    <>
      <TopicPills />
      <HeroSection
        sliderArticles={SLIDER_ARTICLES}
        sideArticles={FEATURED_SIDE_ARTICLES}
        liveStreamArticles={liveStreamArticles}
      />
      <HourlyNewsStream
        hourlyGroups={hourlyGroups}
        videoArticles={VIDEO_ARTICLES}
        allArticles={NEWS_ARTICLES}
      />
      <MediaShowcase
        videoArticles={VIDEO_ARTICLES}
        photoArticles={photoArticles}
      />
    </>
  );
}
