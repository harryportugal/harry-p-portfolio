"use client";
import { TestimonialsColumn, Testimonial } from "@/components/ui/testimonials-columns-1";
import { motion } from "motion/react";
import { useLanguage } from '@/components/language-provider';

const baseTestimonials: Testimonial[] = [
  {
    text: "Nós estávamos queimando 'runway' tentando desenvolver nosso dashboard financeiro do zero. O Harry não entregou apenas código; ele nos deu um atalho de meses no nosso Time-to-Market. A arquitetura React que ele implementou nos permitiu ir para a rodada de captação de Série A com um produto real, escalável e com uma estética impecável.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces",
    name: "Sarah J.",
    role: "CEO & Co-Founder | FinTech SaaS",
  },
  {
    text: "Eu contratei um engenheiro de automação, mas recebi um Arquiteto de Receita. O pipeline outbound construído no n8n substituiu completamente nosso processo manual de prospecção. No primeiro mês operando com o sistema dele, nosso volume de reuniões qualificadas triplicou sem adicionarmos um único centavo em folha de pagamento.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces",
    name: "Marcus V.",
    role: "Diretor de Crescimento | Agência B2B",
  },
  {
    text: "A capacidade de fundir Engenharia de Software tradicional com IA Generativa é rara. No nosso processo de M&A, o que antes consumia quase uma hora de um sócio sênior para revisar, hoje é validado pela infraestrutura em 60 segundos com precisão absoluta. Ele construiu um ativo que mudou a margem de lucro do nosso escritório.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=faces",
    name: "Elena R.",
    role: "Managing Partner | Boutique de Fusões e Aquisições",
  },
  {
    text: "A nossa maior preocupação com a visão computacional era a latência e a privacidade dos dados (LGPD). O Harry resolveu isso com extrema elegância, arquitetando um modelo 100% on-device (Edge AI). Performance a 60fps, zero custo de servidor AWS e total conformidade legal. Engenharia de ponta pura e simples.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces",
    name: "David T.",
    role: "VP of Engineering | HealthTech B2C",
  },
  {
    text: "Em vez de apenas conectar APIs, ele mapeou nossos gargalos operacionais e orquestrou um 'SDR Digital' invisível. O sistema de triagem OCR que ele construiu eliminou mais de 250 horas mensais de data entry da nossa equipe. O tempo de resposta aos nossos clientes caiu de horas para milissegundos.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=faces",
    name: "Richard M.",
    role: "COO | Operação de Energia Solar",
  },
];

const testimonials: Testimonial[] = [
  ...baseTestimonials,
  baseTestimonials[0],
  baseTestimonials[1],
  baseTestimonials[2],
  baseTestimonials[3],
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export const TestimonialsSection = () => {
  const { t } = useLanguage();

  return (
    <section className="bg-[#050505] my-12 md:my-20 relative overflow-hidden">
      <div className="container z-10 mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-[540px] mx-auto"
        >
          <div className="flex justify-center">
            <div className="border border-white/20 py-1 px-4 rounded-lg text-sm text-neutral-300">{t('test.badge')}</div>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mt-5 text-white text-center">
            {t('test.title')}
          </h2>
          <p className="text-center mt-5 text-neutral-400">
            {t('test.subtitle')}
          </p>
        </motion.div>

        <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[740px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />
        </div>
      </div>
    </section>
  );
};
