'use client';

import { 
  SiN8N, SiSupabase, SiReact, SiNextdotjs, SiTailwindcss, 
  SiOpenai, SiKotlin, SiTypescript, SiPostgresql, SiDocker, 
  SiFigma, SiVercel, SiGithub, SiStripe, SiNotion, 
  SiSlack, SiPython, SiNodedotjs, SiGooglecloud, SiFirebase, 
  SiMongodb, SiRedis, SiGraphql, SiPrisma, SiLinux, 
  SiApple, SiAndroid, SiFramer 
} from 'react-icons/si';
import { FaAws, FaWindows } from 'react-icons/fa';
import { Tweet } from '@/components/ui/tweet';
import { useLanguage } from '@/components/language-provider';

const row1 = [
  { name: "n8n", icon: SiN8N },
  { name: "Supabase", icon: SiSupabase },
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "OpenAI", icon: SiOpenai },
  { name: "Kotlin", icon: SiKotlin },
  { name: "TypeScript", icon: SiTypescript },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Docker", icon: SiDocker },
  { name: "AWS", icon: FaAws },
  { name: "Figma", icon: SiFigma },
  { name: "Vercel", icon: SiVercel },
  { name: "GitHub", icon: SiGithub },
  { name: "Stripe", icon: SiStripe },
];

const row2 = [
  { name: "Notion", icon: SiNotion },
  { name: "Slack", icon: SiSlack },
  { name: "Python", icon: SiPython },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Google Cloud", icon: SiGooglecloud },
  { name: "Firebase", icon: SiFirebase },
  { name: "MongoDB", icon: SiMongodb },
  { name: "Redis", icon: SiRedis },
  { name: "GraphQL", icon: SiGraphql },
  { name: "Prisma", icon: SiPrisma },
  { name: "Linux", icon: SiLinux },
  { name: "Apple", icon: SiApple },
  { name: "Android", icon: SiAndroid },
  { name: "Windows", icon: FaWindows },
  { name: "Framer", icon: SiFramer },
];

export function ArsenalStrip() {
  const { t } = useLanguage();

  return (
    <section 
      className="py-12 md:py-24 overflow-hidden bg-[#050505]"
    >
      <div className="w-full flex flex-col items-center gap-8 md:gap-16">
        
        {/* Tweet Section */}
        <div className="flex max-w-7xl w-full px-4 sm:px-6 md:px-12 lg:px-24 justify-center mb-8 overflow-hidden">
          <Tweet className="w-full" />
        </div>

        <div className="max-w-7xl w-full px-6 md:px-12 lg:px-24">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-neutral-600 uppercase">
            {t('arsenal.title')}
          </h2>
        </div>

        <div className="w-full flex flex-col gap-8 md:gap-12">
          {/* Row 1 - Scrolling Left */}
          <div className="flex overflow-hidden relative w-full py-4">
            <div className="absolute left-0 top-0 bottom-0 w-32 md:w-96 lg:w-[400px] bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent z-10 pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-32 md:w-96 lg:w-[400px] bg-gradient-to-l from-[#050505] via-[#050505]/80 to-transparent z-10 pointer-events-none"></div>
            <div className="flex w-max animate-arsenal-marquee hover:[animation-play-state:paused]">
              {Array(8).fill(0).map((_, i) => (
                <div key={i} className="flex gap-4 md:gap-6 pr-4 md:pr-6">
                  {row1.map((tech, index) => (
                    <div 
                      key={`${tech.name}-${index}`} 
                      className="flex flex-col items-center justify-center gap-4 w-[110px] md:w-[140px] group cursor-pointer flex-shrink-0"
                    >
                      <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-3xl bg-[#0A0A0A] border border-white/[0.05] flex items-center justify-center group-hover:bg-[#121212] group-hover:border-white/[0.15] transition-all duration-700 group-hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] group-hover:-translate-y-1">
                        <tech.icon className="w-8 h-8 md:w-10 md:h-10 text-neutral-400 transition-all duration-700 group-hover:text-white group-hover:scale-110" />
                      </div>
                      <span className="text-[11px] md:text-xs font-medium text-neutral-500 group-hover:text-neutral-300 transition-colors duration-500 tracking-wide">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 - Scrolling Right */}
          <div className="flex overflow-hidden relative w-full py-4">
            <div className="absolute left-0 top-0 bottom-0 w-32 md:w-96 lg:w-[400px] bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent z-10 pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-32 md:w-96 lg:w-[400px] bg-gradient-to-l from-[#050505] via-[#050505]/80 to-transparent z-10 pointer-events-none"></div>
            <div className="flex w-max animate-arsenal-marquee-reverse hover:[animation-play-state:paused]">
              {Array(8).fill(0).map((_, i) => (
                <div key={i} className="flex gap-4 md:gap-6 pr-4 md:pr-6">
                  {row2.map((tech, index) => (
                    <div 
                      key={`${tech.name}-${index}`} 
                      className="flex flex-col items-center justify-center gap-4 w-[110px] md:w-[140px] group cursor-pointer flex-shrink-0"
                    >
                      <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-3xl bg-[#0A0A0A] border border-white/[0.05] flex items-center justify-center group-hover:bg-[#121212] group-hover:border-white/[0.15] transition-all duration-700 group-hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] group-hover:-translate-y-1">
                        <tech.icon className="w-8 h-8 md:w-10 md:h-10 text-neutral-400 transition-all duration-700 group-hover:text-white group-hover:scale-110" />
                      </div>
                      <span className="text-[11px] md:text-xs font-medium text-neutral-500 group-hover:text-neutral-300 transition-colors duration-500 tracking-wide">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
