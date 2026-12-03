export const languages = {
  en: 'English',
  es: 'Español',
  pt: 'Português',
} as const;

export type Locale = keyof typeof languages;

export const defaultLocale: Locale = 'en';

export const locales = Object.keys(languages) as Locale[];

type Dict = {
  meta: {
    siteName: string;
    tagline: string;
    description: string;
  };
  nav: {
    home: string;
    about: string;
    services: string;
    contact: string;
  };
  footer: {
    rights: string;
    tagline: string;
    navHeading: string;
    contactHeading: string;
  };
  home: {
    heroTitle: string;
    heroLead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    approachHeading: string;
    approachLead: string;
    pillars: { title: string; body: string }[];
    howHeading: string;
    howLead: string;
    howKicker: string;
    steps: { title: string; body: string }[];
    ctaBandHeading: string;
    ctaBandLead: string;
    ctaBandButton: string;
  };
  a11y: {
    skipToContent: string;
  };
  about: {
    title: string;
    lead: string;
    storyHeading: string;
    story: string[];
    valuesHeading: string;
    values: { title: string; body: string }[];
  };
  services: {
    title: string;
    lead: string;
    items: { title: string; body: string; outcomes: string[] }[];
    noteHeading: string;
    note: string;
  };
  contact: {
    title: string;
    lead: string;
    formName: string;
    formEmail: string;
    formCompany: string;
    formMessage: string;
    formSubmit: string;
    formHint: string;
    directHeading: string;
    emailLabel: string;
    responseNote: string;
  };
};

export const ui: Record<Locale, Dict> = {
  en: {
    meta: {
      siteName: 'TrueLogic',
      tagline: 'Simplicity with results',
      description:
        'TrueLogic is a custom software development firm. We solve the client’s problem with software sized to fit — focused on clarity, outcomes, and lasting value.',
    },
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      contact: 'Contact',
    },
    footer: {
      rights: 'All rights reserved.',
      tagline: 'Simplicity with results',
      navHeading: 'Explore',
      contactHeading: 'Get in touch',
    },
    home: {
      heroTitle: 'Software sized to the problem.',
      heroLead:
        'We build custom software that fits your business — no stack dogma, no unused complexity. Just clarity and results.',
      ctaPrimary: 'Start a conversation',
      ctaSecondary: 'See how we work',
      approachHeading: 'Client-focused by design',
      approachLead:
        'Technology is a means. The goal is a clear outcome for your team, your customers, and your operations.',
      pillars: [
        {
          title: 'Fit over fashion',
          body: 'We choose tools and architecture for your constraints — not for trends or our comfort zone.',
        },
        {
          title: 'Right-sized delivery',
          body: 'Enough software to solve the problem well. Nothing you will maintain for no reason.',
        },
        {
          title: 'Partnership, not handoff',
          body: 'We stay close to stakeholders, speak plainly, and keep decisions visible as the work progresses.',
        },
      ],
      howHeading: 'How engagement works',
      howLead: 'A short path from problem to working software.',
      howKicker: 'Process',
      steps: [
        {
          title: 'Understand',
          body: 'We map the real problem, constraints, and success criteria with your team.',
        },
        {
          title: 'Shape',
          body: 'We propose a lean scope, architecture sketch, and delivery plan you can act on.',
        },
        {
          title: 'Build & refine',
          body: 'We ship in focused iterations, measure against outcomes, and adjust without ceremony.',
        },
      ],
      ctaBandHeading: 'Ready when you are',
      ctaBandLead: 'Tell us what you need to solve. We will reply with a clear next step.',
      ctaBandButton: 'Contact TrueLogic',
    },
    a11y: {
      skipToContent: 'Skip to content',
    },
    about: {
      title: 'About TrueLogic',
      lead: 'A software firm built around the client’s problem — not a preferred stack.',
      storyHeading: 'Who we are',
      story: [
        'TrueLogic is a custom software development firm. We help organizations turn messy operational and product challenges into software that is clear, maintainable, and sized to fit.',
        'We are not tied to a single technology stack. Language, platform, and tooling follow the problem, your team’s reality, and the longevity you need.',
        'Our working principle is simple: simplicity with results. Every decision should make the path to value shorter and the outcome easier to own.',
      ],
      valuesHeading: 'What we stand for',
      values: [
        {
          title: 'Clarity first',
          body: 'Plain language, visible trade-offs, and software your team can understand.',
        },
        {
          title: 'Outcomes over output',
          body: 'We measure progress by what changes for the business — not by ticket volume.',
        },
        {
          title: 'Durable craft',
          body: 'Clean structure, thoughtful interfaces, and documentation that survives the first release.',
        },
      ],
    },
    services: {
      title: 'Services',
      lead: 'Custom software shaped around your problem — from discovery through delivery and evolution.',
      items: [
        {
          title: 'Product & platform development',
          body: 'Design and build web applications, internal tools, and product surfaces that match how your business actually works.',
          outcomes: [
            'MVP and production releases',
            'Integrations with existing systems',
            'Maintainable codebases your team can own',
          ],
        },
        {
          title: 'Discovery & solution design',
          body: 'Before writing code, we clarify the problem, map stakeholders, and define a right-sized technical approach.',
          outcomes: [
            'Problem framing and success metrics',
            'Architecture options with trade-offs',
            'Scoped delivery roadmap',
          ],
        },
        {
          title: 'Modernization & optimization',
          body: 'Improve legacy systems, reduce friction, and replace brittle processes with software that fits today’s operations.',
          outcomes: [
            'Incremental rewrites without big-bang risk',
            'Performance and reliability improvements',
            'Process automation where it pays off',
          ],
        },
        {
          title: 'Advisory & partnership',
          body: 'Ongoing technical partnership for teams that need seasoned judgment without a full-time hire.',
          outcomes: [
            'Architecture and hiring guidance',
            'Delivery coaching',
            'Vendor and build-vs-buy decisions',
          ],
        },
      ],
      noteHeading: 'Stack-agnostic on purpose',
      note: 'We work across modern web, backend, data, and cloud environments. The stack is chosen for fit — security, team skills, cost, and longevity — not for brand loyalty.',
    },
    contact: {
      title: 'Contact',
      lead: 'Share the problem you need to solve. We will come back with a clear next step.',
      formName: 'Name',
      formEmail: 'Work email',
      formCompany: 'Company',
      formMessage: 'What should we help you solve?',
      formSubmit: 'Send message',
      formHint: 'This form opens your email client with a prefilled message. Prefer writing us directly? Use the address below.',
      directHeading: 'Direct email',
      emailLabel: 'hello@truelogic.tech',
      responseNote: 'We typically respond within one business day.',
    },
  },
  es: {
    meta: {
      siteName: 'TrueLogic',
      tagline: 'Simplicidad con resultados',
      description:
        'TrueLogic es una firma de desarrollo de software a medida. Resolvemos el problema del cliente con software del tamaño justo — con claridad, resultados y valor duradero.',
    },
    nav: {
      home: 'Inicio',
      about: 'Nosotros',
      services: 'Servicios',
      contact: 'Contacto',
    },
    footer: {
      rights: 'Todos los derechos reservados.',
      tagline: 'Simplicidad con resultados',
      navHeading: 'Explorar',
      contactHeading: 'Contacto',
    },
    home: {
      heroTitle: 'Software a la medida del problema.',
      heroLead:
        'Construimos software a medida que encaja en tu negocio — sin dogmas de stack ni complejidad inútil. Solo claridad y resultados.',
      ctaPrimary: 'Iniciar conversación',
      ctaSecondary: 'Cómo trabajamos',
      approachHeading: 'Enfoque en el cliente',
      approachLead:
        'La tecnología es un medio. El objetivo es un resultado claro para tu equipo, tus clientes y tus operaciones.',
      pillars: [
        {
          title: 'Encaje antes que moda',
          body: 'Elegimos herramientas y arquitectura según tus restricciones — no por tendencias ni por comodidad nuestra.',
        },
        {
          title: 'Entrega del tamaño justo',
          body: 'El software suficiente para resolver bien el problema. Nada que mantengas sin motivo.',
        },
        {
          title: 'Sociedad, no entrega ciega',
          body: 'Nos mantenemos cerca de las partes interesadas, hablamos con claridad y hacemos visibles las decisiones.',
        },
      ],
      howHeading: 'Cómo funciona el engagement',
      howLead: 'Un camino corto del problema al software en marcha.',
      howKicker: 'Proceso',
      steps: [
        {
          title: 'Entender',
          body: 'Mapeamos el problema real, las restricciones y los criterios de éxito con tu equipo.',
        },
        {
          title: 'Dar forma',
          body: 'Proponemos un alcance ágil, un boceto de arquitectura y un plan de entrega accionable.',
        },
        {
          title: 'Construir y refinar',
          body: 'Entregamos en iteraciones enfocadas, medimos resultados y ajustamos sin ceremonias.',
        },
      ],
      ctaBandHeading: 'Cuando quieras empezar',
      ctaBandLead: 'Cuéntanos qué necesitas resolver. Responderemos con un siguiente paso claro.',
      ctaBandButton: 'Contactar TrueLogic',
    },
    a11y: {
      skipToContent: 'Saltar al contenido',
    },
    about: {
      title: 'Sobre TrueLogic',
      lead: 'Una firma de software centrada en el problema del cliente — no en un stack favorito.',
      storyHeading: 'Quiénes somos',
      story: [
        'TrueLogic es una firma de desarrollo de software a medida. Ayudamos a organizaciones a convertir desafíos operativos y de producto en software claro, mantenible y del tamaño justo.',
        'No estamos atados a un único stack tecnológico. El lenguaje, la plataforma y las herramientas siguen al problema, a la realidad de tu equipo y a la longevidad que necesitas.',
        'Nuestro principio es simple: simplicidad con resultados. Cada decisión debe acortar el camino al valor y facilitar que el resultado sea tuyo.',
      ],
      valuesHeading: 'En qué creemos',
      values: [
        {
          title: 'Claridad primero',
          body: 'Lenguaje directo, trade-offs visibles y software que tu equipo pueda entender.',
        },
        {
          title: 'Resultados sobre volumen',
          body: 'Medimos el avance por lo que cambia en el negocio — no por la cantidad de tickets.',
        },
        {
          title: 'Oficio durable',
          body: 'Estructura limpia, interfaces pensadas y documentación que sobrevive al primer release.',
        },
      ],
    },
    services: {
      title: 'Servicios',
      lead: 'Software a medida alrededor de tu problema — desde el discovery hasta la entrega y la evolución.',
      items: [
        {
          title: 'Desarrollo de producto y plataformas',
          body: 'Diseñamos y construimos aplicaciones web, herramientas internas y superficies de producto que reflejan cómo opera tu negocio.',
          outcomes: [
            'MVP y releases de producción',
            'Integraciones con sistemas existentes',
            'Bases de código mantenibles que tu equipo puede apropiar',
          ],
        },
        {
          title: 'Discovery y diseño de solución',
          body: 'Antes de escribir código, aclaramos el problema, mapeamos stakeholders y definimos un enfoque técnico del tamaño justo.',
          outcomes: [
            'Encuadre del problema y métricas de éxito',
            'Opciones de arquitectura con trade-offs',
            'Hoja de ruta de entrega acotada',
          ],
        },
        {
          title: 'Modernización y optimización',
          body: 'Mejoramos sistemas legacy, reducimos fricción y reemplazamos procesos frágiles con software que encaja en la operación de hoy.',
          outcomes: [
            'Reescrituras incrementales sin riesgo big-bang',
            'Mejoras de rendimiento y fiabilidad',
            'Automatización donde realmente conviene',
          ],
        },
        {
          title: 'Advisory y partnership',
          body: 'Acompañamiento técnico continuo para equipos que necesitan criterio experimentado sin una contratación full-time.',
          outcomes: [
            'Guía de arquitectura y contratación',
            'Coaching de delivery',
            'Decisiones make-vs-buy y de proveedores',
          ],
        },
      ],
      noteHeading: 'Agnósticos de stack a propósito',
      note: 'Trabajamos en web moderno, backend, datos y cloud. El stack se elige por encaje — seguridad, skills del equipo, costo y longevidad — no por lealtad de marca.',
    },
    contact: {
      title: 'Contacto',
      lead: 'Cuéntanos el problema que necesitas resolver. Volveremos con un siguiente paso claro.',
      formName: 'Nombre',
      formEmail: 'Email de trabajo',
      formCompany: 'Empresa',
      formMessage: '¿Qué deberíamos ayudarte a resolver?',
      formSubmit: 'Enviar mensaje',
      formHint: 'Este formulario abre tu cliente de correo con un mensaje preparado. ¿Prefieres escribirnos directo? Usa la dirección de abajo.',
      directHeading: 'Email directo',
      emailLabel: 'hello@truelogic.tech',
      responseNote: 'Normalmente respondemos en un día hábil.',
    },
  },
  pt: {
    meta: {
      siteName: 'TrueLogic',
      tagline: 'Simplicidade com resultados',
      description:
        'A TrueLogic é uma empresa de desenvolvimento de software sob medida. Resolvemos o problema do cliente com software do tamanho certo — com clareza, resultados e valor duradouro.',
    },
    nav: {
      home: 'Início',
      about: 'Sobre',
      services: 'Serviços',
      contact: 'Contato',
    },
    footer: {
      rights: 'Todos os direitos reservados.',
      tagline: 'Simplicidade com resultados',
      navHeading: 'Explorar',
      contactHeading: 'Fale conosco',
    },
    home: {
      heroTitle: 'Software no tamanho do problema.',
      heroLead:
        'Construímos software sob medida que cabe no seu negócio — sem dogma de stack e sem complexidade sobrando. Só clareza e resultados.',
      ctaPrimary: 'Começar conversa',
      ctaSecondary: 'Como trabalhamos',
      approachHeading: 'Foco no cliente por desenho',
      approachLead:
        'Tecnologia é meio. O objetivo é um resultado claro para o seu time, seus clientes e suas operações.',
      pillars: [
        {
          title: 'Encaixe acima de moda',
          body: 'Escolhemos ferramentas e arquitetura pelas suas restrições — não por tendência nem pela nossa zona de conforto.',
        },
        {
          title: 'Entrega no tamanho certo',
          body: 'Software suficiente para resolver bem o problema. Nada que você mantenha sem motivo.',
        },
        {
          title: 'Parceria, não entrega cega',
          body: 'Ficamos perto dos stakeholders, falamos de forma direta e deixamos decisões visíveis ao longo do trabalho.',
        },
      ],
      howHeading: 'Como funciona o engajamento',
      howLead: 'Um caminho curto do problema ao software em produção.',
      howKicker: 'Processo',
      steps: [
        {
          title: 'Entender',
          body: 'Mapeamos o problema real, restrições e critérios de sucesso com o seu time.',
        },
        {
          title: 'Dar forma',
          body: 'Propomos um escopo enxuto, um esboço de arquitetura e um plano de entrega acionável.',
        },
        {
          title: 'Construir e refinar',
          body: 'Entregamos em iterações focadas, medimos resultados e ajustamos sem cerimônia.',
        },
      ],
      ctaBandHeading: 'Quando você quiser começar',
      ctaBandLead: 'Conte o que precisa resolver. Respondemos com um próximo passo claro.',
      ctaBandButton: 'Falar com a TrueLogic',
    },
    a11y: {
      skipToContent: 'Pular para o conteúdo',
    },
    about: {
      title: 'Sobre a TrueLogic',
      lead: 'Uma empresa de software centrada no problema do cliente — não em um stack favorito.',
      storyHeading: 'Quem somos',
      story: [
        'A TrueLogic é uma empresa de desenvolvimento de software sob medida. Ajudamos organizações a transformar desafios operacionais e de produto em software claro, sustentável e do tamanho certo.',
        'Não estamos presos a um único stack tecnológico. Linguagem, plataforma e ferramentas seguem o problema, a realidade do seu time e a longevidade que você precisa.',
        'Nosso princípio é simples: simplicidade com resultados. Cada decisão deve encurtar o caminho até o valor e facilitar que o resultado seja seu.',
      ],
      valuesHeading: 'No que acreditamos',
      values: [
        {
          title: 'Clareza em primeiro lugar',
          body: 'Linguagem direta, trade-offs visíveis e software que o seu time consegue entender.',
        },
        {
          title: 'Resultados acima de volume',
          body: 'Medimos progresso pelo que muda no negócio — não pela quantidade de tickets.',
        },
        {
          title: 'Ofício durável',
          body: 'Estrutura limpa, interfaces pensadas e documentação que sobrevive ao primeiro release.',
        },
      ],
    },
    services: {
      title: 'Serviços',
      lead: 'Software sob medida em torno do seu problema — da descoberta à entrega e evolução.',
      items: [
        {
          title: 'Desenvolvimento de produto e plataformas',
          body: 'Projetamos e construímos aplicações web, ferramentas internas e superfícies de produto alinhadas à forma como o negócio realmente opera.',
          outcomes: [
            'MVP e releases de produção',
            'Integrações com sistemas existentes',
            'Codebases sustentáveis que o time pode assumir',
          ],
        },
        {
          title: 'Discovery e desenho de solução',
          body: 'Antes de escrever código, esclarecemos o problema, mapeamos stakeholders e definimos uma abordagem técnica no tamanho certo.',
          outcomes: [
            'Enquadramento do problema e métricas de sucesso',
            'Opções de arquitetura com trade-offs',
            'Roadmap de entrega com escopo definido',
          ],
        },
        {
          title: 'Modernização e otimização',
          body: 'Melhoramos sistemas legados, reduzimos atrito e substituímos processos frágeis por software que cabe na operação de hoje.',
          outcomes: [
            'Reescritas incrementais sem risco big-bang',
            'Melhorias de performance e confiabilidade',
            'Automação onde realmente vale a pena',
          ],
        },
        {
          title: 'Advisory e parceria',
          body: 'Parceria técnica contínua para times que precisam de julgamento experiente sem uma contratação full-time.',
          outcomes: [
            'Orientação de arquitetura e contratação',
            'Coaching de delivery',
            'Decisões make-vs-buy e de fornecedores',
          ],
        },
      ],
      noteHeading: 'Agnósticos de stack de propósito',
      note: 'Trabalhamos com web moderno, backend, dados e cloud. O stack é escolhido pelo encaixe — segurança, skills do time, custo e longevidade — não por lealdade de marca.',
    },
    contact: {
      title: 'Contato',
      lead: 'Conte o problema que precisa resolver. Voltamos com um próximo passo claro.',
      formName: 'Nome',
      formEmail: 'Email de trabalho',
      formCompany: 'Empresa',
      formMessage: 'O que devemos ajudar a resolver?',
      formSubmit: 'Enviar mensagem',
      formHint: 'Este formulário abre o seu cliente de email com uma mensagem pronta. Prefere escrever direto? Use o endereço abaixo.',
      directHeading: 'Email direto',
      emailLabel: 'hello@truelogic.tech',
      responseNote: 'Em geral respondemos em um dia útil.',
    },
  },
};

export function t(locale: Locale) {
  return ui[locale] ?? ui[defaultLocale];
}
