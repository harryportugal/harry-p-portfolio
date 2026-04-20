'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Linkedin, Github, X, Languages } from 'lucide-react';
import { useRef } from 'react';
import { useLanguage } from '@/components/language-provider';

function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  return (
    <div className="flex items-center gap-1 bg-black/40 backdrop-blur-md p-1 rounded-full border border-white/10">
      {(['pt', 'en', 'es'] as const).map((lang) => (
        <button
          key={lang}
          onClick={() => setLanguage(lang)}
          className={`px-3 py-1 text-[10px] font-bold uppercase rounded-full transition-all ${
            language === lang 
              ? 'bg-white text-black' 
              : 'text-neutral-400 hover:text-white'
          }`}
        >
          {lang === 'pt' ? 'PT' : lang.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export function HeroSection() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <section ref={containerRef} className="relative min-h-[100vh] md:min-h-[120vh] w-full overflow-hidden">
      {/* Language Switcher in Hero */}
      <div className="absolute top-6 left-0 right-0 z-50 flex justify-center md:left-auto md:right-6 md:justify-end">
        <LanguageSwitcher />
      </div>

      <motion.div 
        style={{ y }}
        className="absolute inset-0 w-full h-full"
      >
        <Image 
          src="/hero-bg.png"
          alt="Hero Background"
          fill
          priority
          sizes="100vw"
          quality={85}
          className="object-cover object-top"
          referrerPolicy="no-referrer"
        />
      </motion.div>
      
      {/* Gradient fade-out to blend smoothly with the next section and ensure text readability */}
      <div className="absolute bottom-0 left-0 w-full h-64 md:h-[40rem] bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent z-10 pointer-events-none" />

      {/* Content Container - Bottom Left Aligned */}
      <motion.div 
        style={{ opacity }}
        className="absolute inset-0 z-20 flex flex-col justify-end px-6 md:px-12 lg:px-24 pb-16 md:pb-56 lg:pb-80"
      >
        <div className="max-w-4xl">
          
          {/* Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tighter leading-[0.9] mb-3"
          >
            Harry P.
          </motion.h1>
          
          {/* Subtitle */}
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="text-xl md:text-3xl lg:text-4xl text-neutral-300 font-medium leading-tight mb-8 max-w-2xl"
          >
            {t('hero.subtitle')}
          </motion.h2>
          
          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="flex flex-wrap items-center gap-4"
          >
            <div className="relative inline-block group">
              {/* Animated Glow Behind - Constant Animation */}
              <motion.div 
                animate={{ 
                  opacity: [0.2, 0.7, 0.2],
                  scale: [1, 1.08, 1],
                }}
                transition={{ 
                  duration: 5, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="absolute -inset-1 bg-gradient-to-r from-neutral-500 via-white/50 to-neutral-500 rounded-full blur-lg" 
              />
              
              <a 
                href="#cases"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('cases')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="relative inline-flex items-center justify-center gap-2 px-6 py-3 md:px-8 md:py-4 rounded-full border border-white/20 bg-black/60 backdrop-blur-xl text-white font-medium text-sm md:text-base hover:bg-white hover:text-black transition-all duration-300"
              >
                {t('hero.cta')}
                <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <a 
              href="https://drive.google.com/uc?export=download&id=1tcb1kTnIumu3qoZ46UphcTRzNceo8GWp"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 md:px-8 md:py-4 rounded-full border border-white/10 bg-transparent text-neutral-300 font-medium text-sm md:text-base hover:bg-white/5 hover:text-white transition-all duration-300"
            >
              Download CV
            </a>

            {/* Social Media Links */}
            <div className="flex items-center gap-6 ml-2 md:ml-4">
              <a 
                href="https://www.linkedin.com/in/harryportugal/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-white transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.5} />
              </a>
              <a 
                href="https://github.com/harryportugal" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-white transition-colors duration-300"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.5} />
              </a>
              <a 
                href="https://x.com/harryportuga" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-white transition-colors duration-300"
                aria-label="X (Twitter)"
              >
                <X className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.5} />
              </a>
            </div>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}
