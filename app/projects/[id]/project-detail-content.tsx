'use client';

import { motion } from 'motion/react';
import { Project } from '@/data/projects';
import { ArrowLeft, ExternalLink, Calendar, Target, Layers, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/components/language-provider';

interface ProjectDetailContentProps {
  project: Project;
}

export function ProjectDetailContent({ project }: ProjectDetailContentProps) {
  const { t, language } = useLanguage();

  const description = language === 'en' ? project.descriptionEn || project.description : language === 'es' ? project.descriptionEs || project.description : project.description;
  const roi = language === 'en' ? project.roiEn || project.roi : language === 'es' ? project.roiEs || project.roi : project.roi;
  const technicalHighlight = language === 'en' ? project.technicalHighlightEn || project.technicalHighlight : language === 'es' ? project.technicalHighlightEs || project.technicalHighlight : project.technicalHighlight;
  const scope = language === 'en' ? project.scopeEn || project.scope : language === 'es' ? project.scopeEs || project.scope : project.scope;
  const roadmap = language === 'en' ? project.roadmapEn || project.roadmap : language === 'es' ? project.roadmapEs || project.roadmap : project.roadmap;

  return (
    <div className="min-h-screen bg-[#050505] text-neutral-200 selection:bg-white/20 selection:text-white pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link 
            href="/"
            className="flex items-center gap-2 text-sm font-medium text-neutral-400 hover:text-white transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            {t('nav.back')}
          </Link>
          <div className="flex items-center gap-4">
            <span className="px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-neutral-400 bg-white/5 border border-white/10 rounded-full">
              {project.tag}
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 pt-12 md:pt-20">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-16"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6">
            {project.title}
          </h1>
          <p className="text-xl text-neutral-400 leading-relaxed max-w-3xl">
            {description}
          </p>
          
          {project.link && project.link !== "#" && (
            <div className="mt-8">
              <a 
                href={project.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black text-sm font-medium rounded-full hover:bg-neutral-200 transition-colors"
              >
                {t('cases.visit')} <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}
        </motion.div>

        {/* Image */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="relative aspect-video w-full bg-[#111] rounded-2xl border border-white/5 overflow-hidden mb-20"
        >
          {project.image ? (
            <Image 
              src={project.image} 
              alt={project.title} 
              fill 
              quality={100}
              className={`object-cover ${project.imagePosition || 'object-center'}`}
              referrerPolicy="no-referrer"
              unoptimized
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-neutral-600 font-mono tracking-widest uppercase opacity-50">
                {project.id} Visual
              </div>
            </div>
          )}
        </motion.div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="md:col-span-2 space-y-12"
          >
            {/* Scope */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                  <Target className="w-5 h-5 text-neutral-300" />
                </div>
                <h2 className="text-2xl font-semibold text-white tracking-tight">{t('cases.scope')}</h2>
              </div>
              <div className="prose prose-invert prose-neutral max-w-none">
                <p className="text-neutral-400 leading-relaxed">{scope}</p>
              </div>
            </section>

            {/* Roadmap */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                  <Calendar className="w-5 h-5 text-neutral-300" />
                </div>
                <h2 className="text-2xl font-semibold text-white tracking-tight">{t('cases.roadmap')}</h2>
              </div>
              <div className="prose prose-invert prose-neutral max-w-none">
                <p className="text-neutral-400 leading-relaxed">{roadmap}</p>
              </div>
            </section>
          </motion.div>

          {/* Sidebar */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            className="space-y-8"
          >
            {/* Stack */}
            <div className="p-6 bg-[#0A0A0A] border border-white/5 rounded-2xl">
              <div className="flex items-center gap-3 mb-6">
                <Layers className="w-5 h-5 text-neutral-400" />
                <h3 className="text-lg font-medium text-white">{t('cases.stack')}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span 
                    key={tech} 
                    className="px-3 py-1.5 text-xs font-medium text-neutral-400 bg-[#141414] border border-white/5 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Highlights */}
            <div className="p-6 bg-[#0A0A0A] border border-white/5 rounded-2xl space-y-6">
              <div>
                <h3 className="text-sm font-medium text-neutral-500 uppercase tracking-wider mb-2">{t('cases.roi')}</h3>
                <p className="text-neutral-300 text-sm leading-relaxed">{roi}</p>
              </div>
              <div className="w-full h-px bg-white/5" />
              <div>
                <h3 className="text-sm font-medium text-neutral-500 uppercase tracking-wider mb-2">{t('cases.tech')}</h3>
                <p className="text-neutral-300 text-sm leading-relaxed">{technicalHighlight}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
