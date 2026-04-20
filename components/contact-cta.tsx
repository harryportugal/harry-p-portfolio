'use client';

import { motion } from 'motion/react';
import { Github, Linkedin, X } from 'lucide-react';
import { useLanguage } from '@/components/language-provider';

export function ContactCTA() {
  const { t } = useLanguage();

  return (
    <footer className="pt-12 md:pt-20 pb-10 px-6 md:px-12 lg:px-24">
      <div className="max-w-5xl w-full border-t border-white/[0.08] pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-3"
        >
          <div className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neutral-400 opacity-20"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-neutral-500"></span>
          </div>
          <a href="https://wa.me/5571992383038" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-neutral-300 hover:text-white transition-colors">
            {t('contact.cta')}
          </a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-5"
        >
          <a href="https://www.linkedin.com/in/harryportugal/" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-neutral-300 transition-colors">
            <Linkedin className="w-4 h-4" />
          </a>
          <a href="https://github.com/harryportugal" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-neutral-300 transition-colors">
            <Github className="w-4 h-4" />
          </a>
          <a href="https://x.com/harryportuga" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-neutral-300 transition-colors">
            <X className="w-4 h-4" />
          </a>
        </motion.div>

      </div>
    </footer>
  );
}
