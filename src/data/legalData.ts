export interface PracticeArea {
  id: string;
  index: string;
  title: string;
  description: string;
  subjectValue: string;
  iconName: 'shield' | 'award' | 'fileCheck' | 'userCheck' | 'scale';
}

export interface DifferentialItem {
  index: string;
  title: string;
  description: string;
  iconName: 'user' | 'eye' | 'shieldCheck' | 'compass';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const OFFICE_INFO = {
  lawyerName: 'Dr. Guilherme Freitas Machado',
  brandName: 'Guilherme Freitas Machado',
  subtitle: 'Advocacia',
  oab: 'OAB/MG 109.431',
  city: 'Buritis',
  state: 'MG',
  stateFull: 'Minas Gerais',
  addressLine1: 'Rua Ceará, 373 – Centro',
  addressLine2: 'Buritis – MG',
  cep: '38660-000',
  fullAddress: 'Rua Ceará, 373 – Centro, Buritis – MG, CEP: 38660-000',
  phoneDisplay: '(38) 99833-1154',
  whatsappUrl: 'https://wa.me/5538998331154',
  instagramHandle: '@guilhermedr46',
  instagramUrl: 'https://www.instagram.com/guilhermedr46/',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Rua+Cear%C3%A1%2C+373+-+Centro%2C+Buritis+-+MG%2C+38660-000',
  osmEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=-46.4360%2C-15.6320%2C-46.4080%2C-15.6100&layer=mapnik&marker=-15.6211%2C-46.4222',
} as const;

export const GENERATED_ASSETS = {
  heroSculpture: '/src/assets/images/hero_justice_sculpture_1796172712076.jpg',
  aboutLibrary: '/src/assets/images/about_law_library_1796172713239.jpg',
  consultationSuite: '/src/assets/images/office_consultation_suite_1796172713720.jpg',
} as const;

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'previdenciario',
    index: '01',
    title: 'Direito Previdenciário',
    description:
      'Orientação em questões relacionadas aos benefícios previdenciários e demandas envolvendo o INSS.',
    subjectValue: 'Direito Previdenciário',
    iconName: 'shield',
  },
  {
    id: 'aposentadorias',
    index: '02',
    title: 'Aposentadorias',
    description:
      'Orientação e análise jurídica sobre possibilidades de aposentadoria, conforme os requisitos legais.',
    subjectValue: 'Aposentadorias',
    iconName: 'award',
  },
  {
    id: 'beneficios-inss',
    index: '03',
    title: 'Benefícios do INSS',
    description: 'Análise de situações relacionadas aos benefícios previdenciários.',
    subjectValue: 'Benefícios do INSS',
    iconName: 'fileCheck',
  },
  {
    id: 'atendimento-juridico',
    index: '04',
    title: 'Atendimento Jurídico',
    description:
      'Atendimento individualizado para compreender as necessidades de cada situação.',
    subjectValue: 'Atendimento Jurídico',
    iconName: 'userCheck',
  },
  {
    id: 'consultoria-juridica',
    index: '05',
    title: 'Consultoria Jurídica',
    description:
      'Orientação jurídica e análise de questões apresentadas pelo cliente.',
    subjectValue: 'Consultoria Jurídica',
    iconName: 'scale',
  },
];

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    index: '01',
    title: 'Atendimento individualizado',
    description: 'Cada situação merece uma análise cuidadosa de suas particularidades.',
    iconName: 'user',
  },
  {
    index: '02',
    title: 'Transparência',
    description: 'Comunicação clara sobre os procedimentos e as possibilidades jurídicas.',
    iconName: 'eye',
  },
  {
    index: '03',
    title: 'Responsabilidade',
    description: 'Atuação pautada pela ética e pelo respeito às normas profissionais.',
    iconName: 'shieldCheck',
  },
  {
    index: '04',
    title: 'Compromisso',
    description: 'Acompanhamento responsável das questões jurídicas apresentadas.',
    iconName: 'compass',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Primeiro contato',
    description: 'O cliente apresenta sua necessidade.',
  },
  {
    number: '02',
    title: 'Análise inicial',
    description: 'As informações e circunstâncias do caso são avaliadas.',
  },
  {
    number: '03',
    title: 'Orientação jurídica',
    description: 'São apresentadas as possibilidades juridicamente cabíveis.',
  },
  {
    number: '04',
    title: 'Acompanhamento',
    description: 'O atendimento prossegue conforme a contratação e as necessidades do caso.',
  },
];
