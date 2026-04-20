'use client';

import { cn } from "@/lib/utils";
import { LogoCloud } from "@/components/ui/logo-cloud-3";
import { useLanguage } from '@/components/language-provider';

const logos = [
  {
    src: "https://svgl.app/library/nvidia-wordmark-light.svg",
    alt: "Nvidia Logo",
  },
  {
    src: "https://svgl.app/library/supabase_wordmark_light.svg",
    alt: "Supabase Logo",
  },
  {
    src: "https://svgl.app/library/openai_wordmark_light.svg",
    alt: "OpenAI Logo",
  },
  {
    src: "https://svgl.app/library/turso-wordmark-light.svg",
    alt: "Turso Logo",
  },
  {
    src: "https://svgl.app/library/vercel_wordmark.svg",
    alt: "Vercel Logo",
  },
  {
    src: "https://svgl.app/library/github_wordmark_light.svg",
    alt: "GitHub Logo",
  },
  {
    src: "https://svgl.app/library/claude-ai-wordmark-icon_light.svg",
    alt: "Claude AI Logo",
  },
  {
    src: "https://svgl.app/library/clerk-wordmark-light.svg",
    alt: "Clerk Logo",
  },
];

export function TrustedBySection() {
  const { t } = useLanguage();

  return (
    <div className="w-full py-12 md:py-32 place-content-center bg-[#050505] relative overflow-hidden">
      <div
        aria-hidden="true"
        className={cn(
          "-z-10 -top-1/2 -translate-x-1/2 pointer-events-none absolute left-1/2 h-[120vmin] w-[120vmin] rounded-b-full",
          "bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05),transparent_50%)]",
          "blur-[30px]"
        )}
      />

      <section className="relative mx-auto max-w-5xl px-6">
        <h2 className="mb-10 text-center font-medium text-white text-3xl tracking-tight md:text-5xl">
          <span className="text-neutral-400">{t('trusted.title1')}</span>
          <br />
          <span className="font-semibold">{t('trusted.title2')}</span>
        </h2>
        <div className="mx-auto my-8 h-px max-w-2xl bg-neutral-800 [mask-image:linear-gradient(to_right,transparent,black,transparent)]" />

        <LogoCloud logos={logos} />

        <div className="mt-8 h-px bg-neutral-800 [mask-image:linear-gradient(to_right,transparent,black,transparent)]" />
      </section>
    </div>
  );
}
