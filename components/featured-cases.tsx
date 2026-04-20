'use client';

import { projects } from '@/data/projects';
import { ProjectCard } from './project-card';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { useLanguage } from '@/components/language-provider';

export function FeaturedCases() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.5, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5], [50, 0]);

  return (
    <section ref={containerRef} id="cases" className="py-12 md:py-20 px-6 md:px-12 lg:px-24">
      <motion.div 
        style={{ opacity, y }}
        className="max-w-5xl w-full mx-auto"
      >
        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-neutral-100 mb-4">
            {t('cases.title')}
          </h2>
          <p className="text-neutral-400 text-sm max-w-2xl">
            {t('cases.subtitle')}
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
