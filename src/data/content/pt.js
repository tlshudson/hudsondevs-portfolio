// Portuguese content. Keep the same shape as en.js; components only render this data.

export const meta = {
  htmlLang: 'pt-BR',
  title: 'Hudson Teles | Desenvolvedor Full Stack · Arquitetura de Sistemas · IA Aplicada',
  description:
    'Hudson Teles, desenvolvedor Full Stack com foco em arquitetura de sistemas: PHP (Symfony, Laravel), Python, React (Next.js), modernização de legado, agentes LLM e visão computacional.',
}

export const resume = '/Hudson_Teles_Curriculo.pdf'

export const whatsappMessage =
  'Olá, gostaria de conversar sobre um projeto ou oportunidade de desenvolvimento de software.'

export const ui = {
  skipToContent: 'Pular para o conteúdo',
  nav: [
    { href: '#sobre', label: 'Sobre' },
    { href: '#servicos', label: 'Serviços' },
    { href: '#stack', label: 'Stack' },
    { href: '#experiencia', label: 'Experiência' },
    { href: '#projetos', label: 'Projetos' },
    { href: '#contato', label: 'Contato' },
  ],
  resume: 'Currículo',
  language: 'Idioma',
  photoAlt: 'Foto de Hudson Teles',
  heroCta: 'Vamos conversar',
  about: { eyebrow: 'Sobre', title: 'Do legado em produção aos agentes de IA' },
  services: {
    eyebrow: 'Serviços',
    title: 'O que posso entregar no seu projeto',
    description:
      'Do escopo à entrega, com comunicação assíncrona, código revisado e arquitetura pensada para produção.',
    cta: 'Conte sobre o seu projeto pelo WhatsApp',
  },
  skills: {
    eyebrow: 'Tech Stack',
    title: 'Ferramentas que uso no dia a dia',
    description: 'Em destaque, as tecnologias com que trabalho hoje em produção.',
    featured: 'Principais tecnologias',
  },
  experience: { eyebrow: 'Trajetória', title: 'Experiência profissional', allocation: 'Alocação' },
  education: { eyebrow: 'Formação', title: 'Educação' },
  technologies: 'Tecnologias',
  projects: {
    eyebrow: 'Projetos',
    title: 'Projetos em destaque',
    description:
      'Projetos profissionais de que participei, com a minha atuação em cada um. O código pertence aos clientes; por isso apresento o problema, a solução e a minha atuação, sem dados confidenciais.',
    role: 'Minha atuação',
    highlights: 'Destaques técnicos',
    viewCode: 'Ver código no GitHub',
    more: 'Estudos e projetos pessoais no GitHub',
  },
  contact: {
    eyebrow: 'Contato',
    title: 'Vamos conversar',
    description:
      'Tem um projeto, uma vaga ou uma dúvida sobre algo que desenvolvi? Envie uma mensagem pelo formulário ou fale comigo diretamente.',
    whatsappValue: 'Conversar agora',
    name: 'Nome',
    email: 'E-mail',
    subject: 'Assunto',
    message: 'Mensagem',
    send: 'Enviar mensagem',
    sending: 'Enviando…',
    success: 'Mensagem enviada. Respondo assim que possível.',
    failure: (email) => `Não consegui enviar agora. Tente novamente ou escreva para ${email}.`,
    missingFields: 'Preencha todos os campos.',
    invalidEmail: 'Informe um e-mail válido.',
  },
  backToTop: 'Voltar ao topo ↑',
}

export const hero = {
  eyebrow: 'Full Stack · Arquitetura de Sistemas · IA Aplicada',
  headline:
    'Transformo processos de negócio em software pronto para produção: sistemas bem arquitetados em PHP, Python e React, modernização de legado sem perder regras de negócio e IA aplicada onde ela gera resultado.',
  facts: ['+4 anos em tecnologia', 'Brasília, DF · Remoto', 'Disponível para novas oportunidades'],
}

// icon: key resolved in ServicesSection.vue.
export const services = [
  {
    icon: 'server',
    title: 'APIs e arquitetura back-end',
    text: 'APIs REST e microsserviços em PHP (Symfony, Laravel) e Python (FastAPI), com DDD, CQRS, arquitetura hexagonal, documentação OpenAPI e testes automatizados.',
  },
  {
    icon: 'refresh',
    title: 'Modernização de sistemas legados',
    text: 'Migração gradual de funcionalidades de sistemas PHP legados para serviços modernos, com ativação por etapa, retorno seguro à versão anterior e sem perder regras de negócio.',
  },
  {
    icon: 'grid',
    title: 'Portais, painéis e aplicações web',
    text: 'Front-ends em React, Next.js e Vue.js: portais do cliente, painéis administrativos, dashboards e ferramentas internas.',
  },
  {
    icon: 'chat',
    title: 'IA aplicada ao seu sistema',
    text: 'Agentes com LLM e tool calling (LangGraph, OpenAI API) conectados aos seus sistemas e ao WhatsApp, e visão computacional (SAM, PyTorch) para busca e análise de imagens.',
  },
]

export const about = {
  paragraphs: [
    'Sou desenvolvedor Full Stack com mais de 4 anos de experiência em tecnologia e foco em arquitetura de sistemas: transformo requisitos de negócio em sistemas confiáveis, do banco de dados à interface. Já atuei em produtos dos setores financeiro, educacional, contábil, hoteleiro, de saúde e de inspeção industrial.',
    'Atuei na modernização da plataforma financeira de um grande grupo de ensino superior, migrando funcionalidades de um ERP legado em PHP para microsserviços em Symfony com DDD, CQRS e arquitetura hexagonal. Hoje, como freelancer, levo IA aplicada a sistemas reais: assistentes com LangGraph conectados aos sistemas de um escritório contábil e visão computacional e visualização 3D para inspeção industrial. Também uso agentes de IA no meu fluxo de desenvolvimento, com revisão, rastreabilidade e controle sobre o que chega à produção.',
  ],
  pillars: [
    {
      title: 'Back-end e arquitetura',
      text: 'PHP (Symfony, Laravel), Python (FastAPI) e Node.js. APIs REST, microsserviços, DDD, CQRS e arquitetura hexagonal.',
    },
    {
      title: 'Front-end',
      text: 'React, Next.js, TypeScript e Vue.js, com Tailwind CSS e foco em interfaces claras e responsivas.',
    },
    {
      title: 'IA aplicada',
      text: 'Agentes com LangGraph e LangChain, tool calling e API da OpenAI; visão computacional com SAM, OWLv2 e PyTorch, com avaliação reprodutível.',
    },
    {
      title: 'Dados e Cloud',
      text: 'Oracle (PL/SQL), PostgreSQL e MySQL. Docker, Oracle Cloud Infrastructure e observabilidade com Grafana.',
    },
  ],
  facts: [
    { label: 'Localidade', value: 'Brasília, DF · Trabalho remoto', icon: 'map-pin' },
    {
      label: 'Formação',
      value: 'Análise e Desenvolvimento de Sistemas (UNIP) · Pós-graduações em andamento (GRAN)',
      icon: 'academic-cap',
    },
    { label: 'Interesses', value: 'Musculação, esportes e bateria', icon: 'sparkles' },
  ],
}

export const skillGroups = [
  {
    title: 'Linguagens',
    items: ['PHP', 'Python', 'TypeScript', 'JavaScript', 'SQL', 'PL/SQL'],
  },
  {
    title: 'Back-end',
    items: [
      'Symfony',
      'Laravel',
      'FastAPI',
      'Node.js',
      'Fastify',
      'Doctrine ORM',
      'APIs REST',
      'OpenAPI / Swagger',
      'JWT e OAuth2',
    ],
  },
  {
    title: 'Arquitetura e práticas',
    items: [
      'DDD',
      'CQRS',
      'Arquitetura hexagonal',
      'Microsserviços',
      'Design Patterns',
      'Testes automatizados',
      'Scrum e Kanban',
      'Jira',
      'WordPress',
    ],
  },
  {
    title: 'IA aplicada',
    items: [
      'LangGraph',
      'LangChain',
      'OpenAI API',
      'Agentes com tool calling',
      'Visão computacional',
      'SAM 2.1 / SAM 3',
      'OWLv2',
      'PyTorch',
      'Hugging Face Transformers',
      'OpenCV',
      'Claude Code',
      'Codex',
    ],
  },
  {
    title: 'Front-end',
    items: [
      'React',
      'Next.js',
      'Vue.js',
      'React Native',
      'Tailwind CSS',
      'Zustand',
      'Redux',
      'three.js / React Three Fiber',
      'Vite',
    ],
  },
  {
    title: 'Banco de dados',
    items: ['Oracle Database', 'PostgreSQL', 'MySQL / MariaDB', 'SQLite'],
  },
  {
    title: 'Cloud e DevOps',
    items: [
      'Docker',
      'Oracle Cloud Infrastructure',
      'GitHub Actions',
      'CI/CD',
      'Nginx / Apache',
      'Linux',
      'Grafana',
    ],
  },
]

export const experiences = [
  {
    company: 'Autônomo',
    role: 'Desenvolvedor Full Stack e IA Aplicada',
    period: 'Mar 2026 – Atual',
    location: 'Remoto · Freelance',
    current: true,
    summary:
      'Consultoria independente em desenvolvimento de sistemas, IA aplicada e visão computacional.',
    allocations: [
      {
        label: 'Cliente',
        client: 'Cogmo Technology · Inspeção industrial offshore',
        period: 'Out 2026 – Atual',
        summary:
          'Projetos de visão computacional e visualização 3D para inspeção de corrosão em unidades offshore.',
        highlights: [
          'Busca de elementos por texto em panoramas 360° com SAM 2.1, SAM 3 e OWLv2, com conjuntos de avaliação reprodutíveis (validação e teste) e cache de embeddings em nuvem.',
          'Plataforma web de inspeção com nuvens de pontos de laser scanner na resolução original (dezenas de milhões de pontos na GPU) e medição das regiões de corrosão detectadas.',
          'Visualizador que liga as fotos de inspeção ao modelo CAD 3D da unidade, com a posição da câmera de cada foto.',
        ],
        stack: [
          'Python',
          'PyTorch',
          'SAM 3',
          'OWLv2',
          'OpenCV',
          'FastAPI',
          'React',
          'three.js',
          'Fastify',
          'Azure',
        ],
      },
      {
        label: 'Cliente',
        client: 'Cogmo Technology · Setor contábil',
        period: 'Mar 2026 – Set 2026',
        summary: 'Soluções com IA generativa e sistemas web para um escritório de contabilidade.',
        highlights: [
          'Assistente de IA com tool calling em Python, LangGraph e FastAPI: consulta e download de documentos, certidões e notas fiscais, leitura de PDFs, anexos de imagem e áudio e confirmação humana antes de qualquer ação que altere dados.',
          'Portal do cliente com assistente conversacional (React, TypeScript e backend Python/LangGraph com streaming), reunindo documentos fiscais, guias, certidões e visão 360 do cliente.',
          'Agente de pré-atendimento integrado ao Chatwoot e ao WhatsApp, com triagem multi-turno e encaminhamento para equipes humanas.',
          'Dashboard de qualidade e CSAT com análise por IA e painel de governança de prompts, ferramentas e custos de IA.',
        ],
        stack: [
          'Python',
          'LangGraph',
          'LangChain',
          'FastAPI',
          'OpenAI API',
          'React',
          'TypeScript',
          'Laravel',
          'PostgreSQL',
          'Grafana',
        ],
      },
    ],
  },
  {
    company: 'Softtek',
    role: 'Desenvolvedor Full Stack',
    period: 'Set 2025 – Dez 2026',
    location: 'Remoto',
    summary: 'Consultoria de software, com alocação em projetos de clientes.',
    allocations: [
      {
        client: 'VitruTech · Vitru Educação',
        period: 'Jun 2026 – Dez 2026',
        summary:
          'Modernização da plataforma financeira e comercial, migrando funcionalidades de um ERP acadêmico legado em PHP para microsserviços.',
        highlights: [
          'APIs REST em PHP 8.4 e Symfony 8 com Doctrine ORM, seguindo DDD, CQRS e arquitetura hexagonal, com documentação OpenAPI e testes automatizados.',
          'Integração das telas legadas ao novo microsserviço: taxas de inscrição, cursos livres, convênios de alunos, pagamento com cartão e simulação de ofertas.',
          'Consultas otimizadas em Oracle Database e qualidade garantida com PHPStan, PHPMD e code review.',
        ],
        stack: ['PHP', 'Symfony', 'Doctrine ORM', 'Oracle Database', 'Docker', 'Jira'],
      },
      {
        client: 'Dr. Consulta · HealthTech',
        period: 'Set 2025 – Jun 2026',
        summary:
          'Evolução e sustentação de aplicações de alta escala no setor de saúde, com foco em front-end.',
        highlights: [
          'Features em React, Next.js, TypeScript e SCSS, com estado em Zustand e Redux e integração com APIs REST.',
          'Ferramentas de analytics e marketing (Insider e Google) desacopladas do código de negócio com os padrões Adapter e Strategy.',
          'Testes unitários e de integração para eventos de transação e navegação.',
        ],
        stack: ['React', 'Next.js', 'TypeScript', 'SCSS', 'Zustand', 'Redux'],
      },
    ],
  },
  {
    company: 'Grupo Simão Sarkis',
    role: 'Desenvolvedor Full Stack',
    period: 'Out 2024 – Out 2025',
    location: 'Brasília, DF · Presencial',
    summary:
      'Manutenção, evolução e desenvolvimento de sistemas internos para o setor hoteleiro, atendendo Compras, Financeiro, RH e Contabilidade.',
    highlights: [
      'Servidores PHP para relatórios PDF dinâmicos e novas funcionalidades.',
      'Interfaces em Vue.js e React com Tailwind CSS, consumindo APIs documentadas em Swagger.',
      'Consultas, views e análises em Oracle Database (PL/SQL), com gestão de recursos na Oracle Cloud Infrastructure.',
    ],
    stack: ['PHP', 'Vue.js', 'React', 'Tailwind CSS', 'Oracle Database', 'OCI'],
  },
  {
    company: 'LS Tecnologia',
    role: 'Estagiário em Desenvolvimento Web Full Stack',
    period: 'Out 2024 – Jan 2025',
    location: 'Bahia · Remoto',
    summary:
      'Desenvolvimento de um ERP SaaS de controladoria hospitalar em arquitetura de microsserviços.',
    highlights: [
      'Endpoints e regras de negócio em Laravel, com componentes reutilizáveis em Vue.js.',
      'Integração entre serviços independentes em ambiente distribuído, com consultas complexas em PostgreSQL.',
    ],
    stack: ['PHP', 'Laravel', 'Vue.js', 'PostgreSQL', 'Jira'],
  },
  {
    company: 'Grupo Simão Sarkis',
    role: 'Suporte Técnico em TI N1',
    period: 'Jun 2023 – Out 2024',
    location: 'Brasília, DF · Presencial',
    summary:
      'Suporte técnico a toda a empresa em ambientes Windows, macOS e Linux, com gestão de usuários no Active Directory, redes, servidores locais e parque de impressão.',
  },
  {
    company: 'Winner Recursos Humanos · Amazon',
    role: 'Assistente de Operações',
    period: 'Abr 2023 – Jun 2023',
    location: 'Brasília, DF · Presencial',
    summary: 'Serviços temporários de operações logísticas para a ID Logistics e a Amazon.',
  },
]

export const education = [
  {
    course:
      'Pós-graduação em Arquitetura e Desenvolvimento de Sistemas com ênfase em Padrões de Projeto',
    institution: 'GRAN',
    period: 'Jun 2025 – Dez 2026 (previsão)',
  },
  {
    course: 'Pós-graduação em Desenvolvimento Full Stack e Cloud Computing',
    institution: 'GRAN',
    period: 'Conclusão prevista em Dez 2026',
  },
  {
    course: 'Tecnologia em Análise e Desenvolvimento de Sistemas',
    institution: 'Universidade Paulista (UNIP)',
    period: '2022 – 2024',
  },
]

export const projects = [
  {
    title: 'Modernização da plataforma financeira de um grupo educacional',
    sector: 'Ensino superior · Modernização de legado',
    description:
      'Migração gradual das funcionalidades financeiras e comerciais de um ERP acadêmico legado em PHP para um microsserviço em Symfony. Cada tela legada passa a consumir a nova API e é ativada por parâmetro, com retorno imediato à versão anterior quando necessário.',
    role: 'Desenvolvedor no time de modernização: APIs do microsserviço, integração das telas legadas e controle de ativação por tela.',
    highlights: [
      'DDD, CQRS e arquitetura hexagonal em PHP 8.4 e Symfony 8',
      'Fronteiras entre camadas verificadas com Deptrac',
      'Ativação por tela com retorno imediato ao legado',
      'Tela legada preservada integralmente durante a transição',
      'Qualidade com PHPStan, PHPUnit e code review',
    ],
    stack: ['PHP', 'Symfony', 'Doctrine ORM', 'Oracle Database', 'OpenAPI', 'Docker'],
  },
  {
    title: 'Portal do cliente com assistente de IA',
    sector: 'Setor contábil · IA generativa',
    description:
      'Portal em que a equipe de atendimento consulta, por conversa, documentos fiscais, notas, guias, certidões e a visão 360° de cada empresa cliente. O assistente usa ferramentas que consultam ERPs e bases fiscais pelo backend e responde em streaming.',
    role: 'Autor principal: arquitetura, backend LangGraph, ferramentas de integração e interface.',
    highlights: [
      'Agente LangGraph com ferramentas integradas a ERPs',
      'Respostas em streaming com Assistant UI',
      'Curadoria por feedbacks e snapshots de conversas',
      'Falhas de ferramentas com logs sanitizados',
      '35 arquivos de testes automatizados',
    ],
    stack: ['Python', 'LangGraph', 'FastAPI', 'OpenAI API', 'React', 'TypeScript', 'Assistant UI'],
  },
  {
    title: 'Inspeção de corrosão com visão computacional',
    sector: 'Indústria offshore · Visão computacional e 3D',
    description:
      'Plataforma web para inspeção de corrosão em unidades offshore: nuvens de pontos de laser scanner transmitidas ao navegador na resolução original, panorama 360° e medição das regiões de corrosão detectadas.',
    role: 'Coautor, responsável pela busca de elementos por texto no panorama 360° com modelos de segmentação e pela sua avaliação.',
    highlights: [
      'SAM 2.1, SAM 3 e OWLv2 com PyTorch',
      'Avaliação reprodutível: validação e teste separados',
      'Cache de embeddings em armazenamento em nuvem',
      '26,85 milhões de pontos renderizados na GPU',
      'API Fastify e cliente React Three Fiber',
    ],
    stack: ['Python', 'PyTorch', 'SAM 3', 'OpenCV', 'TypeScript', 'React', 'three.js', 'Fastify'],
  },
]
