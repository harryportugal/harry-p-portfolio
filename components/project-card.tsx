'use client';

import { motion } from 'motion/react';
import { Project } from '@/data/projects';
import { ArrowRight, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/components/language-provider';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const { t, language } = useLanguage();

  const description = language === 'en' ? project.descriptionEn || project.description : language === 'es' ? project.descriptionEs || project.description : project.description;
  const roi = language === 'en' ? project.roiEn || project.roi : language === 'es' ? project.roiEs || project.roi : project.roi;
  const technicalHighlight = language === 'en' ? project.technicalHighlightEn || project.technicalHighlight : language === 'es' ? project.technicalHighlightEs || project.technicalHighlight : project.technicalHighlight;

  return (
    <Link href={`/projects/${project.id}`} className="block">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
        className="group flex flex-col lg:flex-row gap-8 p-6 bg-[#0B0B0B] border border-white/[0.08] rounded-2xl hover:bg-[#0E0E0E] hover:border-white/[0.12] transition-all duration-300 cursor-pointer"
      >
        {/* Visual Placeholder / Thumbnail Area */}
        <div className="lg:w-5/12 bg-[#141414] rounded-xl border border-white/5 flex items-center justify-center min-h-[240px] lg:min-h-[320px] overflow-hidden relative">
          {project.image ? (
            <Image 
              src={project.image} 
              alt={project.title} 
              fill 
              quality={100}
              className={`object-cover grayscale transition-transform duration-700 group-hover:scale-105 ${project.imagePosition || 'object-center'}`}
              referrerPolicy="no-referrer"
              unoptimized
            />
          ) : (
            <>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.02),_transparent_70%)]" />
              <div className="text-neutral-600 font-mono text-sm tracking-widest uppercase opacity-50">
                {project.id}
              </div>
            </>
          )}
        </div>
        
        {/* Content Area */}
        <div className="lg:w-7/12 flex flex-col justify-center py-2">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4">
            <h3 className="text-xl sm:text-2xl font-semibold text-neutral-100 tracking-tight group-hover:text-white transition-colors">
              {project.title}
            </h3>
            <span className="px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-neutral-400 bg-white/5 border border-white/10 rounded-full whitespace-nowrap">
              {project.tag}
            </span>
          </div>

          <p className="text-neutral-400 text-sm leading-relaxed mb-6">
            {description}
          </p>

          <ul className="space-y-3 mb-8">
            <li className="flex items-start gap-2">
              <ChevronRight className="w-4 h-4 text-neutral-500 mt-0.5 shrink-0" />
              <span className="text-sm text-neutral-300">
                <strong className="text-neutral-200 font-medium">{t('cases.roi')}:</strong> {roi}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <ChevronRight className="w-4 h-4 text-neutral-500 mt-0.5 shrink-0" />
              <span className="text-sm text-neutral-300">
                <strong className="text-neutral-200 font-medium">{t('cases.tech')}:</strong> {technicalHighlight}
              </span>
            </li>
          </ul>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {project.stack.map((tech) => (
                <span 
                  key={tech} 
                  className="px-3 py-1.5 text-xs font-medium text-neutral-400 bg-[#111111] border border-white/5 rounded-md whitespace-nowrap"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2 text-sm font-medium text-neutral-400 group-hover:text-white transition-colors">
              Ver detalhes <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
