import type { PageContent } from "./types";

export const pt: PageContent = {
  locale: "pt",
  header: {
    skipLink: "Pular para o conteúdo",
    navLabel: "Navegação principal",
    nav: { work: "Experiência", project: "Projeto pessoal", about: "Sobre", contact: "Contato" },
    languageLabel: "Idioma",
    languageHrefs: { en: "../", pt: "./" },
  },
  hero: {
    role: "Engenheiro de software full stack",
    intro:
      "Desenvolvo aplicativos e os serviços que os sustentam. Na BBC, ajudei a levar o novo Bitesize do primeiro commit ao lançamento para iOS e Android.",
    highlights: ["13 anos de experiência", "TypeScript", "React", "Node.js", "AWS"],
    exploreWork: "Conheça meu trabalho",
    getInTouch: "Entre em contato",
    location: "Salford, Reino Unido",
  },
  work: {
    heading: "Trabalhos em destaque",
    contributionLabel: "Minha contribuição",
    bitesize: {
      eyebrow: "BBC · 2024–2026",
      title: "A reconstrução do BBC Bitesize",
      summary:
        "Trabalhei nos novos aplicativos para iOS e Android e nos serviços em Node.js, das primeiras versões ao lançamento público em agosto de 2026.",
      contribution:
        "Fui responsável pela personalização de ponta a ponta, dos serviços em TypeScript e Express no AWS Lambda às telas nativas que os estudantes usam.",
      appLink: "Baixe o aplicativo",
      photoAlt: "Os prédios iluminados da BBC refletidos na água em Salford Quays",
    },
    vehicleSearch: {
      eyebrow: "Modix UK · Cox Automotive",
      title: "Uma busca de veículos mais rápida",
      summary:
        "Quem procurava um carro esperava cerca de 8 a 10 segundos pelos resultados. Na Modix, ajudei a reduzir essa espera para menos de um segundo.",
      contribution:
        "Propus e implementei a migração gradual de PHP e Smarty para React. Substituímos as páginas em etapas, com o produto em funcionamento.",
      metricSubject: "Busca de veículos",
      metricMeasure: "Tempo de carregamento",
      before: "Antes",
      after: "Depois",
    },
    notes: [
      {
        eyebrow: "BBC · 2024–2025",
        title: "Um tutor que consulta os guias de estudo",
        summary:
          "Para um piloto testado com estudantes, desenvolvi um backend na AWS que busca material do Bitesize antes de gerar cada resposta. Depois, migrei o serviço de Node.js para Python.",
      },
      {
        eyebrow: "BBC · 2023–2024",
        title: "Um portal para as comunidades de engenharia",
        summary:
          "Levei uma ideia de hackathon para produção e reuni materiais que estavam espalhados em várias ferramentas. Criei o portal em React, TypeScript e GraphQL e simplifiquei a hospedagem com uma versão estática.",
      },
    ],
  },
  project: {
    eyebrow: "Projeto pessoal",
    title: "Painel de candidaturas",
    summary:
      "Um lugar para acompanhar cada candidatura, da vaga salva ao encerramento do processo. Com uma conta, você mantém seus dados privados e atualiza cada etapa.",
    stack:
      "Desenvolvi o projeto com Next.js, TypeScript, PostgreSQL e Prisma. A infraestrutura é definida em AWS CDK e a aplicação roda no ECS Fargate.",
    visit: "Abrir o projeto",
    source: "Ver código no GitHub",
    stages: ["Salva", "Enviada", "Entrevista", "Encerrada"],
  },
  about: {
    heading: "Sobre mim",
    story:
      "Minha trajetória começou no sul do Brasil e me trouxe até Salford, no Reino Unido. Em 13 anos de engenharia de software, trabalhei com web, aplicativos nativos e backend. Passei mais de quatro desses anos na BBC.",
    education: {
      eyebrow: "Formação · 2023–2024",
      school: "University of Bolton",
      text: "Depois de estudar Análise e Desenvolvimento de Sistemas no Brasil, concluí a graduação no Reino Unido com First Class Honours. A apresentação do meu tutor interativo com IA recebeu um certificado de destaque na mostra de projetos de 2024.",
    },
  },
  footer: {
    heading: "Entre em contato",
    text: "Quer conversar sobre um projeto ou saber mais sobre meu trabalho? Você pode falar comigo pelo LinkedIn.",
    linkedin: "Fale comigo no LinkedIn",
    github: "Perfil no GitHub",
    photoCredit: "Créditos da foto · RussellHarryLee",
    backToTop: "Voltar ao início",
    cookieSettings: "Preferências de cookies",
  },
  consent: {
    heading: "Cookies",
    text: "Gostaria de usar o Google Analytics para contar as visitas e saber como as pessoas chegam a esta página. Ele grava cookies e compartilha dados da visita com o Google. Você pode mudar sua escolha quando quiser, pelo rodapé.",
    policyLink: "Como o Google usa esses dados",
    policyHref: "https://policies.google.com/technologies/partner-sites?hl=pt-BR",
    newTab: "(abre em uma nova aba)",
    accept: "Aceitar",
    reject: "Recusar",
  },
};
