export interface Project {
  id: string;
  title: string;
  tag: string;
  roi: string;
  roiEn?: string;
  roiEs?: string;
  stack: string[];
  description: string;
  descriptionEn?: string;
  descriptionEs?: string;
  technicalHighlight: string;
  technicalHighlightEn?: string;
  technicalHighlightEs?: string;
  image?: string;
  imagePosition?: string;
  scope?: string;
  scopeEn?: string;
  scopeEs?: string;
  roadmap?: string[];
  roadmapEn?: string[];
  roadmapEs?: string[];
  link?: string;
}

export const projects: Project[] = [
  {
    id: "vance-map",
    title: "Vance Map",
    tag: "Frontend Architecture",
    roi: "Motor de apresentação espacial local-first rodando a 60fps",
    roiEn: "Local-first spatial presentation engine running at 60fps",
    roiEs: "Motor de presentación espacial local-first corriendo a 60fps",
    stack: ["React", "TypeScript", "Tailwind"],
    description: "Infinite canvas orientado a apresentações espaciais, com interação fluida e persistência estruturada.",
    descriptionEn: "Infinite canvas oriented to spatial presentations, with fluid interaction and structured persistence.",
    descriptionEs: "Infinite canvas orientado a presentaciones espaciales, con interacción fluida y persistencia estructurada.",
    technicalHighlight: "O pesadelo de aplicações baseadas em Canvas no ecossistema React é a colisão de estados e o colapso de performance. A resolução focou em Gestão de Estado Contextual, Serialização Complexa e Camera Tour Cinematográfico.",
    technicalHighlightEn: "The nightmare of Canvas-based applications in the React ecosystem is state collision and performance collapse. The resolution focused on Contextual State Management, Complex Serialization, and Cinematic Camera Tour.",
    technicalHighlightEs: "La pesadilla de las aplicaciones basadas en Canvas en el ecosistema React es la colisión de estados y el colapso de rendimiento. La resolución se centró en la Gestión de Estado Contextual, la Serialización Compleja y el Recorrido de Cámara Cinematográfico.",
    image: "https://i.ibb.co/21Lk2HPk/Gravando-2026-03-20-161116.gif",
    scope: "Profissionais criativos e estrategistas perdem eficiência e fluidez alternando entre ferramentas: organogramas rígidos para estruturar ideias, whiteboards caóticos para rascunhos e apresentações de slides estáticas para vender a visão. O desafio era consolidar tudo isso numa experiência Premium, com qualidade de produto Apple, sem quebrar o contexto espacial da informação.",
    scopeEn: "Creative professionals and strategists lose efficiency and fluidity switching between tools: rigid org charts to structure ideas, chaotic whiteboards for drafts, and static slide presentations to sell the vision. The challenge was to consolidate all this into a Premium experience, with Apple product quality, without breaking the spatial context of the information.",
    scopeEs: "Los profesionales creativos y estrategas pierden eficiencia y fluidez alternando entre herramientas: organigramas rígidos para estructurar ideas, pizarras caóticas para borradores y presentaciones de diapositivas estáticas para vender la visión. El desafío era consolidar todo esto en una experiencia Premium, con calidad de producto Apple, sin romper el contexto espacial de la información.",
    roadmap: ["Arquitetura Local-First unificando ideação nodal (Mind Map) e storytelling visual premium em um único Infinite Canvas", "Single Page Application (SPA) baseada em um Canvas Multimodal", "Camadas separadas para Viewport (Pan/Zoom), Conteúdo (Nodes ricos, mídia), Composição (Shapes, Frames) e Apresentação", "Persistência estruturada via Local Storage"],
    roadmapEn: ["Local-First architecture unifying nodal ideation (Mind Map) and premium visual storytelling in a single Infinite Canvas", "Single Page Application (SPA) based on a Multimodal Canvas", "Separate layers for Viewport (Pan/Zoom), Content (Rich nodes, media), Composition (Shapes, Frames) and Presentation", "Structured persistence via Local Storage"],
    roadmapEs: ["Arquitectura Local-First unificando ideación nodal (Mind Map) y storytelling visual premium en un único Infinite Canvas", "Single Page Application (SPA) basada en un Canvas Multimodal", "Capas separadas para Viewport (Pan/Zoom), Contenido (Nodos ricos, medios), Composición (Formas, Marcos) y Presentación", "Persistencia estructurada vía Local Storage"],
    link: "#"
  },
  {
    id: "stax",
    title: "Stax",
    tag: "Rapid Prototyping",
    roi: "Redução extrema de time-to-market na construção de UI financeira densa",
    roiEn: "Extreme time-to-market reduction in building dense financial UI",
    roiEs: "Reducción extrema del time-to-market en la construcción de UI financiera densa",
    stack: ["React", "Vite", "Tailwind", "Recharts"],
    description: "Dashboard financeiro de alta densidade visual, construído com velocidade e precisão em prototipação avançada.",
    descriptionEn: "High visual density financial dashboard, built with speed and precision in advanced prototyping.",
    descriptionEs: "Dashboard financiero de alta densidad visual, construido con velocidad y precisión en prototipado avanzado.",
    technicalHighlight: "A hiper-velocidade gerada pela IA frequentemente esbarra em gargalos obscuros de DevOps. A solução envolveu Zero Downtime CI/CD injetando um override limpo no comando de instalação da infraestrutura (--legacy-peer-deps) e Data Visualization Declarativa domando a biblioteca Recharts via IA.",
    technicalHighlightEn: "The hyper-speed generated by AI often runs into obscure DevOps bottlenecks. The solution involved Zero Downtime CI/CD by injecting a clean override in the infrastructure installation command (--legacy-peer-deps) and Declarative Data Visualization taming the Recharts library via AI.",
    technicalHighlightEs: "La hipervelocidad generada por IA a menudo se topa con oscuros cuellos de botella de DevOps. La solución involucró Zero Downtime CI/CD inyectando un override limpio en el comando de instalación de la infraestructura (--legacy-peer-deps) y Visualización de Datos Declarativa domando la biblioteca Recharts vía IA.",
    image: "https://i.ibb.co/gMtQ7pkF/Gravando-2026-03-20-162538.gif",
    scope: "Startups financeiras e Fintechs frequentemente queimam uma quantidade perigosa de capital e tempo traduzindo designs do Figma para interfaces React funcionais. Painéis de controle financeiros precisam lidar com altíssima densidade de dados, responsividade perfeita e estética corporativa. Atrasar essa engenharia atrasa a validação do Product-Market Fit (PMF).",
    scopeEn: "Financial startups and Fintechs often burn a dangerous amount of capital and time translating Figma designs into functional React interfaces. Financial dashboards need to handle extremely high data density, perfect responsiveness, and corporate aesthetics. Delaying this engineering delays the validation of Product-Market Fit (PMF).",
    scopeEs: "Las startups financieras y Fintechs a menudo queman una cantidad peligrosa de capital y tiempo traduciendo diseños de Figma a interfaces React funcionales. Los paneles de control financieros deben manejar una densidad de datos altísima, una capacidad de respuesta perfecta y una estética corporativa. Retrasar esta ingeniería retrasa la validación del Product-Market Fit (PMF).",
    roadmap: ["Utilização de Prompt Engineering avançado", "Consolidação de referenciais estáticos em uma aplicação React roteada de altíssima fidelidade visual", "Implementação de Dark Mode nativo", "Roteamento no lado do cliente (SPA) para navegação sem reloads", "Gráficos transacionais interativos e modulares"],
    roadmapEn: ["Use of advanced Prompt Engineering", "Consolidation of static references in a highly visual fidelity routed React application", "Implementation of native Dark Mode", "Client-side routing (SPA) for navigation without reloads", "Interactive and modular transactional charts"],
    roadmapEs: ["Uso de Prompt Engineering avanzado", "Consolidación de referencias estáticas en una aplicación React enrutada de altísima fidelidad visual", "Implementación de Dark Mode nativo", "Enrutamiento del lado del cliente (SPA) para navegación sin recargas", "Gráficos transaccionales interactivos y modulares"],
    link: "#"
  },
  {
    id: "wolf-prospecting",
    title: "Wolf Prospecting",
    tag: "Data Flow & Intelligence",
    roi: "Substituição de SDR humano por pipeline automatizado de enriquecimento de leads",
    roiEn: "Replacement of human SDR by automated lead enrichment pipeline",
    roiEs: "Sustitución de SDR humano por pipeline automatizado de enriquecimiento de leads",
    stack: ["n8n", "JavaScript Custom Nodes", "SerpAPI", "BrasilAPI", "LLMs"],
    description: "Motor automatizado de prospecção e enriquecimento com foco em qualidade de dados e persistência operacional.",
    descriptionEn: "Automated prospecting and enrichment engine focusing on data quality and operational persistence.",
    descriptionEs: "Motor automatizado de prospección y enriquecimiento con enfoque en calidad de datos y persistencia operativa.",
    technicalHighlight: "Automações complexas sofrem de Data Loss. Resolvi isso implementando arquitetura de estado de software corporativo: Imutabilidade de Contexto (âncora maps_base no n8n), Matching Empresarial V3 (cruzamento de dados governamentais) e Consolidação Determinística (Smart Gate e nó de consolidação).",
    technicalHighlightEn: "Complex automations suffer from Data Loss. I solved this by implementing enterprise software state architecture: Context Immutability (maps_base anchor in n8n), Enterprise Matching V3 (crossing government data) and Deterministic Consolidation (Smart Gate and consolidation node).",
    technicalHighlightEs: "Las automatizaciones complejas sufren de Data Loss. Resolví esto implementando arquitectura de estado de software empresarial: Inmutabilidad de Contexto (ancla maps_base en n8n), Matching Empresarial V3 (cruce de datos gubernamentales) y Consolidación Determinística (Smart Gate y nodo de consolidación).",
    image: "https://i.ibb.co/p6xdCgH7/Captura-de-tela-2026-03-20-161851.png",
    scope: "A prospecção outbound tradicional é fragmentada e lenta. Encontrar a empresa, cruzar CNPJ, avaliar o site, entender a reputação online e escrever um Cold Email personalizado limitava o volume diário de vendas. Agências e freelancers precisavam de um motor que unificasse inteligência de dados e geração de copywriting comercial.",
    scopeEn: "Traditional outbound prospecting is fragmented and slow. Finding the company, cross-referencing CNPJ, evaluating the website, understanding the online reputation, and writing a personalized Cold Email limited the daily sales volume. Agencies and freelancers needed an engine that unified data intelligence and commercial copywriting generation.",
    scopeEs: "La prospección outbound tradicional es fragmentada y lenta. Encontrar la empresa, cruzar CNPJ, evaluar el sitio web, comprender la reputación en línea y escribir un Cold Email personalizado limitaba el volumen diario de ventas. Las agencias y los freelancers necesitaban un motor que unificara la inteligencia de datos y la generación de copywriting comercial.",
    roadmap: ["Construção de um orquestrador de mineração diária que varre o Google Maps", "Extração de CNPJs via BrasilAPI", "Auditoria da maturidade digital do site", "Processamento de reviews locais com IA", "Geração de materiais de venda multicanal (WhatsApp, E-mail, Script de Ligação)", "Entrega de relatório HTML premium diário"],
    roadmapEn: ["Construction of a daily mining orchestrator that scans Google Maps", "Extraction of CNPJs via BrasilAPI", "Audit of the website's digital maturity", "Processing of local reviews with AI", "Generation of multichannel sales materials (WhatsApp, Email, Call Script)", "Delivery of daily premium HTML report"],
    roadmapEs: ["Construcción de un orquestador de minería diaria que escanea Google Maps", "Extracción de CNPJs vía BrasilAPI", "Auditoría de la madurez digital del sitio web", "Procesamiento de reseñas locales con IA", "Generación de materiales de venta multicanal (WhatsApp, Correo electrónico, Guion de llamada)", "Entrega de informe HTML premium diario"],
    link: "#"
  },
  {
    id: "lexguard-os",
    title: "LexGuard OS",
    tag: "GenAI & Parallel Orchestration",
    roi: "Redução de Due Diligence de 45 min para 60 segundos",
    roiEn: "Due Diligence reduction from 45 min to 60 seconds",
    roiEs: "Reducción de Due Diligence de 45 min a 60 segundos",
    stack: ["n8n", "Gemini 3.1 Pro", "Supabase", "React"],
    description: "Sistema LegalTech com orquestração GenAI para compressão radical de análise documental e resposta operacional.",
    descriptionEn: "LegalTech system with GenAI orchestration for radical compression of document analysis and operational response.",
    descriptionEs: "Sistema LegalTech con orquestación GenAI para compresión radical de análisis documental y respuesta operativa.",
    technicalHighlight: "Colocar GenAI em produção exige domar o caos não-determinístico das LLMs. A solução foi desenhada para garantir 100% de integridade relacional com Merge Determinístico Paralelo, Regex Cleaning para higienizar a conversão para JSON estrito, e Proteção de Tenant via UUIDs.",
    technicalHighlightEn: "Putting GenAI into production requires taming the non-deterministic chaos of LLMs. The solution was designed to ensure 100% relational integrity with Parallel Deterministic Merge, Regex Cleaning to sanitize the conversion to strict JSON, and Tenant Protection via UUIDs.",
    technicalHighlightEs: "Poner GenAI en producción requiere domar el caos no determinista de los LLM. La solución fue diseñada para garantizar el 100% de integridad relacional con Merge Determinista Paralelo, Regex Cleaning para higienizar la conversión a JSON estricto, y Protección de Tenant vía UUIDs.",
    image: "https://i.ibb.co/xtrc2Nbh/Captura-de-tela-2026-03-20-155412.png",
    imagePosition: "object-top",
    scope: "Em operações de Fusões e Aquisições (M&A), a Due Diligence é o maior ralo de tempo e dinheiro. Bancas de advocacia gastam centenas de horas faturáveis de sócios seniores apenas lendo PDFs intermináveis para encontrar Deal Breakers (riscos críticos). A fadiga humana gera lentidão no fechamento do negócio e aumenta drasticamente o risco de passivos ocultos passarem despercebidos.",
    scopeEn: "In Mergers and Acquisitions (M&A) operations, Due Diligence is the biggest drain of time and money. Law firms spend hundreds of billable hours of senior partners just reading endless PDFs to find Deal Breakers (critical risks). Human fatigue causes slowness in closing the deal and drastically increases the risk of hidden liabilities going unnoticed.",
    scopeEs: "En las operaciones de Fusiones y Adquisiciones (M&A), la Due Diligence es el mayor sumidero de tiempo y dinero. Los bufetes de abogados gastan cientos de horas facturables de socios senior solo leyendo archivos PDF interminables para encontrar Deal Breakers (riesgos críticos). La fatiga humana genera lentitud en el cierre del negocio y aumenta drásticamente el riesgo de que pasivos ocultos pasen desapercibidos.",
    roadmap: ["Construção de infraestrutura serverless orientada a eventos", "Interface React para recebimento de binário do contrato e disparo de Webhook", "Orquestrador n8n para divisão de documentos", "Acionamento de múltiplos agentes de IA (Google Gemini 1.5 Pro/Flash) em paralelo", "Mapeamento cirúrgico de riscos e síntese executiva"],
    roadmapEn: ["Construction of event-driven serverless infrastructure", "React interface for receiving contract binary and triggering Webhook", "n8n orchestrator for document division", "Triggering of multiple AI agents (Google Gemini 1.5 Pro/Flash) in parallel", "Surgical risk mapping and executive synthesis"],
    roadmapEs: ["Construcción de infraestructura serverless orientada a eventos", "Interfaz React para recibir binario del contrato y disparar Webhook", "Orquestador n8n para división de documentos", "Activación de múltiples agentes de IA (Google Gemini 1.5 Pro/Flash) en paralelo", "Mapeo quirúrgico de riesgos y síntesis ejecutiva"],
    link: "#"
  },
  {
    id: "solarflow",
    title: "SolarFlow",
    tag: "B2B Hyper-Automation",
    roi: "Eliminação de +250h/mês de data entry manual. Zero-Touch Workflow.",
    roiEn: "Elimination of +250h/month of manual data entry. Zero-Touch Workflow.",
    roiEs: "Eliminación de +250h/mes de data entry manual. Zero-Touch Workflow.",
    stack: ["n8n", "Claude Opus 4.6", "Supabase", "Slack API"],
    description: "Pipeline de intake inteligente para extrair, estruturar e distribuir dados de PDFs complexos sem intervenção manual.",
    descriptionEn: "Intelligent intake pipeline to extract, structure and distribute data from complex PDFs without manual intervention.",
    descriptionEs: "Pipeline de intake inteligente para extraer, estructurar y distribuir datos de PDFs complejos sin intervención manual.",
    technicalHighlight: "O desafio não era ler um PDF, era entender dados não-padronizados de dezenas de concessionárias diferentes. O fluxo orquestrado no n8n aplica uma camada de lógica de negócios estrita sobre as 'alucinações' do LLM, forçando a IA a extrair apenas os kWh válidos, categorizar o lead e formatar o payload JSON.",
    technicalHighlightEn: "The challenge was not reading a PDF, it was understanding non-standardized data from dozens of different utilities. The orchestrated flow in n8n applies a strict business logic layer over the LLM's 'hallucinations', forcing the AI to extract only valid kWh, categorize the lead and format the JSON payload.",
    technicalHighlightEs: "El desafío no era leer un PDF, era comprender datos no estandarizados de docenas de concesionarias diferentes. El flujo orquestado en n8n aplica una estricta capa de lógica de negocios sobre las 'alucinaciones' del LLM, forzando a la IA a extraer solo los kWh válidos, categorizar el lead y formatear el payload JSON.",
    image: "https://i.ibb.co/PvgjWtLG/Gravando-2026-03-20-155718.gif",
    scope: "O processo de entrada de leads (Intake) estava asfixiando o time comercial. Vendedores gastavam meia hora extraindo dados manualmente de faturas de energia em PDF para calcular a viabilidade técnica de instalações solares. O Time-to-Lead lento esfriava contratos de alta cifra, enquanto o calendário dos Closers ficava poluído com clientes não qualificados.",
    scopeEn: "The lead intake process was suffocating the commercial team. Salespeople spent half an hour manually extracting data from PDF energy bills to calculate the technical feasibility of solar installations. The slow Time-to-Lead cooled high-figure contracts, while the Closers' calendar was polluted with unqualified clients.",
    scopeEs: "El proceso de entrada de leads (Intake) estaba asfixiando al equipo comercial. Los vendedores pasaban media hora extrayendo datos manualmente de facturas de energía en PDF para calcular la viabilidad técnica de las instalaciones solares. El lento Time-to-Lead enfriaba contratos de alta cifra, mientras que el calendario de los Closers se contaminaba con clientes no calificados.",
    roadmap: ["Arquitetura de infraestrutura de hiper-automação serverless", "Interceptação de PDF no upload", "Pipeline de Inteligência Artificial Multimodal (Vision) para leitura e interpretação", "Cálculo de viabilidade matemática", "Roteamento instantâneo para banco de dados e Slack"],
    roadmapEn: ["Architecture of serverless hyper-automation infrastructure", "PDF interception on upload", "Multimodal Artificial Intelligence (Vision) pipeline for reading and interpretation", "Mathematical feasibility calculation", "Instant routing to database and Slack"],
    roadmapEs: ["Arquitectura de infraestructura de hiperautomatización serverless", "Intercepción de PDF en la carga", "Pipeline de Inteligencia Artificial Multimodal (Vision) para lectura e interpretación", "Cálculo de viabilidad matemática", "Enrutamiento instantáneo a base de datos y Slack"],
    link: "#"
  },
  {
    id: "paga10",
    title: "Paga10",
    tag: "Edge AI & Computer Vision",
    roi: "Validador de esforço 100% on-device, offline, privacy-first e zero cloud cost",
    roiEn: "100% on-device effort validator, offline, privacy-first and zero cloud cost",
    roiEs: "Validador de esfuerzo 100% on-device, offline, privacy-first y cero costo de nube",
    stack: ["Kotlin", "Jetpack Compose", "ML Kit Pose Detection"],
    description: "Sistema biométrico gamificado com inferência local e foco em robustez física no mundo real.",
    descriptionEn: "Gamified biometric system with local inference and focus on physical robustness in the real world.",
    descriptionEs: "Sistema biométrico gamificado con inferencia local y enfoque en robustez física en el mundo real.",
    technicalHighlight: "Para garantir uma experiência sem frustrações com sensores ópticos, desenvolvi o RobustPoseAnalyzer: Histerese Anti-Bouncing (gatilhos assimétricos), Blind Tracking (Grace Period para oclusão) e Fallback Unilateral (cálculo vetorial dinâmico).",
    technicalHighlightEn: "To ensure a frustration-free experience with optical sensors, I developed the RobustPoseAnalyzer: Anti-Bouncing Hysteresis (asymmetrical triggers), Blind Tracking (Grace Period for occlusion) and Unilateral Fallback (dynamic vector calculation).",
    technicalHighlightEs: "Para garantizar una experiencia sin frustraciones con sensores ópticos, desarrollé el RobustPoseAnalyzer: Histéresis Anti-Bouncing (disparadores asimétricos), Blind Tracking (Grace Period para oclusión) y Fallback Unilateral (cálculo vectorial dinámico).",
    scope: "Aplicativos tradicionais de 'Bem-estar Digital' falham miseravelmente na retenção porque o custo de contornar um bloqueio de tela é apenas um clique. O desafio era construir um sistema 'à prova de trapaças' que inserisse uma barreira biométrica transacional real (flexões físicas) para quebrar o ciclo de dopamina barata das redes sociais.",
    scopeEn: "Traditional 'Digital Wellness' apps fail miserably at retention because the cost of bypassing a screen lock is just one click. The challenge was to build a 'cheat-proof' system that inserted a real transactional biometric barrier (physical push-ups) to break the cheap dopamine cycle of social media.",
    scopeEs: "Las aplicaciones tradicionales de 'Bienestar Digital' fallan miserablemente en la retención porque el costo de eludir un bloqueo de pantalla es solo un clic. El desafío era construir un sistema 'a prueba de trampas' que insertara una barrera biométrica transaccional real (flexiones físicas) para romper el ciclo de dopamina barata de las redes sociales.",
    roadmap: ["Arquitetura de pipeline de Visão Computacional 100% on-device (Edge Computing)", "Processamento de landmarks do esqueleto humano a 60fps", "Implementação de validador biométrico em tempo real via câmera do dispositivo", "Otimização de renderização no Jetpack Compose"],
    roadmapEn: ["Architecture of 100% on-device Computer Vision pipeline (Edge Computing)", "Processing of human skeleton landmarks at 60fps", "Implementation of real-time biometric validator via device camera", "Rendering optimization in Jetpack Compose"],
    roadmapEs: ["Arquitectura de pipeline de Visión Computacional 100% on-device (Edge Computing)", "Procesamiento de landmarks del esqueleto humano a 60fps", "Implementación de validador biométrico en tiempo real vía cámara del dispositivo", "Optimización de renderizado en Jetpack Compose"],
    link: "#"
  }
];
