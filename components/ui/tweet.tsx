"use client";

import { enrichTweet, type EnrichedTweet } from "react-tweet";
import { cn } from "@/lib/utils";
import { Check, Link2 } from "lucide-react";
import { SiX } from "@icons-pack/react-simple-icons";
import { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/components/language-provider";

const VerifiedBadge = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 22 22"
    className={className}
    fill="currentColor"
    aria-label="Verified account"
    role="img"
  >
    <path d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.687.878.633.132 1.29.084 1.897-.136.274.586.705 1.084 1.246 1.439.54.354 1.17.551 1.816.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.604.239 1.266.296 1.903.164.636-.132 1.22-.447 1.68-.907.46-.46.776-1.044.908-1.681s.075-1.299-.165-1.903c.586-.274 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816zM9.662 14.85l-3.429-3.428 1.293-1.302 2.072 2.072 4.4-4.794 1.347 1.246z" />
  </svg>
);

const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  }
  return num.toString();
};

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const hours = date.getUTCHours();
  const minutes = date.getUTCMinutes();
  const ampm = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 || 12;
  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const month = monthNames[date.getUTCMonth()];
  const day = date.getUTCDate();
  const year = date.getUTCFullYear();

  return `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm} · ${month} ${day}, ${year}`;
};

const TweetHeader = ({ tweet }: { tweet: EnrichedTweet }) => (
  <div className="flex items-start justify-between gap-4 w-full">
    <div className="flex items-center gap-3 min-w-0 flex-1">
      <div className="relative h-[42px] w-[42px] shrink-0">
        <Image
          src={tweet.user.profile_image_url_https}
          alt={tweet.user.name}
          fill
          className="rounded-full object-cover"
          unoptimized
        />
      </div>
      <div className="flex flex-col min-w-0 flex-1">
        <span className="flex items-center gap-1 text-[15px] font-semibold text-neutral-100 truncate">
          <span className="truncate">{tweet.user.name}</span>
          {(tweet.user.verified || tweet.user.is_blue_verified) && (
            <VerifiedBadge className="size-4 text-[#1C9BF1] shrink-0" />
          )}
        </span>
        <span className="-mt-0.5 text-[14px] text-neutral-500 truncate">
          @{tweet.user.screen_name}
        </span>
      </div>
    </div>
    <a href={tweet.url} target="_blank" rel="noopener noreferrer" className="shrink-0">
      <SiX className="size-5 text-neutral-500 hover:text-neutral-300 transition-colors" />
    </a>
  </div>
);

const TweetBody = ({ tweet }: { tweet: EnrichedTweet }) => (
  <p 
    className="mt-4 text-[15px] sm:text-[16px] leading-relaxed text-neutral-200 font-light whitespace-pre-wrap"
    style={{ wordBreak: 'break-word', overflowWrap: 'anywhere' }}
  >
    {tweet.entities.map((entity, idx) => {
      switch (entity.type) {
        case "url":
        case "symbol":
        case "hashtag":
        case "mention":
          return (
            <a
              key={idx}
              href={entity.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1C9BF1] hover:underline"
            >
              {entity.text}
            </a>
          );
        case "text":
          return (
            <span
              key={idx}
              dangerouslySetInnerHTML={{ __html: entity.text }}
            />
          );
        default:
          return null;
      }
    })}
  </p>
);

interface TweetFooterProps {
  tweet: EnrichedTweet;
  showDate?: boolean;
}

const TweetFooter = ({
  tweet,
  showDate = true,
}: TweetFooterProps) => {
  if (!showDate) return null;

  return (
    <>
      <div className="mt-4">
        <time
          className="text-[14px] text-neutral-500"
          dateTime={tweet.created_at}
        >
          {formatDate(tweet.created_at)}
        </time>
      </div>
      <div className="mt-4 flex gap-6 text-[14px] text-neutral-500 border-t border-white/10 pt-4">
        <span className="flex items-center gap-1.5">
          <strong className="text-neutral-200 font-semibold">1.2k</strong> Reposts
        </span>
        <span className="flex items-center gap-1.5">
          <strong className="text-neutral-200 font-semibold">4.5k</strong> Likes
        </span>
      </div>
    </>
  );
};

interface TweetContentProps {
  tweet: EnrichedTweet;
  className?: string;
  showDate?: boolean;
}

const TweetContent = ({
  tweet,
  className,
  showDate,
}: TweetContentProps) => {
  return (
    <div
      className={cn(
        "w-full mx-auto min-w-0 max-w-[calc(100vw-2rem)] sm:max-w-[600px] rounded-2xl p-4 sm:p-6 bg-[#0B0B0B] border border-white/[0.08] shadow-2xl overflow-hidden box-border",
        className
      )}
    >
      <TweetHeader tweet={tweet} />
      <TweetBody tweet={tweet} />
      <TweetFooter
        tweet={tweet}
        showDate={showDate}
      />
    </div>
  );
};

interface TweetProps {
  id?: string;
  className?: string;
  showDate?: boolean;
}

export function Tweet({
  id = "123",
  className,
  showDate = true,
}: TweetProps) {
  const { language } = useLanguage();

  const tweetTexts: Record<string, string> = {
    pt: "A maioria dos devs vende horas de código. Eu construo infraestrutura de lucro. Orquestrando GenAI, Edge AI e hiper-automação para zerar OpEx e acelerar o Time-to-Market de operações globais. 19yo. Based in Brazil. Ship fast, scale quietly.",
    en: "Most devs sell coding hours. I build profit infrastructure. Orchestrating GenAI, Edge AI, and hyper-automation to zero out OpEx and accelerate Time-to-Market for global operations. 19yo. Based in Brazil. Ship fast, scale quietly.",
    es: "La mayoría de los desarrolladores venden horas de código. Yo construyo infraestructura de ganancias. Orquestando GenAI, Edge AI e hiperautomatización para reducir OpEx a cero y acelerar el Time-to-Market de operaciones globales. 19yo. Based in Brazil. Ship fast, scale quietly."
  };

  const tweet = {
    id_str: id,
    text: tweetTexts[language] || tweetTexts['pt'],
    created_at: "Mon Mar 04 18:30:00 +0000 2025",
    favorite_count: 4500,
    conversation_count: 142,
    lang: language,
    display_text_range: [0, 250] as [number, number],
    entities: { hashtags: [], urls: [], user_mentions: [], symbols: [] },
    user: {
      id_str: "12345",
      name: "Harry P.",
      profile_image_url_https: "https://i.ibb.co/Ndz0tHm3/retouch-2026031715362869.jpg",
      screen_name: "euharryp",
      verified: false,
      is_blue_verified: true,
      profile_image_shape: "Circle" as const,
    },
    edit_control: { edit_tweet_ids: [id], editable_until_msecs: "0", is_edit_eligible: false, edits_remaining: "0" },
    isEdited: false,
    isStaleEdit: false,
  };
  const enrichedTweet = enrichTweet(tweet as any);

  return (
    <TweetContent
      tweet={enrichedTweet}
      className={className}
      showDate={showDate}
    />
  );
}
