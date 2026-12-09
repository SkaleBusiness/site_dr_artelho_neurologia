export interface PriorityCondition {
  id: string;
  title: string;
  shortDescription: string;
  expandedDetails: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  whatsappContext: string;
}

export interface CompactCondition {
  id: string;
  name: string;
  summary: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  professional: {
    displayName: 'Dr. Artelho Guimarães',
    fullName: 'Artelho de Freitas Guimarães Júnior',
    specialty: 'Neurologista',
    specialtyArea: 'Neurologia',
    crm: 'CRM-GO 23.455',
    rqe: 'RQE 21.452',
    city: 'Rio Verde',
    state: 'GO',
    stateFull: 'Goiás',
    regionLabel: 'Rio Verde – GO',
    serviceModality: 'Atendimento particular em Rio Verde, Goiás',
    nearbyCitiesNote:
      'Atendimento presencial em Rio Verde para pacientes da cidade e de municípios da região, como Jataí, Santa Helena de Goiás, Montividiu, Quirinópolis e Acreúna.',
  },
  clinic: {
    name: 'VIVSTAR – Centro Clínico',
    addressLine1: 'Av. 1, 187, Quadra 09, Lote 09',
    addressLine2: 'Parque dos Buritis, Rio Verde – GO',
    fullAddress:
      'VIVSTAR – Centro Clínico · Av. 1, 187, Quadra 09, Lote 09, Parque dos Buritis, Rio Verde – GO',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=VIVSTAR+Centro+Clinico+Av.+1,+187,+Parque+dos+Buritis,+Rio+Verde+-+GO',
  },
  contact: {
    whatsappDisplay: '(64) 99646-6010',
    whatsappNumber: '5564996466010',
    whatsappBaseUrl: 'https://wa.me/556496466010',
    instagramHandle: '@artelho.neuro',
    instagramUrl: 'https://www.instagram.com/artelho.neuro/',
  },
  assets: {
    logoLight: '/assets/aistudio/1_fe9dcac3.png',
    logoDark: '/assets/aistudio/2_fa299760.png',
    heroPortrait: '/assets/aistudio/foto_artelho_d097ea0d.png',
    studioPortrait: '/assets/aistudio/artelho_foto_89e771c9.png',
    synapseMacro: '/src/assets/images/neural_synapse_macro_1796846786427.jpg',
    handsAutonomy: '/src/assets/images/hands_autonomy_movement_1796846786845.jpg',
    botulinumMedical: '/src/assets/images/botulinum_toxin_medical_1796846788659.jpg',
    seniorCare: '/src/assets/images/senior_autonomy_care_1796846788043.jpg',
    brainBlueprint: '/src/assets/images/neuro_brain_blueprint_1796846787942.jpg',
  },
  tracking: {
    // Preencher com os identificadores reais quando publicados em produção
    ga4Id: '',
    gtmId: '',
    googleAdsId: '',
    metaPixelId: '',
  },
  whatsappMessages: {
    header:
      'Olá! Conheci o trabalho do Dr. Artelho Guimarães pelo site e gostaria de informações sobre o agendamento de uma consulta neurológica.',
    hero:
      'Olá! Conheci o trabalho do Dr. Artelho Guimarães pelo site e gostaria de informações sobre o agendamento de uma consulta neurológica em Rio Verde.',
    about:
      'Olá! Li a apresentação do Dr. Artelho Guimarães no site e gostaria de agendar uma avaliação neurológica.',
    areas:
      'Olá! Gostaria de conversar com a equipe de atendimento sobre uma avaliação neurológica para mim ou para um familiar.',
    botulinum:
      'Olá! Gostaria de saber se há indicação de avaliação com o Dr. Artelho Guimarães sobre toxina botulínica terapêutica em Neurologia.',
    differentials:
      'Olá! Gostaria de agendar minha avaliação neurológica particular com o Dr. Artelho Guimarães.',
    whenToSeek:
      'Olá! Gostaria de solicitar informações para agendar uma consulta neurológica com o Dr. Artelho Guimarães.',
    location:
      'Olá! Gostaria de agendar minha consulta com o Dr. Artelho Guimarães na VIVSTAR – Centro Clínico, em Rio Verde.',
    floating:
      'Olá! Gostaria de informações sobre horários e agendamento de consulta com o Dr. Artelho Guimarães.',
  },
  navigation: [
    { label: 'Sobre', href: '#sobre' },
    { label: 'Áreas de atuação', href: '#atuacao' },
    { label: 'Tratamentos', href: '#tratamentos' },
    { label: 'Localização', href: '#localizacao' },
  ],
  credentialsPillars: [
    {
      title: 'UniRV',
      subtitle: 'Graduação em Medicina pela Universidade de Rio Verde',
    },
    {
      title: 'UNICAMP',
      subtitle: 'Residência em Neurologia e Fellowship em distúrbios do movimento',
    },
    {
      title: 'Toxina botulínica',
      subtitle: 'Aplicação terapêutica em Neurologia e reabilitação',
    },
  ],
  priorityConditions: [
    {
      id: 'parkinson',
      title: 'Doença de Parkinson',
      shortDescription:
        'Alterações como lentidão dos movimentos, tremores, rigidez muscular e dificuldades de equilíbrio merecem uma investigação neurológica individualizada.',
      expandedDetails:
        'A avaliação especializada considera o histórico completo, exame neurológico detalhado e o impacto funcional no cotidiano, permitindo definir estratégias terapêuticas e acompanhamento contínuo adaptados a cada fase.',
      image: '/src/assets/images/neural_synapse_macro_1796846786427.jpg',
      imageAlt: 'Representação microscópica de conexões neurais e sinapses em azul',
      featured: true,
      whatsappContext:
        'Olá! Gostaria de informações sobre avaliação neurológica relacionada a distúrbios do movimento com o Dr. Artelho Guimarães.',
    },
    {
      id: 'tremores',
      title: 'Tremores',
      shortDescription:
        'Tremores nas mãos, na cabeça ou em outras regiões do corpo podem apresentar diferentes causas. A avaliação especializada auxilia na investigação e definição do tratamento.',
      expandedDetails:
        'Nem todo tremor tem a mesma origem. O exame clínico busca diferenciar tremores de repouso, posturais ou de ação, identificando causas neurológicas, metabólicas ou medicamentosas para orientar a conduta mais adequada.',
      image: '/src/assets/images/hands_autonomy_movement_1796846786845.jpg',
      imageAlt: 'Mãos humanas apoiadas com serenidade representando precisão e autonomia',
      whatsappContext:
        'Olá! Gostaria de agendar uma consulta neurológica para investigação com o Dr. Artelho Guimarães.',
    },
    {
      id: 'distonias',
      title: 'Distonias',
      shortDescription:
        'Contrações musculares involuntárias podem provocar movimentos repetitivos, alterações posturais, dores e limitações funcionais.',
      expandedDetails:
        'Podem acometer uma região específica (como pescoço, pálpebras ou mão) ou áreas mais amplas. A investigação neurológica orienta o planejamento terapêutico, que pode incluir medicações orais e toxina botulínica terapêutica.',
      whatsappContext:
        'Olá! Gostaria de obter informações sobre consulta para avaliação de movimentos involuntários com o Dr. Artelho Guimarães.',
    },
    {
      id: 'espasticidade',
      title: 'Espasticidade',
      shortDescription:
        'O aumento anormal do tônus muscular pode comprometer a mobilidade e dificultar atividades do cotidiano, especialmente após determinadas lesões neurológicas.',
      expandedDetails:
        'O manejo da espasticidade integra avaliação clínica direcionada e recursos voltados à reabilitação, com foco em conforto, higiene, postura e maior independência nas tarefas diárias.',
      image: '/src/assets/images/senior_autonomy_care_1796846788043.jpg',
      imageAlt: 'Pessoa madura caminhando com tranquilidade em espaço arquitetônico iluminado',
      whatsappContext:
        'Olá! Gostaria de informações sobre avaliação neurológica e reabilitação com o Dr. Artelho Guimarães.',
    },
    {
      id: 'toxina-botulinica',
      title: 'Toxina botulínica terapêutica',
      shortDescription:
        'Recurso utilizado no tratamento de diferentes condições neurológicas, com o objetivo de controlar determinados sintomas e favorecer a funcionalidade.',
      expandedDetails:
        'Aplicada em pontos musculares selecionados após exame físico detalhado, atua na modulação de contrações involuntárias, espasticidade e quadros específicos conforme indicação médica.',
      whatsappContext:
        'Olá! Gostaria de agendar uma avaliação sobre toxina botulínica terapêutica com o Dr. Artelho Guimarães.',
    },
  ] as PriorityCondition[],
  compactConditions: [
    {
      id: 'blefaroespasmo',
      name: 'Blefaroespasmo',
      summary:
        'Contrações involuntárias da musculatura ao redor dos olhos que podem provocar piscamento frequente ou fechamento ocular.',
    },
    {
      id: 'espasmo-hemifacial',
      name: 'Espasmo hemifacial',
      summary:
        'Contrações involuntárias em um dos lados da face, geralmente progressivas, que exigem investigação neurológica e acompanhamento específico.',
    },
    {
      id: 'pernas-inquietas',
      name: 'Síndrome das pernas inquietas',
      summary:
        'Sensação desconfortável nas pernas com necessidade de movimentação, mais perceptível no repouso ou ao anoitecer.',
    },
    {
      id: 'ataxias',
      name: 'Ataxias',
      summary:
        'Alterações na coordenação dos movimentos, na marcha e no equilíbrio que requerem investigação clínica cuidadosa.',
    },
    {
      id: 'tiques',
      name: 'Tiques',
      summary:
        'Movimentos ou vocalizações súbitas e repetitivas cuja avaliação busca compreender a origem e o impacto na rotina.',
    },
    {
      id: 'coreia-huntington',
      name: 'Coreia e doença de Huntington',
      summary:
        'Movimentos involuntários fluidos e irregulares que demandam investigação neurológica especializada e suporte contínuo.',
    },
    {
      id: 'parkinsonismos',
      name: 'Parkinsonismos',
      summary:
        'Conjunto de condições que compartilham lentidão e rigidez muscular, exigindo diagnóstico diferencial minucioso.',
    },
    {
      id: 'neurogeneticas',
      name: 'Doenças neurogenéticas',
      summary:
        'Investigação clínica de condições neurológicas com possível componente hereditário ou familiar.',
    },
    {
      id: 'enxaqueca-cefaleias',
      name: 'Enxaqueca e cefaleias',
      summary:
        'Avaliação de dores de cabeça recorrentes para identificar características clínicas e definir estratégias preventivas e de alívio.',
    },
  ] as CompactCondition[],
  botulinumIndications: [
    'Espasticidade muscular',
    'Distonias',
    'Blefaroespasmo',
    'Espasmo hemifacial',
    'Enxaqueca crônica, em casos selecionados',
  ],
  consultationSteps: [
    {
      number: '01',
      title: 'Escutar',
      description:
        'Compreender suas queixas, necessidades e o impacto dos sintomas na sua rotina.',
    },
    {
      number: '02',
      title: 'Investigar',
      description:
        'Realizar uma avaliação clínica cuidadosa e identificar a necessidade de exames complementares.',
    },
    {
      number: '03',
      title: 'Compreender',
      description:
        'Explicar as hipóteses diagnósticas e esclarecer dúvidas de maneira acessível.',
    },
    {
      number: '04',
      title: 'Cuidar',
      description:
        'Construir um planejamento terapêutico individualizado, considerando as necessidades de cada paciente.',
    },
  ],
  warningSymptoms: [
    'Tremores frequentes',
    'Movimentos involuntários',
    'Rigidez muscular',
    'Lentidão dos movimentos',
    'Alterações no equilíbrio',
    'Dificuldades para caminhar',
    'Contrações musculares involuntárias',
    'Dores de cabeça recorrentes',
    'Alterações progressivas na coordenação motora',
  ],
  faqs: [
    {
      id: 'convenio',
      question: 'O Dr. Artelho atende por convênio?',
      answer:
        'O atendimento é realizado na modalidade particular, com atenção individualizada e planejamento direcionado às necessidades de cada paciente.',
    },
    {
      id: 'reembolso',
      question: 'Meu convênio pode reembolsar a consulta?',
      answer:
        'A equipe disponibiliza a documentação necessária para solicitação de reembolso, conforme as regras e condições do plano de saúde. A aprovação depende da operadora.',
    },
    {
      id: 'parkinson',
      question: 'O Dr. Artelho atende pacientes com Parkinson?',
      answer:
        'Sim. A doença de Parkinson e outros distúrbios do movimento estão entre suas principais áreas de atuação.',
    },
    {
      id: 'toxina',
      question: 'O Dr. Artelho realiza aplicação de toxina botulínica?',
      answer:
        'Sim. A toxina botulínica terapêutica faz parte de sua atuação neurológica, quando existe indicação clínica.',
    },
    {
      id: 'exames',
      question: 'Preciso levar exames para a primeira consulta?',
      answer:
        'Caso possua exames anteriores, receitas ou relatórios médicos, é recomendado levá-los para auxiliar na avaliação.',
    },
    {
      id: 'familiar',
      question: 'Posso agendar uma consulta para um familiar?',
      answer:
        'Sim. A equipe de atendimento poderá auxiliar no agendamento e fornecer as orientações necessárias.',
    },
    {
      id: 'pagamento',
      question: 'Quais são as formas de pagamento?',
      answer:
        'Entre em contato com a equipe para consultar os valores e as condições de pagamento disponíveis, incluindo as opções de cartão.',
    },
    {
      id: 'local',
      question: 'Onde o Dr. Artelho atende?',
      answer: 'Na VIVSTAR – Centro Clínico, em Rio Verde, Goiás.',
    },
    {
      id: 'agendar',
      question: 'Como faço para agendar?',
      answer:
        'Clique em um dos botões de agendamento disponíveis nesta página e converse diretamente com a equipe pelo WhatsApp.',
    },
  ] as FaqItem[],
};

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `${SITE_CONFIG.contact.whatsappBaseUrl}?text=${encoded}`;
}
