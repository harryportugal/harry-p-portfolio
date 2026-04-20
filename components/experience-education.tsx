'use client';

import { motion } from 'motion/react';
import { useLanguage } from '@/components/language-provider';

const MetaLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z"/>
  </svg>
);

const GoogleCloudLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12.19 2.38a9.344 9.344 0 0 0-9.234 6.893c.053-.02-.055.013 0 0-3.875 2.551-3.922 8.11-.247 10.941l.006-.007-.007.03a6.717 6.717 0 0 0 4.077 1.356h5.173l.03.03h5.192c6.687.053 9.376-8.605 3.835-12.35a9.365 9.365 0 0 0-2.821-4.552l-.043.043.006-.05A9.344 9.344 0 0 0 12.19 2.38zm-.358 4.146c1.244-.04 2.518.368 3.486 1.15a5.186 5.186 0 0 1 1.862 4.078v.518c3.53-.07 3.53 5.262 0 5.193h-5.193l-.008.009v-.04H6.785a2.59 2.59 0 0 1-1.067-.23h.001a2.597 2.597 0 1 1 3.437-3.437l3.013-3.012A6.747 6.747 0 0 0 8.11 8.24c.018-.01.04-.026.054-.023a5.186 5.186 0 0 1 3.67-1.69z"/>
  </svg>
);

const AWSLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M6.763 10.036c0 .296.032.535.088.71.064.176.144.368.256.576.04.063.056.127.056.183 0 .08-.048.16-.152.24l-.503.335a.383.383 0 0 1-.208.072c-.08 0-.16-.04-.239-.112a2.47 2.47 0 0 1-.287-.375 6.18 6.18 0 0 1-.248-.471c-.622.734-1.405 1.101-2.347 1.101-.67 0-1.205-.191-1.596-.574-.391-.384-.59-.894-.59-1.533 0-.678.239-1.23.726-1.644.487-.415 1.133-.623 1.955-.623.272 0 .551.024.846.064.296.04.6.104.918.176v-.583c0-.607-.127-1.03-.375-1.277-.255-.248-.686-.367-1.3-.367-.28 0-.568.031-.863.103-.295.072-.583.16-.862.272a2.287 2.287 0 0 1-.28.104.488.488 0 0 1-.127.023c-.112 0-.168-.08-.168-.247v-.391c0-.128.016-.224.056-.28a.597.597 0 0 1 .224-.167c.279-.144.614-.264 1.005-.36a4.84 4.84 0 0 1 1.246-.151c.95 0 1.644.216 2.091.647.439.43.662 1.085.662 1.963v2.586zm-3.24 1.214c.263 0 .534-.048.822-.144.287-.096.543-.271.758-.51.128-.152.224-.32.272-.512.047-.191.08-.423.08-.694v-.335a6.66 6.66 0 0 0-.735-.136 6.02 6.02 0 0 0-.75-.048c-.535 0-.926.104-1.19.32-.263.215-.39.518-.39.917 0 .375.095.655.295.846.191.2.47.296.838.296zm6.41.862c-.144 0-.24-.024-.304-.08-.064-.048-.12-.16-.168-.311L7.586 5.55a1.398 1.398 0 0 1-.072-.32c0-.128.064-.2.191-.2h.783c.151 0 .255.025.31.08.065.048.113.16.16.312l1.342 5.284 1.245-5.284c.04-.16.088-.264.151-.312a.549.549 0 0 1 .32-.08h.638c.152 0 .256.025.32.08.063.048.12.16.151.312l1.261 5.348 1.381-5.348c.048-.16.104-.264.16-.312a.52.52 0 0 1 .311-.08h.743c.127 0 .2.065.2.2 0 .04-.009.08-.017.128a1.137 1.137 0 0 1-.056.2l-1.923 6.17c-.048.16-.104.263-.168.311a.51.51 0 0 1-.303.08h-.687c-.151 0-.255-.024-.32-.08-.063-.056-.119-.16-.15-.32l-1.238-5.148-1.23 5.14c-.04.16-.087.264-.15.32-.065.056-.177.08-.32.08zm10.256.215c-.415 0-.83-.048-1.229-.143-.399-.096-.71-.2-.918-.32-.128-.071-.215-.151-.247-.223a.563.563 0 0 1-.048-.224v-.407c0-.167.064-.247.183-.247.048 0 .096.008.144.024.048.016.12.048.2.08.271.12.566.215.878.279.319.064.63.096.95.096.502 0 .894-.088 1.165-.264a.86.86 0 0 0 .415-.758.777.777 0 0 0-.215-.559c-.144-.151-.416-.287-.807-.415l-1.157-.36c-.583-.183-1.014-.454-1.277-.813a1.902 1.902 0 0 1-.4-1.158c0-.335.073-.63.216-.886.144-.255.335-.479.575-.654.24-.184.51-.32.83-.415.32-.096.655-.136 1.006-.136.175 0 .359.008.535.032.183.024.35.056.518.088.16.04.312.08.455.127.144.048.256.096.336.144a.69.69 0 0 1 .24.2.43.43 0 0 1 .071.263v.375c0 .168-.064.256-.184.256a.83.83 0 0 1-.303-.096 3.652 3.652 0 0 0-1.532-.311c-.455 0-.815.071-1.062.223-.248.152-.375.383-.375.71 0 .224.08.416.24.567.159.152.454.304.877.44l1.134.358c.574.184.99.44 1.237.767.247.327.367.702.367 1.117 0 .343-.072.655-.207.926-.144.272-.336.511-.583.703-.248.2-.543.343-.886.447-.36.111-.734.167-1.142.167zM21.698 16.207c-2.626 1.94-6.442 2.969-9.722 2.969-4.598 0-8.74-1.7-11.87-4.526-.247-.223-.024-.527.272-.351 3.384 1.963 7.559 3.153 11.877 3.153 2.914 0 6.114-.607 9.06-1.852.439-.2.814.287.383.607zM22.792 14.961c-.336-.43-2.22-.207-3.074-.103-.255.032-.295-.192-.063-.36 1.5-1.053 3.967-.75 4.254-.399.287.36-.08 2.826-1.485 4.007-.215.184-.423.088-.327-.151.32-.79 1.03-2.57.695-2.994z"/>
  </svg>
);

const StanfordLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle" fontFamily="serif" fontWeight="bold" fontSize="18">S</text>
  </svg>
);

const experiences = [
  {
    title: "Senior Solutions Architect & Lead Automation Engineer",
    company: "Independent Consultant (Global)",
    period: "2022 – Presente",
    description: "Orquestração de sistemas autônomos e arquiteturas híbridas (GenAI + Engenharia Tradicional) para clientes B2B e operações SaaS.",
    impact: [
      "Redução de OpEx estrutural através de hiper-automação (n8n, Supabase, Webhooks).",
      "Implementação de pipelines de OCR e Visão Computacional, eliminando milhares de horas mensais de Data Entry em setores jurídicos e de energia.",
      "Aceleração radical de Time-to-Market (TTM) utilizando Vibe Coding para gerar interfaces React/Next.js de alta fidelidade e infraestruturas serverless."
    ]
  },
  {
    title: "Full-Stack & Mobile Edge Engineer",
    company: "Tech Ventures & Startups",
    period: "2018 – 2022",
    description: "Desenvolvimento de aplicações nativas e plataformas web com foco em alta performance e processamento local.",
    impact: [
      "Arquitetura de pipelines de Visão Computacional 100% on-device (Edge AI) para aplicativos móveis, garantindo latência zero e conformidade com LGPD/GDPR.",
      "Desenvolvimento de motores de renderização complexos (Infinite Canvas) e gestão de estado no Front-end."
    ]
  }
];

const certifications = [
  {
    course: "Generative AI with Large Language Models",
    institution: "DeepLearning.AI & AWS",
    focus: "Orquestração avançada, Fine-Tuning e ciclo de vida de LLMs em produção.",
    logo: AWSLogo
  },
  {
    course: "Machine Learning Specialization",
    institution: "Stanford University",
    focus: "Fundamentos matemáticos de IA, Visão Computacional e Modelos Preditivos.",
    logo: StanfordLogo
  },
  {
    course: "Professional Cloud Architect",
    institution: "Google Cloud",
    focus: "Design de infraestrutura escalável, segurança e arquiteturas Serverless.",
    logo: GoogleCloudLogo
  },
  {
    course: "Meta Front-End Developer Professional Certificate",
    institution: "Meta",
    focus: "Arquitetura avançada em React, State Management complexo e engenharia de UI/UX de nível corporativo (Enterprise-grade).",
    logo: MetaLogo
  }
];

export function ExperienceEducation() {
  const { t } = useLanguage();

  const translatedExperiences = [
    {
      title: t('exp.c1.title'),
      company: t('exp.c1.company'),
      period: t('exp.c1.period'),
      description: t('exp.c1.desc'),
      impact: [
        t('exp.c1.i1'),
        t('exp.c1.i2'),
        t('exp.c1.i3')
      ]
    },
    {
      title: t('exp.c2.title'),
      company: t('exp.c2.company'),
      period: t('exp.c2.period'),
      description: t('exp.c2.desc'),
      impact: [
        t('exp.c2.i1'),
        t('exp.c2.i2')
      ]
    }
  ];

  const translatedCertifications = [
    {
      ...certifications[0],
      course: t('edu.c1.course'),
      focus: t('edu.c1.focus')
    },
    {
      ...certifications[1],
      course: t('edu.c2.course'),
      focus: t('edu.c2.focus')
    },
    {
      ...certifications[2],
      course: t('edu.c3.course'),
      focus: t('edu.c3.focus')
    },
    {
      ...certifications[3],
      course: t('edu.c4.course'),
      focus: t('edu.c4.focus')
    }
  ];

  return (
    <section className="py-12 md:py-24 px-6 md:px-12 lg:px-24 bg-[#050505] text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Professional Experience */}
          <div>
            <h2 className="text-3xl font-bold mb-12">{t('exp.title')}</h2>
            <div className="relative pl-10 md:pl-12">
              {/* Glowing Line */}
              <div className="absolute left-[11px] top-2 bottom-0 w-[2px] bg-gradient-to-b from-neutral-400 via-neutral-800/50 to-transparent" />
              <div className="absolute left-[11px] top-2 bottom-0 w-[2px] bg-gradient-to-b from-neutral-400/40 via-neutral-500/10 to-transparent blur-[4px]" />
              
              {translatedExperiences.map((exp, index) => (
                <div key={index} className="mb-16 relative group">
                  {/* Glowing Dot */}
                  <div className="absolute -left-[40px] md:-left-[48px] top-1.5 flex items-center justify-center w-6 h-6">
                    <div className="w-3 h-3 rounded-full bg-neutral-200 z-10 ring-4 ring-[#050505] group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute w-6 h-6 rounded-full bg-neutral-500/40 blur-sm z-0 group-hover:bg-neutral-400/60 transition-colors duration-500" />
                    <div className="absolute w-10 h-10 rounded-full bg-neutral-500/20 blur-md z-0 group-hover:bg-neutral-400/40 transition-colors duration-500" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-neutral-200 transition-colors">{exp.title}</h3>
                  <p className="text-neutral-400 text-sm mb-4 font-medium">{exp.company} <span className="mx-2 text-neutral-700">|</span> {exp.period}</p>
                  <p className="text-neutral-300 mb-6 leading-relaxed">{exp.description}</p>
                  <ul className="space-y-3">
                    {exp.impact.map((bullet, i) => (
                      <li key={i} className="text-sm text-neutral-400 flex items-start gap-3 group/item">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-neutral-700 shrink-0 group-hover/item:bg-neutral-400 transition-colors" />
                        <span className="leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Academic Pedigree & Certifications */}
          <div>
            <h2 className="text-3xl font-bold mb-12">{t('edu.title')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {translatedCertifications.map((cert, index) => {
                const Logo = cert.logo;
                return (
                  <motion.div 
                    key={index}
                    whileHover={{ y: -5 }}
                    className="p-6 rounded-xl border border-neutral-700/60 bg-neutral-900/50 relative overflow-hidden group hover:border-neutral-500/80 hover:shadow-2xl hover:shadow-black/60 transition-all duration-300"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-neutral-800 flex items-center justify-center shrink-0 group-hover:bg-neutral-700 transition-colors">
                        <Logo className="w-6 h-6 text-white" />
                      </div>
                      <p className="text-neutral-400 text-xs font-medium uppercase tracking-wider">{cert.institution}</p>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{cert.course}</h3>
                    <p className="text-neutral-400 text-sm leading-relaxed">{cert.focus}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
