'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { useLanguage } from '@/components/language-provider';

export function AboutPhilosophy() {
  const { t } = useLanguage();

  return (
    <section className="py-12 md:py-32 px-6 md:px-12 lg:px-24 w-full flex justify-center">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        {/* Left Column: Text */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col space-y-8"
        >
          <div>
            <span className="text-xs font-semibold tracking-widest uppercase text-neutral-500 mb-3 block">
              {t('about.badge')}
            </span>
            <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-neutral-100">
              {t('about.title')}
            </h2>
          </div>

          <div className="space-y-6 text-lg md:text-xl text-neutral-400 font-light leading-relaxed">
            <p>
              {t('about.p1')}
            </p>
            <p>
              {t('about.p2.1')}<span className="text-neutral-200 font-medium">Paga10</span>{t('about.p2.2')}<span className="text-neutral-200 font-medium italic">{t('about.p2.3')}</span>
            </p>
          </div>
        </motion.div>

        {/* Right Column: Bento Grid Images */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-2 gap-4 h-[500px] md:h-[600px] w-full"
        >
          {/* Tall Image (Left) */}
          <div className="col-span-1 h-full relative rounded-2xl overflow-hidden group">
            <Image 
              src="https://i.ibb.co/VcTVB3yj/retouch-2026010604505770.jpg" 
              alt="About Me Image 1" 
              fill 
              unoptimized
              className="object-cover grayscale transition-all duration-700 ease-out"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />
          </div>

          {/* Stacked Images (Right) */}
          <div className="col-span-1 grid grid-rows-2 gap-4 h-full">
            <div className="relative rounded-2xl overflow-hidden group">
              <Image 
                src="https://i.ibb.co/mrdx7GVM/retouch-2026030913053032.jpg" 
                alt="About Me Image 2" 
                fill 
                unoptimized
                className="object-cover grayscale transition-all duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />
            </div>
            <div className="relative rounded-2xl overflow-hidden group">
              <Image 
                src="https://i.ibb.co/60j9BT1M/retouch-2025122003413286.jpg" 
                alt="About Me Image 3" 
                fill 
                unoptimized
                className="object-cover grayscale transition-all duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
