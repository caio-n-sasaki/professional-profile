import { useEffect, useState } from 'react';
import './App.css';

const content = {
  pt: {
    nav: [
      ['about', 'Sobre'],
      ['experience', 'Experiência'],
      ['expertise', 'Áreas de atuação'],
      ['contact', 'Contato'],
    ],
    availability: 'Aberto a novas oportunidades',
    role: 'Desenvolvedor de software',
    headline: <>Desenvolvedor<br /><span>.NET</span></>,
    intro: 'Sou Caio Sasaki, desenvolvedor .NET com mais de 5 anos de experiência em aplicações desktop e soluções backend. Trabalho com C# no ecossistema .NET para criar e manter produtos e integrações.',
    contact: 'Vamos conversar',
    experienceCta: 'Conheça minha trajetória',
    location: 'Itajubá, MG · Brasil',
    citizenship: 'Brasileiro · localizado no Brasil',
    relocation: 'Disponível para mudança',
    immediateStart: 'Início imediato',
    years: 'anos de experiência',
    focus: 'Foco principal',
    aboutLabel: 'Um pouco sobre mim',
    aboutTitle: 'Tecnologia com propósito, atenção aos detalhes e impacto real.',
    aboutBody: 'Formado em Sistemas de Informação pela UNIFEI, comecei minha trajetória profissional em 2020. Desde então, colaborei com equipes no Brasil e no exterior para entregar produtos usados por milhares de pessoas.',
    aboutBody2: 'Além de oportunidades em desenvolvimento .NET, estou aberto a vagas de Qualidade de Software e Análise de Dados. Tenho experiência com testes manuais e exploratórios, além de análise de dados, relatórios e visualização de informações. Gosto de colaborar com equipes diversas e de entender problemas de ponta a ponta.',
    experienceLabel: 'Minha trajetória',
    experienceTitle: 'Experiência profissional',
    experienceSubtitle: 'Projetos, produtos e resultados que marcaram meu caminho.',
    present: 'Atual',
    roles: [
      {
        company: 'SiDi',
        place: 'Campinas, SP',
        title: 'Engenheiro de Aplicativos em Computação',
        period: 'Set 2022 — Dez 2026',
        description: 'Atuei no SiDi, instituto de desenvolvimento de software da Samsung, criando aplicações desktop para notebooks Galaxy Book. Usei C# como linguagem de programação e .NET com UWP, WPF e WinUI 3 para desenvolver aplicações e interfaces Windows.',
        highlights: [
          'Contribuí para aplicações Samsung como MultiControl, Samsung Pass, Galaxy Book Experience e Samsung Gallery.',
          'A funcionalidade Samsung MultiControl utilizava como base o MCF (Multi Connectivity Framework), responsável pela comunicação entre os dispositivos Samsung.',
          'A funcionalidade Samsung MultiControl foi lançada no Samsung Unpacked de 2023.',
          'Participei da migração de aplicações de UWP para WinUI 3, além de melhorias de performance e acessibilidade.',
          'Usei TDD (Test-Driven Development) como abordagem de desenvolvimento, realizei testes manuais para validar funcionalidades e implementei testes unitários.',
          'Colaborei com equipes na Coreia, Bangladesh e Vietnã.',
          'A partir do segundo semestre de 2026, usei Claude Code intensamente para apoiar implementação, depuração, revisão de código e documentação; atualmente, uso Copilot Fusion no fluxo de desenvolvimento.',
        ],
        tags: ['C#', '.NET', 'WinUI 3', 'WPF', 'UWP', 'React'],
      },
      {
        company: 'EyeConnect',
        place: 'Itajubá, MG',
        title: 'Desenvolvedor de Software Jr.',
        period: 'Jun 2022 — Ago 2022',
        description: 'Desenvolvimento, otimização e manutenção de uma plataforma online de laudos médicos para clínicas e hospitais.',
        highlights: ['Contribuí para a estabilidade e escalabilidade da plataforma.'],
        tags: ['Meteor.js', 'Python'],
      },
      {
        company: 'Honeywell',
        place: 'Itajubá, MG',
        title: 'Estagiário — Desenvolvedor de Software',
        period: 'Nov 2021 — Jun 2022',
        description: 'Desenvolvi aplicações Windows com C#/.NET Core e Windows Forms, aplicações Android e desktop com Java e aplicações mobile com JavaScript/React Native. Integrei coletores de dados e impressoras industriais por Bluetooth, comunicação serial e TCP/IP.',
        highlights: [
          'Para clientes como o Grupo Fiat FCA e a Nissan, participei da implementação de um aplicativo Android em React Native para ler a tag RFID de pedágio instalada de fábrica no veículo e consultar informações do carro.',
          'Desenvolvi em React uma plataforma de controle de acesso a áreas restritas: tags RFID Gen2 eram fixadas nos EPIs e lidas por leitores Honeywell IF1 instalados em um portal.',
          'No portal do Centro de Reparos do Brasil, trabalhei no frontend em Vue.js e no backend em .NET. Usei Swagger para definir rotas REST e gerar a documentação das APIs dos fluxos de picking, packing e expedição de pedidos do warehouse.',
          'Participei da integração de uma biblioteca proprietária do Honeywell Voice com Python ao processo de picking existente, antes realizado apenas com coletor de dados; essa integração reduziu o tempo por execução de 12 para 5 minutos.',
          'Otimizei o processo de identificação e gravação das tags RFID: cada etiqueta do rolo recebia um QR Code e o EPC ID (Electronic Product Code); após a impressão, gravávamos as informações na tag usando um leitor Honeywell IF1. Essa melhoria economizou 8 horas por semana.',
        ],
        tags: ['C#', '.NET', 'Windows Forms', 'React', 'Vue.js', 'Swagger', 'RFID', 'Bluetooth', 'Serial', 'TCP/IP', 'Java', 'React Native', 'Python'],
      },
      {
        company: 'IWS — Intelliware Solutions',
        place: 'Itajubá, MG',
        title: 'Estagiário — Analista de QA',
        period: 'Ago 2021 — Out 2021',
        description: 'Atuei em QA de um ERP, executando e documentando testes manuais exploratórios e conversando diretamente com clientes para entender suas solicitações e necessidades, que poderiam se transformar em requisitos.',
        highlights: [
          'O time de Qualidade registrava solicitações de mudança e bugs — reportados pelos clientes ou identificados durante os testes — como tarefas para desenvolvimento; após a implementação, a Qualidade validava as alterações.',
          'Colaborei para a qualidade, usabilidade e redução de bugs da plataforma.',
        ],
        tags: ['QA', 'Testes exploratórios', 'Documentação'],
      },
      {
        company: 'Aurecas Desenvolvimento de Games',
        place: 'São Paulo, SP',
        title: 'Estagiário — Desenvolvedor de Jogos',
        period: 'Ago 2020 — Jul 2021',
        description: 'Desenvolvimento de jogos digitais com Unity e C#, junto à automação de análises e relatórios de dados.',
        highlights: [
          'Participei do lançamento de dois jogos: Color Ball Adventures e Brutal Battle Berries.',
          'Criei análises de LTV com BigQuery e dashboards para apoiar decisões de campanhas de marketing.',
        ],
        tags: ['Unity', 'C#', 'Python', 'SQL', 'BigQuery', 'Power BI'],
      },
    ],
    expertiseLabel: 'O que eu faço',
    expertiseTitle: 'Áreas de atuação',
    expertiseSubtitle: 'Áreas com as quais mais me identifico e nas quais tenho experiência.',
    specialties: [
      { number: '01', title: 'Desenvolvimento desktop', text: 'Aplicações Windows com foco em experiência do usuário, arquitetura sustentável e acessibilidade.', tags: 'C# · .NET · WPF · WinUI 3' },
      { number: '02', title: 'Desenvolvimento web & APIs', text: 'Interfaces, serviços e integrações que conectam produtos e plataformas.', tags: 'React · JavaScript · REST · .NET' },
      { number: '03', title: 'Qualidade de software', text: 'Validação de software com testes manuais e exploratórios, documentação e atenção à usabilidade.', tags: 'QA · Testes manuais · Testes exploratórios' },
      { number: '04', title: 'Dados & automação', text: 'Transformo dados e tarefas repetitivas em insights e fluxos mais eficientes.', tags: 'SQL · Python · BigQuery · Power BI' },
    ],
    stackLabel: 'Tecnologias e ferramentas',
    videoLabel: 'Em destaque · Samsung MultiControl',
    videoDescription: 'A funcionalidade utiliza como base o MCF (Multi Connectivity Framework), que viabiliza a comunicação entre dispositivos Samsung.',
    videoTitle: 'Demonstração do Samsung MultiControl',
    gameVideoLabel: 'Trailer · Brutal Battle Berries',
    gameVideoDescription: 'Vídeo promocional do jogo lançado durante minha experiência na Aurecas.',
    gameVideoTitle: 'Vídeo promocional de Brutal Battle Berries',
    robokCompany: 'Equipe Robok UNIFEI · Futebol de Robôs Autônomos',
    robokVideoLabel: 'Vídeo · Robok UNIFEI',
    robokVideoDescription: 'Projeto de futebol de robôs autônomos da Universidade Federal de Itajubá.',
    robokVideoTitle: 'Vídeo da equipe Robok UNIFEI',
    samsungAppsLabel: 'Aplicações Samsung em que atuei',
    educationLabel: 'Formação & idiomas',
    degree: 'Bacharelado em Sistemas de Informação',
    university: 'Universidade Federal de Itajubá (UNIFEI)',
    portuguese: 'Português',
    native: 'Nativo',
    english: 'Inglês',
    level: 'B2 · Cambridge FCE',
    contactLabel: 'Entre em contato',
    contactTitle: 'Vamos conversar?',
    contactBody: 'Estou aberto a novas oportunidades de trabalho, networking e novos desafios. Vamos conversar.',
    email: 'Enviar um e-mail',
    phoneWhatsappLabel: 'Celular / WhatsApp',
    downloadCv: 'Baixar currículo ATS (DOCX)',
    footer: 'Feito por Caio Sasaki.',
    visitorCounterLabel: 'visitas',
    visitorCounterAlt: 'Ver estatísticas públicas de visitas',
    backToTop: 'Voltar ao topo',
  },
  en: {
    nav: [
      ['about', 'About'],
      ['experience', 'Experience'],
      ['expertise', 'Focus areas'],
      ['contact', 'Contact'],
    ],
    availability: 'Open to new opportunities',
    role: 'Software developer',
    headline: <><span>.NET</span><br />Developer</>,
    intro: "I'm Caio Sasaki, a .NET developer with 5+ years of experience building desktop applications and backend solutions. I use C# within the .NET ecosystem to develop and maintain products and integrations.",
    contact: "Let's talk",
    experienceCta: 'Explore my journey',
    location: 'Itajubá, MG · Brazil',
    citizenship: 'Brazilian · based in Brazil',
    relocation: 'Open to relocation',
    immediateStart: 'Available immediately',
    workAuthorization: 'International roles require visa sponsorship / a work permit.',
    years: 'years of experience',
    focus: 'Core focus',
    aboutLabel: 'A little about me',
    aboutTitle: 'Purposeful technology, attention to detail, and real-world impact.',
    aboutBody: 'I hold a degree in Information Systems from UNIFEI and started my professional journey in 2020. Since then, I have collaborated with teams in Brazil and abroad to deliver products used by thousands of people.',
    aboutBody2: 'Alongside .NET development roles, I am also open to opportunities in Software Quality and Data Analysis. I have experience with manual and exploratory testing, as well as data analysis, reporting, and information visualization. I enjoy collaborating with diverse teams and understanding problems end to end.',
    experienceLabel: 'My journey',
    experienceTitle: 'Professional experience',
    experienceSubtitle: 'Projects, products, and results that have shaped my career.',
    present: 'Present',
    roles: [
      {
        company: 'SiDi',
        place: 'Campinas, SP, Brazil',
        title: 'Computer Applications Engineer',
        period: 'Sep 2022 — Dec 2026',
        description: 'At SiDi, a Samsung software development institute, I built desktop applications for Galaxy Book laptops. I used C# as the programming language, with .NET, UWP, WPF, and WinUI 3 for Windows apps and interfaces.',
        highlights: [
          'Contributed to Samsung applications including MultiControl, Samsung Pass, Galaxy Book Experience, and Samsung Gallery.',
          'Samsung MultiControl was built on MCF (Multi Connectivity Framework), which enables communication between Samsung devices.',
          'Samsung MultiControl launched at Samsung Unpacked 2023.',
          'Helped migrate applications from UWP to WinUI 3 and delivered performance and accessibility improvements.',
          'Used TDD (Test-Driven Development) as a development approach, performed manual testing to validate features, and implemented unit tests.',
          'Collaborated with teams in South Korea, Bangladesh, and Vietnam.',
          'Since the second half of 2026, used Claude Code extensively for implementation, debugging, code review, and documentation; currently use Copilot Fusion in my development workflow.',
        ],
        tags: ['C#', '.NET', 'WinUI 3', 'WPF', 'UWP', 'React'],
      },
      {
        company: 'EyeConnect',
        place: 'Itajubá, MG, Brazil',
        title: 'Junior Software Developer',
        period: 'Jun 2022 — Aug 2022',
        description: 'Developed, optimized, and maintained an online medical reporting platform for clinics and hospitals.',
        highlights: ['Contributed to platform stability and scalability.'],
        tags: ['Meteor.js', 'Python'],
      },
      {
        company: 'Honeywell',
        place: 'Itajubá, MG, Brazil',
        title: 'Software Developer Intern',
        period: 'Nov 2021 — Jun 2022',
        description: 'Built Windows applications with C#/.NET Core and Windows Forms, Android and desktop applications with Java, and mobile apps with JavaScript/React Native. Integrated data collectors and industrial printers over Bluetooth, serial, and TCP/IP.',
        highlights: [
          'For customers including Fiat FCA Group and Nissan, contributed to implementing a React Native Android app to read the factory-installed toll RFID tag and retrieve vehicle information.',
          'Built a React access-control platform for restricted areas: RFID Gen2 tags attached to personal protective equipment were read by Honeywell IF1 readers mounted at an access gate.',
          'Worked on the Brazilian Repair Center portal frontend in Vue.js and backend in .NET. Used Swagger to define REST API routes and generate API documentation for warehouse picking, packing, and order dispatch workflows.',
          'Contributed to integrating a proprietary Honeywell Voice library using Python into the existing picking workflow, previously handled only with a data collector, reducing each run from 12 to 5 minutes.',
          'Optimized RFID tag printing and encoding: each label on the roll included a QR code and the EPC ID (Electronic Product Code), then we wrote the tag data using a Honeywell IF1 reader. This saved 8 hours per week.',
        ],
        tags: ['C#', '.NET', 'Windows Forms', 'React', 'Vue.js', 'Swagger', 'RFID', 'Bluetooth', 'Serial', 'TCP/IP', 'Java', 'React Native', 'Python'],
      },
      {
        company: 'IWS — Intelliware Solutions',
        place: 'Itajubá, MG, Brazil',
        title: 'QA Analyst Intern',
        period: 'Aug 2021 — Oct 2021',
        description: 'Worked in QA for an ERP, performing and documenting manual exploratory tests and speaking directly with customers to understand requests and needs that could become requirements.',
        highlights: [
          'The QA team logged change requests and bugs — reported by customers or found during testing — as development tasks; QA then validated the implemented changes.',
          'Helped improve platform quality, usability, and bug prevention.',
        ],
        tags: ['QA', 'Exploratory testing', 'Documentation'],
      },
      {
        company: 'Aurecas Game Development',
        place: 'São Paulo, SP, Brazil',
        title: 'Game Developer Intern',
        period: 'Aug 2020 — Jul 2021',
        description: 'Developed digital games with Unity and C#, while automating data analysis and reporting.',
        highlights: [
          'Contributed to the release of two games: Color Ball Adventures and Brutal Battle Berries.',
          'Built LTV analysis with BigQuery and dashboards to support marketing campaign decisions.',
        ],
        tags: ['Unity', 'C#', 'Python', 'SQL', 'BigQuery', 'Power BI'],
      },
    ],
    expertiseLabel: 'What I do',
    expertiseTitle: 'Areas of focus',
    expertiseSubtitle: 'The areas I identify with most and where I have experience.',
    specialties: [
      { number: '01', title: 'Desktop development', text: 'Windows applications focused on user experience, maintainable architecture, and accessibility.', tags: 'C# · .NET · WPF · WinUI 3' },
      { number: '02', title: 'Web & API development', text: 'Interfaces, services, and integrations that connect products and platforms.', tags: 'React · JavaScript · REST · .NET' },
      { number: '03', title: 'Software quality', text: 'Software validation through manual and exploratory testing, documentation, and attention to usability.', tags: 'QA · Manual testing · Exploratory testing' },
      { number: '04', title: 'Data & automation', text: 'Turning data and repetitive tasks into insights and more efficient workflows.', tags: 'SQL · Python · BigQuery · Power BI' },
    ],
    stackLabel: 'Technologies & tools',
    videoLabel: 'Featured · Samsung MultiControl',
    videoDescription: 'The feature is built on MCF (Multi Connectivity Framework), which enables communication between Samsung devices.',
    videoTitle: 'Samsung MultiControl demonstration',
    gameVideoLabel: 'Game trailer · Brutal Battle Berries',
    gameVideoDescription: 'Promotional video for the game released during my time at Aurecas.',
    gameVideoTitle: 'Brutal Battle Berries promotional video',
    robokCompany: 'Robok UNIFEI · Autonomous Robot Soccer',
    robokVideoLabel: 'Video · Robok UNIFEI',
    robokVideoDescription: 'Autonomous robot soccer project at the Federal University of Itajubá.',
    robokVideoTitle: 'Robok UNIFEI team video',
    samsungAppsLabel: 'Samsung applications I contributed to',
    educationLabel: 'Education & languages',
    degree: 'B.S. in Information Systems',
    university: 'Federal University of Itajubá (UNIFEI)',
    portuguese: 'Portuguese',
    native: 'Native',
    english: 'English',
    level: 'B2 · Cambridge FCE',
    contactLabel: 'Get in touch',
    contactTitle: "Let's talk.",
    contactBody: "I'm open to job opportunities, networking, and new challenges. Let's connect.",
    email: 'Send an email',
    phoneWhatsappLabel: 'Phone / WhatsApp',
    downloadCv: 'Download ATS-friendly resume (DOCX)',
    footer: 'Made by Caio Sasaki.',
    visitorCounterLabel: 'views',
    visitorCounterAlt: 'View public visitor statistics',
    backToTop: 'Back to top',
  },
};

const companyLinks = {
  SiDi: 'https://www.sidi.org.br/pt-br/',
  EyeConnect: 'https://app.eyeconnect.com.br/',
  Honeywell: 'https://www.honeywell.com/br/pt',
  'IWS — Intelliware Solutions': 'https://www.iws.com.br/',
  'Aurecas Game Development': 'https://www.aurecas.com/',
  'Aurecas Desenvolvimento de Games': 'https://www.aurecas.com/',
  'Equipe Robok UNIFEI · Futebol de Robôs Autônomos': 'https://international.unifei.edu.br/extension/competition-projects/robok/',
  'Robok UNIFEI · Autonomous Robot Soccer': 'https://international.unifei.edu.br/extension/competition-projects/robok/',
};

const skills = ['C#', '.NET', 'JavaScript', 'React', 'Python', 'SQL', 'WPF', 'WinUI 3', 'Git', 'Power BI', 'Claude Code', 'Copilot Fusion'];
const samsungApps = [
  { name: 'Samsung Pass', image: `${process.env.PUBLIC_URL}/samsung-pass.png` },
  { name: 'Samsung Gallery', image: `${process.env.PUBLIC_URL}/samsung-gallery.png` },
  { name: 'Galaxy Book Experience', image: `${process.env.PUBLIC_URL}/galaxy-book-experience.png` },
];
const honeywellReaderUrl = 'https://automation.honeywell.com/br/pt/products/productivity-solutions/mobile-computers/rfid/readers/if1c-rfid-reader';

const highlightedKeywords = [
  'Multi Connectivity Framework',
  'Honeywell Voice',
  'Honeywell IF1',
  'áreas restritas',
  'restricted areas',
  'Android e desktop',
  'Android and desktop',
  'Copilot Fusion',
  'Claude Code',
  'Windows Forms',
  'Honeywell IF1',
  'RFID Gen2',
  'React Native',
  'JavaScript',
  'TCP/IP',
  'Bluetooth',
  'Vue.js',
  'Swagger',
  'REST',
  'Serial',
  'BigQuery',
  'Power BI',
  'WinUI 3',
  '.NET Core',
  'C#',
  '.NET',
  'UWP',
  'WPF',
  'React',
  'Python',
  'Java',
  'SQL',
  'TDD',
  'MCF',
  'Unity',
];

const keywordPattern = new RegExp(
  `(^|[^A-Za-z0-9])(${highlightedKeywords.slice().sort((a, b) => b.length - a.length).map((keyword) => keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?=$|[^A-Za-z0-9])`,
  'gi'
);

function HighlightText({ text }) {
  return text.split(keywordPattern).map((part, index) => {
    if (index % 3 !== 2) return part;
    if (part.toLowerCase() === 'honeywell if1') {
      return <a className="keyword-link" href={honeywellReaderUrl} target="_blank" rel="noreferrer" key={`${part}-${index}`}><strong className="keyword-highlight">{part}</strong></a>;
    }

    return <strong className="keyword-highlight" key={`${part}-${index}`}>{part}</strong>;
  });
}

function ArrowIcon({ diagonal = false }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="arrow-icon">
      {diagonal ? <path d="M5 15 15 5M6 5h9v9" /> : <path d="M3 10h13m-5-5 5 5-5 5" />}
    </svg>
  );
}

function ExperienceVideo({ videoId, startAt, label, description, title }) {
  const startParameter = startAt ? `start=${startAt}&` : '';

  return (
    <div className="experience-video">
      <div className="video-caption">
        <span>{label}</span>
        <p>{description}</p>
      </div>
      <div className="video-frame">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?${startParameter}rel=0`}
          title={title}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    </div>
  );
}

function App() {
  const [language, setLanguage] = useState('pt');
  const t = content[language];
  const visitorCounterPath = encodeURIComponent('https://caio-n-sasaki.github.io/professional-profile/');
  const visitorCounterUrl = `https://api.visitorbadge.io/api/visitors?path=${visitorCounterPath}&label=visitas&labelColor=%23343a35&countColor=%2375a878&style=flat`;
  const visitorStatsUrl = `https://visitorbadge.io/status?path=${visitorCounterPath}`;

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
    document.title = language === 'pt'
      ? 'Caio Sasaki — Desenvolvedor de Software'
      : 'Caio Sasaki — Software Developer';
  }, [language]);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Caio Sasaki, início">
          <span className="wordmark-mark">C<span>.</span></span>
          <span className="wordmark-name">CAIO SASAKI</span>
        </a>
        <nav className="main-nav" aria-label={language === 'pt' ? 'Navegação principal' : 'Main navigation'}>
          {t.nav.map(([id, label]) => <a href={`#${id}`} key={id}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <div className="language-switch" role="group" aria-label={language === 'pt' ? 'Selecionar idioma' : 'Select language'}>
            <button type="button" className={language === 'pt' ? 'active' : ''} aria-pressed={language === 'pt'} onClick={() => setLanguage('pt')}>PT</button>
            <span aria-hidden="true">/</span>
            <button type="button" className={language === 'en' ? 'active' : ''} aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
          </div>
          <a className="header-contact" href="mailto:caio.n.sasaki@gmail.com">{t.contact}<ArrowIcon diagonal /></a>
        </div>
      </header>

      <main id="top">
        <section className="hero section-wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="availability"><span className="availability-dot" />{t.availability}</div>
            <p className="eyebrow">{t.role} <span>·</span> .NET</p>
            <h1 id="hero-title">{t.headline}</h1>
            <p className="hero-intro"><HighlightText text={t.intro} /></p>
            <div className="hero-actions">
              <a className="button button-dark" href="mailto:caio.n.sasaki@gmail.com">{t.contact}<ArrowIcon /></a>
              <a
                className="button button-outline"
                href={language === 'pt' ? 'cv-caio-sasaki-ats-pt.docx' : 'cv-caio-sasaki-ats-en.docx'}
                download
              >
                {t.downloadCv}<ArrowIcon diagonal />
              </a>
              <a className="text-link" href="#experience">{t.experienceCta}<span>↓</span></a>
            </div>
            <div className="hero-location"><span className="location-pin" aria-hidden="true">⌖</span>{t.location}</div>
            <ul className="availability-details" aria-label={language === 'pt' ? 'Disponibilidade e localização' : 'Location and availability'}>
              <li>{t.citizenship}</li>
              <li>{t.relocation}</li>
              <li>{t.immediateStart}</li>
              {language === 'en' && <li>{t.workAuthorization}</li>}
            </ul>
          </div>

          <div className="hero-art" aria-label={language === 'pt' ? 'Cartão de apresentação de Caio Sasaki' : 'Caio Sasaki profile card'}>
            <div className="art-grid" />
            <div className="art-topline"><span>PROFILE / 2026</span></div>
            <div className="portrait-card">
              <img
                className="portrait-image"
                src={`${process.env.PUBLIC_URL}/caio-sasaki-profile.jpg`}
                alt="Caio Sasaki"
              />
            </div>
            <div className="floating-card experience-card"><strong>5<span>+</span></strong><span>{t.years}</span></div>
            <div className="floating-card focus-card"><span className="focus-icon">{'{ }'}</span><span>{t.focus}<strong>C# & .NET</strong></span></div>
            <span className="art-side-note">SOFTWARE · PEOPLE · IMPACT</span>
            <div className="art-bottomline"><span>ITAJUBÁ, BR</span><span>22°25' S&nbsp; 45°27' W</span></div>
          </div>
        </section>

        <section className="about-section section-wrap" id="about">
          <div className="section-index"><span>01</span><span>{t.aboutLabel}</span></div>
          <div className="about-content">
            <h2>{t.aboutTitle}</h2>
            <div className="about-paragraphs"><p><HighlightText text={t.aboutBody} /></p><p><HighlightText text={t.aboutBody2} /></p></div>
          </div>
          <span className="about-asterisk" aria-hidden="true">✳</span>
        </section>

        <section className="experience-section" id="experience">
          <div className="section-wrap">
            <div className="section-heading">
              <div><div className="section-index"><span>02</span><span>{t.experienceLabel}</span></div><h2>{t.experienceTitle}</h2></div>
              <p>{t.experienceSubtitle}</p>
            </div>
            <div className="timeline">
              {t.roles.map((role, index) => (
                <article className="experience-item" key={role.company}>
                  <div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span></div>
                  <div className="experience-meta"><span>{role.period}</span><span>{role.place}</span></div>
                  <div className="experience-details">
                    <h3>{role.title}</h3>
                    <a className="company-name" href={companyLinks[role.company]} target="_blank" rel="noreferrer">
                      {role.company}<ArrowIcon diagonal />
                    </a>
                    <p className="experience-description"><HighlightText text={role.description} /></p>
                    {index === 0 && (
                      <div className="samsung-apps" aria-label={t.samsungAppsLabel}>
                        <span className="samsung-apps-label">{t.samsungAppsLabel}</span>
                        <div className="samsung-apps-grid">
                          {samsungApps.map((app) => (
                            <div className="samsung-app" key={app.name}>
                              <img src={app.image} alt="" />
                              <span>{app.name}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    <ul>{role.highlights.map((highlight) => <li key={highlight}><HighlightText text={highlight} /></li>)}</ul>
                    <div className="tag-list">{role.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                    {index === 0 && (
                      <ExperienceVideo videoId="F4p6RWMUgKs" startAt={26} label={t.videoLabel} description={t.videoDescription} title={t.videoTitle} />
                    )}
                    {index === 4 && (
                      <ExperienceVideo videoId="7TtwRnAN9CQ" label={t.gameVideoLabel} description={t.gameVideoDescription} title={t.gameVideoTitle} />
                    )}
                  </div>
                </article>
              ))}
              <article className="experience-item early-career">
                <div className="timeline-marker"><span>06</span></div>
                <div className="experience-meta"><span>Feb 2016 — Dec 2018</span><span>Itajubá, MG</span></div>
                <div className="experience-details">
                  <h3>{language === 'pt' ? 'Desenvolvedor de Software' : 'Software Developer'}</h3>
                  <a className="company-name" href={companyLinks[t.robokCompany]} target="_blank" rel="noreferrer">
                    {t.robokCompany}<ArrowIcon diagonal />
                  </a>
                  <p className="experience-description">{language === 'pt' ? 'Manutenção e organização de código em sistemas de robótica autônoma. 6º lugar na RoboCup LARC 2016.' : 'Maintained and organized code for autonomous robotics systems. Placed 6th at RoboCup LARC 2016.'}</p>
                  <div className="tag-list"><span className="tag">C++</span><span className="tag">Qt Creator</span><span className="tag">OpenCV</span></div>
                  <ExperienceVideo videoId="KKPaxSwrz8M" label={t.robokVideoLabel} description={t.robokVideoDescription} title={t.robokVideoTitle} />
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="expertise-section section-wrap" id="expertise">
          <div className="section-heading">
            <div><div className="section-index"><span>03</span><span>{t.expertiseLabel}</span></div><h2>{t.expertiseTitle}</h2></div>
            <p>{t.expertiseSubtitle}</p>
          </div>
          <div className="specialty-grid">
            {t.specialties.map((specialty) => (
              <article className="specialty-card" key={specialty.number}>
                <span className="specialty-number">{specialty.number}</span>
                <h3>{specialty.title}</h3>
                <p><HighlightText text={specialty.text} /></p>
                <span className="specialty-tags">{specialty.tags}</span>
              </article>
            ))}
          </div>
          <div className="stack-row"><span>{t.stackLabel}</span><div className="stack-list">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>
        </section>

        <section className="education-section">
          <div className="section-wrap education-inner">
            <div className="section-index"><span>04</span><span>{t.educationLabel}</span></div>
            <div className="education-block">
              <span className="education-icon" aria-hidden="true">✳</span>
              <div><h2>{t.degree}</h2><p>{t.university}</p></div>
              <span className="education-year">2016 — 2022</span>
            </div>
            <div className="languages-block">
              <div><span className="language-label">{t.portuguese}</span><strong>{t.native}</strong></div>
              <div><span className="language-label">{t.english}</span><strong>{t.level}</strong></div>
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-decoration" aria-hidden="true">✳</div>
          <div className="section-index"><span>05</span><span>{t.contactLabel}</span></div>
          <h2>{t.contactTitle}</h2>
          <p>{t.contactBody}</p>
          <a className="button button-light" href="mailto:caio.n.sasaki@gmail.com">{t.email}<ArrowIcon diagonal /></a>
          <div className="contact-links">
            <a href="mailto:caio.n.sasaki@gmail.com">caio.n.sasaki@gmail.com<ArrowIcon diagonal /></a>
            <a href="https://wa.me/5535988125922" target="_blank" rel="noreferrer">{t.phoneWhatsappLabel}: +55 (35) 98812-5922<ArrowIcon diagonal /></a>
            <a href="https://www.linkedin.com/in/caio-noriyuki-sasaki-8358b2216/" target="_blank" rel="noreferrer">LinkedIn<ArrowIcon diagonal /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="wordmark footer-wordmark" href="#top"><span className="wordmark-mark">C<span>.</span></span><span className="wordmark-name">CAIO SASAKI</span></a>
        <span className="footer-credit">
          {t.footer}
          <a className="visitor-counter" href={visitorStatsUrl} target="_blank" rel="noreferrer" aria-label={t.visitorCounterAlt}>
            <span className="visitor-counter-badge" aria-hidden="true">
              <span className="visitor-counter-label" style={{ fontSize: '10px' }}>{t.visitorCounterLabel}</span>
              <span className="visitor-counter-value">
                <span>—</span>
                <img src={visitorCounterUrl} alt="" referrerPolicy="no-referrer" />
              </span>
            </span>
          </a>
        </span>
        <a className="back-to-top" href="#top">{t.backToTop}<span>↑</span></a>
      </footer>
    </div>
  );
}

export default App;
