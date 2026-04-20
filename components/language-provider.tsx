'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'pt' | 'en' | 'es';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  pt: {
    // Hero
    'hero.badge': 'Sistemas em Produção',
    'hero.subtitle': 'Engenheiro de Software.',
    'hero.cta': 'Ver Cases e Projetos',
    // Services
    'services.title': 'Resultados de Engenharia, Não Apenas Código.',
    'services.subtitle': 'Áreas de atuação focadas em alavancagem operacional e escala de receita.',
    'services.s1.title': 'Hiper-Automação Empresarial',
    'services.s1.desc': 'Substituição de gargalos humanos por pipelines invisíveis e tolerantes a falhas.',
    'services.s2.title': 'IA Aplicada & Orquestração de LLMs',
    'services.s2.desc': 'Implementação de Inteligência Artificial para tomada de decisão autônoma.',
    'services.s3.title': 'Arquitetura SaaS de Alta Performance',
    'services.s3.desc': 'Desenvolvimento Front-end de elite para validação rápida de produto.',
    'services.variant': 'Variante-0{n} • Alto Impacto',
    'services.premium': 'Premium',
    'services.tier': 'Nível de Serviço',
    'services.apply': 'Candidatar-se',
    // Arsenal
    'arsenal.title': 'Stack Tecnológica',
    // Cases
    'cases.title': 'Projetos Recentes',
    'cases.subtitle': 'Sistemas em produção desenhados para escala, resiliência e impacto financeiro direto.',
    'cases.roi': 'ROI',
    'cases.tech': 'Destaque Técnico',
    'cases.visit': 'Visitar Projeto',
    'cases.scope': 'Escopo do Projeto',
    'cases.roadmap': 'Roadmap & Execução',
    'cases.stack': 'Stack Tecnológico',
    'nav.back': 'Voltar',
    // Experience
    'exp.title': 'Experiência Profissional',
    'exp.c1.title': 'Arquiteto de Soluções Sênior & Engenheiro de Automação',
    'exp.c1.company': 'Consultor Independente (Global)',
    'exp.c1.period': '2022 – Presente',
    'exp.c1.desc': 'Orquestração de sistemas autônomos e arquiteturas híbridas (GenAI + Engenharia Tradicional) para clientes B2B e operações SaaS.',
    'exp.c1.i1': 'Redução de OpEx estrutural através de hiper-automação (n8n, Supabase, Webhooks).',
    'exp.c1.i2': 'Implementação de pipelines de OCR e Visão Computacional, eliminando milhares de horas mensais de entrada de dados em setores jurídicos e de energia.',
    'exp.c1.i3': 'Aceleração radical de Time-to-Market utilizando Vibe Coding para gerar interfaces React/Next.js de alta fidelidade e infraestruturas serverless.',
    'exp.c2.title': 'Engenheiro Full-Stack & Mobile Edge',
    'exp.c2.company': 'Tech Ventures & Startups',
    'exp.c2.period': '2018 – 2022',
    'exp.c2.desc': 'Desenvolvimento de aplicações nativas e plataformas web com foco em alta performance e processamento local.',
    'exp.c2.i1': 'Arquitetura de pipelines de Visão Computacional 100% on-device (Edge AI) para aplicativos móveis, garantindo latência zero e conformidade com LGPD/GDPR.',
    'exp.c2.i2': 'Desenvolvimento de motores de renderização complexos (Infinite Canvas) e gestão de estado no Front-end.',
    'edu.title': 'Formação Acadêmica & Certificações',
    'edu.c1.course': 'IA Generativa com Large Language Models',
    'edu.c1.focus': 'Orquestração avançada, Fine-Tuning e ciclo de vida de LLMs em produção.',
    'edu.c2.course': 'Especialização em Machine Learning',
    'edu.c2.focus': 'Fundamentos matemáticos de IA, Visão Computacional e Modelos Preditivos.',
    'edu.c3.course': 'Arquiteto de Nuvem Profissional',
    'edu.c3.focus': 'Design de infraestrutura escalável, segurança e arquiteturas Serverless.',
    'edu.c4.course': 'Certificado Profissional de Desenvolvedor Front-End Meta',
    'edu.c4.focus': 'Arquitetura avançada em React, gerenciamento de estado complexo e engenharia de UI/UX de nível corporativo.',
    // Trusted
    'trusted.title1': 'Ecossistema de Tecnologias.',
    'trusted.title2': 'Orquestrando o estado da arte.',
    // Testimonials
    'test.badge': 'Testemunhos',
    'test.title': 'O que dizem sobre o meu trabalho',
    'test.subtitle': 'Resultados reais para negócios reais.',
    // About
    'about.badge': 'O Humano por trás do Código',
    'about.title': 'Além do Terminal.',
    'about.p1': 'Baseado no Brasil, operando globalmente. Aos 19 anos, pertenço à primeira geração de engenheiros nativos na era da Inteligência Artificial. Enquanto o mercado tradicional gasta meses escrevendo código do zero, eu utilizo orquestração de IA para entregar infraestrutura de lucro em semanas.',
    'about.p2.1': 'Mas a tela preta não é tudo. Fora do terminal, eu valorizo a disciplina física e mental. Sou entusiasta de calistenia/musculação e natação— o que inclusive me levou a criar o algoritmo do ',
    'about.p2.2': '. Aprecio um bom café especial com nuggets (não me pergunte o motivo) e acredito que o minimalismo não é apenas uma estética visual, mas uma filosofia de vida: ',
    'about.p2.3': 'remova o ruído, foque no essencial.',
    // Contact
    'contact.cta': 'Entre em Contato',
  },
  en: {
    // Hero
    'hero.badge': 'Production Systems',
    'hero.subtitle': 'Software Engineer.',
    'hero.cta': 'View Cases and Projects',
    // Services
    'services.title': 'Engineering Outcomes, Not Just Code.',
    'services.subtitle': 'Focus areas on operational leverage and revenue scaling.',
    'services.s1.title': 'Enterprise Hyper-Automation',
    'services.s1.desc': 'Replacing human bottlenecks with invisible, fault-tolerant pipelines.',
    'services.s2.title': 'Applied AI & LLM Orchestration',
    'services.s2.desc': 'Implementing Artificial Intelligence for autonomous decision making.',
    'services.s3.title': 'High-Performance SaaS Architecture',
    'services.s3.desc': 'Elite Front-end development for rapid PMF validation.',
    'services.variant': 'Variant-0{n} • High Impact',
    'services.premium': 'Premium',
    'services.tier': 'Service Tier',
    'services.apply': 'Apply now',
    // Arsenal
    'arsenal.title': 'Technology Stack',
    // Cases
    'cases.title': 'Latest Projects',
    'cases.subtitle': 'Production systems designed for scale, resilience, and direct financial impact.',
    'cases.roi': 'ROI',
    'cases.tech': 'Technical Highlight',
    'cases.visit': 'Visit Project',
    'cases.scope': 'Project Scope',
    'cases.roadmap': 'Roadmap & Execution',
    'cases.stack': 'Technology Stack',
    'nav.back': 'Back',
    // Experience
    'exp.title': 'Professional Experience',
    'exp.c1.title': 'Senior Solutions Architect & Lead Automation Engineer',
    'exp.c1.company': 'Independent Consultant (Global)',
    'exp.c1.period': '2022 – Present',
    'exp.c1.desc': 'Orchestration of autonomous systems and hybrid architectures (GenAI + Traditional Engineering) for B2B clients and SaaS operations.',
    'exp.c1.i1': 'Structural OpEx reduction through hyper-automation (n8n, Supabase, Webhooks).',
    'exp.c1.i2': 'Implementation of OCR and Computer Vision pipelines, eliminating thousands of monthly Data Entry hours in legal and energy sectors.',
    'exp.c1.i3': 'Radical Time-to-Market (TTM) acceleration using Vibe Coding to generate high-fidelity React/Next.js interfaces and serverless infrastructures.',
    'exp.c2.title': 'Full-Stack & Mobile Edge Engineer',
    'exp.c2.company': 'Tech Ventures & Startups',
    'exp.c2.period': '2018 – 2022',
    'exp.c2.desc': 'Development of native applications and web platforms focusing on high performance and local processing.',
    'exp.c2.i1': 'Architecture of 100% on-device Computer Vision pipelines (Edge AI) for mobile apps, ensuring zero latency and LGPD/GDPR compliance.',
    'exp.c2.i2': 'Development of complex rendering engines (Infinite Canvas) and state management in the Front-end.',
    'edu.title': 'Academic Pedigree & Certifications',
    'edu.c1.course': 'Generative AI with Large Language Models',
    'edu.c1.focus': 'Advanced orchestration, Fine-Tuning, and lifecycle of LLMs in production.',
    'edu.c2.course': 'Machine Learning Specialization',
    'edu.c2.focus': 'Mathematical foundations of AI, Computer Vision, and Predictive Models.',
    'edu.c3.course': 'Professional Cloud Architect',
    'edu.c3.focus': 'Scalable infrastructure design, security, and Serverless architectures.',
    'edu.c4.course': 'Meta Front-End Developer Professional Certificate',
    'edu.c4.focus': 'Advanced React architecture, complex State Management, and Enterprise-grade UI/UX engineering.',
    // Trusted
    'trusted.title1': 'Technology Ecosystem.',
    'trusted.title2': 'Orchestrating the state of the art.',
    // Testimonials
    'test.badge': 'Testimonials',
    'test.title': 'What they say about my work',
    'test.subtitle': 'Real results for real businesses.',
    // About
    'about.badge': 'The Human Behind the Code',
    'about.title': 'Beyond the Terminal.',
    'about.p1': 'Based in Brazil, operating globally. At 19, I belong to the first generation of native engineers in the Artificial Intelligence era. While the traditional market spends months writing code from scratch, I use AI orchestration to deliver profit infrastructure in weeks.',
    'about.p2.1': 'But the black screen isn\'t everything. Outside the terminal, I value physical and mental discipline. I am a calisthenics/bodybuilding and swimming enthusiast—which even led me to create the algorithm for ',
    'about.p2.2': '. I enjoy a good specialty coffee with nuggets (don\'t ask me why) and I believe minimalism is not just a visual aesthetic, but a philosophy of life: ',
    'about.p2.3': 'remove the noise, focus on the essential.',
    // Contact
    'contact.cta': 'Get in Touch',
  },
  es: {
    // Hero
    'hero.badge': 'Sistemas en Producción',
    'hero.subtitle': 'Ingeniero de Software.',
    'hero.cta': 'Ver Casos y Proyectos',
    // Services
    'services.title': 'Engineering Outcomes, Not Just Code.',
    'services.subtitle': 'Áreas de enfoque en apalancamiento operativo y escalado de ingresos.',
    'services.s1.title': 'Enterprise Hyper-Automation',
    'services.s1.desc': 'Sustitución de cuellos de botella humanos por pipelines invisibles y tolerantes a fallos.',
    'services.s2.title': 'Applied AI & LLM Orchestration',
    'services.s2.desc': 'Implementación de Inteligencia Artificial para la toma de decisiones autónoma.',
    'services.s3.title': 'High-Performance SaaS Architecture',
    'services.s3.desc': 'Desarrollo Front-end de élite para validación rápida de PMF.',
    'services.variant': 'Variant-0{n} • High Impact',
    'services.premium': 'Premium',
    'services.tier': 'Service Tier',
    'services.apply': 'Apply now',
    // Arsenal
    'arsenal.title': 'Technology Stack',
    // Cases
    'cases.title': 'Latest Projects',
    'cases.subtitle': 'Sistemas en producción diseñados para escala, resiliencia e impacto financiero directo.',
    'cases.roi': 'ROI',
    'cases.tech': 'Technical Highlight',
    'cases.visit': 'Visitar Proyecto',
    'cases.scope': 'Alcance del Proyecto',
    'cases.roadmap': 'Hoja de Ruta y Ejecución',
    'cases.stack': 'Stack Tecnológico',
    'nav.back': 'Volver',
    // Experience
    'exp.title': 'Professional Experience',
    'exp.c1.title': 'Senior Solutions Architect & Lead Automation Engineer',
    'exp.c1.company': 'Independent Consultant (Global)',
    'exp.c1.period': '2022 – Presente',
    'exp.c1.desc': 'Orquestación de sistemas autónomos y arquitecturas híbridas (GenAI + Ingeniería Tradicional) para clientes B2B y operaciones SaaS.',
    'exp.c1.i1': 'Reducción de OpEx estructural mediante hiperautomatización (n8n, Supabase, Webhooks).',
    'exp.c1.i2': 'Implementación de pipelines de OCR y Visión Computacional, eliminando miles de horas mensuales de Data Entry en sectores legales y de energía.',
    'exp.c1.i3': 'Aceleración radical del Time-to-Market (TTM) utilizando Vibe Coding para generar interfaces React/Next.js de alta fidelidad e infraestructuras serverless.',
    'exp.c2.title': 'Full-Stack & Mobile Edge Engineer',
    'exp.c2.company': 'Tech Ventures & Startups',
    'exp.c2.period': '2018 – 2022',
    'exp.c2.desc': 'Desarrollo de aplicaciones nativas y plataformas web con enfoque en alto rendimiento y procesamiento local.',
    'exp.c2.i1': 'Arquitectura de pipelines de Visión Computacional 100% on-device (Edge AI) para aplicaciones móviles, garantizando latencia cero y cumplimiento de LGPD/GDPR.',
    'exp.c2.i2': 'Desarrollo de motores de renderizado complejos (Infinite Canvas) y gestión de estado en el Front-end.',
    'edu.title': 'Academic Pedigree & Certifications',
    'edu.c1.course': 'Generative AI with Large Language Models',
    'edu.c1.focus': 'Orquestación avanzada, Fine-Tuning y ciclo de vida de LLMs en producción.',
    'edu.c2.course': 'Machine Learning Specialization',
    'edu.c2.focus': 'Fundamentos matemáticos de IA, Visión Computacional y Modelos Predictivos.',
    'edu.c3.course': 'Professional Cloud Architect',
    'edu.c3.focus': 'Diseño de infraestructura escalable, seguridad y arquitecturas Serverless.',
    'edu.c4.course': 'Meta Front-End Developer Professional Certificate',
    'edu.c4.focus': 'Arquitectura avanzada en React, State Management complejo e ingeniería de UI/UX de nivel corporativo (Enterprise-grade).',
    // Trusted
    'trusted.title1': 'Ecosistema de Tecnologías.',
    'trusted.title2': 'Orquestando el estado del arte.',
    // Testimonials
    'test.badge': 'Testimonios',
    'test.title': 'Lo que dicen sobre mi trabajo',
    'test.subtitle': 'Resultados reales para negocios reales.',
    // About
    'about.badge': 'The Human Behind the Code',
    'about.title': 'Beyond the Terminal.',
    'about.p1': 'Basado en Brasil, operando globalmente. A los 19 años, pertenezco a la primera generación de ingenieros nativos en la era de la Inteligencia Artificial. Mientras el mercado tradicional gasta meses escribiendo código desde cero, yo utilizo orquestación de IA para entregar infraestructura de ganancias en semanas.',
    'about.p2.1': 'Pero la pantalla negra no lo es todo. Fuera del terminal, valoro la disciplina física y mental. Soy un entusiasta de la calistenia/musculación y la natación—lo que incluso me llevó a crear el algoritmo de ',
    'about.p2.2': '. Disfruto de un buen café de especialidad con nuggets (no me pregunten por qué) y creo que el minimalismo no es solo una estética visual, sino una filosofía de vida: ',
    'about.p2.3': 'elimina el ruido, concéntrate en lo esencial.',
    // Contact
    'contact.cta': 'Get in Touch',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('pt');

  const t = (key: string) => {
    return translations[language][key as keyof typeof translations['pt']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
