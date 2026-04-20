'use client';

import { motion } from 'motion/react';
import { Workflow, BrainCircuit, Layers } from 'lucide-react';
import { useLanguage } from '@/components/language-provider';

const services = [
  {
    title: "Enterprise Hyper-Automation",
    description: "Substituição de gargalos humanos por pipelines invisíveis e tolerantes a falhas.",
    icon: Workflow,
    tags: ["n8n", "Supabase", "API Integration"]
  },
  {
    title: "Applied AI & LLM Orchestration",
    description: "Implementação de Inteligência Artificial para tomada de decisão autônoma.",
    icon: BrainCircuit,
    tags: ["OpenAI", "Claude 3.5", "Gemini", "Edge AI"]
  },
  {
    title: "High-Performance SaaS Architecture",
    description: "Desenvolvimento Front-end de elite para validação rápida de PMF.",
    icon: Layers,
    tags: ["React", "Next.js", "Tailwind CSS", "TypeScript"]
  }
];

export function ServicesSection() {
  const { t } = useLanguage();

  const translatedServices = [
    {
      ...services[0],
      title: t('services.s1.title'),
      description: t('services.s1.desc'),
    },
    {
      ...services[1],
      title: t('services.s2.title'),
      description: t('services.s2.desc'),
    },
    {
      ...services[2],
      title: t('services.s3.title'),
      description: t('services.s3.desc'),
    }
  ];

  return (
    <section className="py-12 md:py-24 bg-[#050505] text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-12 md:mb-20">
          <h2 className="text-4xl md:text-6xl font-medium tracking-tight mb-6">
            {t('services.title')}
          </h2>
          <p className="text-neutral-400 text-xl max-w-2xl">
            {t('services.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {translatedServices.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0, backgroundColor: "rgba(255, 255, 255, 0.04)" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative p-8 rounded-[2rem] bg-white/[0.02] border border-white/[0.08] backdrop-blur-2xl overflow-hidden hover:bg-white/[0.04] transition-all duration-500"
            >
              {/* Liquid Glass Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent opacity-50" />
              
              <div className="relative z-10 h-full flex flex-col">
                <div className="flex justify-start items-start mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/[0.05] flex items-center justify-center">
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                </div>

                <div className="mb-8 flex-grow">
                  <p className="text-[10px] uppercase tracking-widest text-neutral-600 mb-3">{t('services.variant').replace('{n}', (index + 1).toString())}</p>
                  <h3 className="text-2xl font-medium mb-4 text-white tracking-tight">{service.title}</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mb-8">
                  {service.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.05] text-[10px] font-medium text-neutral-500 whitespace-nowrap">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="border-t border-white/[0.05] pt-6 flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium text-white">{t('services.premium')}</p>
                    <p className="text-[10px] text-neutral-600 uppercase tracking-wider">{t('services.tier')}</p>
                  </div>
                  <a 
                    href="https://wa.me/5571992383038" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-white text-black text-xs font-semibold hover:bg-neutral-200 transition-colors"
                  >
                    {t('services.apply')}
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
