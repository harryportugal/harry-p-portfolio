'use client';

import { HeroSection } from '@/components/hero-section';
import { ServicesSection } from '@/components/services-section';
import { ArsenalStrip } from '@/components/arsenal-strip';
import { FeaturedCases } from '@/components/featured-cases';
import { ExperienceEducation } from '@/components/experience-education';
import { TrustedBySection } from '@/components/trusted-by-section';
import { AboutPhilosophy } from '@/components/about-philosophy';
import { TestimonialsSection } from '@/components/testimonials-section';
import { ContactCTA } from '@/components/contact-cta';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] selection:bg-white/20 selection:text-white flex flex-col items-center">
      <div className="w-full flex flex-col items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="w-full">
          <HeroSection />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="w-full">
          <ServicesSection />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="w-full">
          <ArsenalStrip />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="w-full">
          <FeaturedCases />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="w-full">
          <ExperienceEducation />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="w-full">
          <TrustedBySection />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="w-full">
          <TestimonialsSection />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="w-full">
          <AboutPhilosophy />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="w-full">
          <ContactCTA />
        </motion.div>
      </div>
    </main>
  );
}
