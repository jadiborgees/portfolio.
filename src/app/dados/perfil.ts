/* ========================================
   TODO O CONTEÚDO DO PORTFÓLIO FICA AQUI
======================================== */

export interface Projeto {
  id: string;
  nome: string;
  tipo: string;
  ano: string;
  resumo: string;
  destaques: string[];
  tecnologias: string[];
  imagem?: string;
  /** mostra o print dentro de um notebook */
  notebook?: boolean;
  /** segunda tela que alterna com a primeira (ex.: tema claro x escuro) */
  imagemAlternativa?: string;
  /** várias telas do site passando no notebook */
  telas?: string[];
  /** prints do app, mostrados dentro de celulares */
  celulares?: string[];
  cor: string;
  github?: string;
  site?: string;
}

export const PERFIL = {
  nome: 'Jadi',
  sobrenome: 'Borges',
  cargo: 'Desenvolvedora Fullstack',
  frase:
    'Construo produtos de ponta a ponta: APIs seguras em Java, interfaces web em Angular e apps mobile em React Native.',
  sobre: [
    'Sou desenvolvedora fullstack e gosto de levar uma ideia do banco de dados até a tela do celular.',
    'No back-end, trabalho com Java 21 e Spring Boot, com autenticação JWT, Spring Security e documentação com Swagger. Na web, uso Angular com TypeScript. No mobile, React Native com Expo.',
    'Me importo com os detalhes: acessibilidade, responsividade e interfaces que dão vontade de usar.'
  ],
  github: 'https://github.com/jadiborgees',
  linkedin: 'https://www.linkedin.com/in/jadiborgees',
  email: '', // coloque seu e-mail aqui para aparecer no contato
  /* sua foto em preto e branco, sem fundo (PNG). Enquanto não houver, aparece uma silhueta */
  foto: '/jadi.png'
};

export const TRAJETORIA = [
  {
    aba: 'Fullstack',
    titulo: ['Fullstack', 'Developer'],
    texto: 'Construo produtos completos: da API ao app no celular, com código limpo, seguro e pensado para quem usa.',
    itens: [
      { rotulo: 'Back-end', valor: 'Java 21 · Spring Boot · JWT' },
      { rotulo: 'Web', valor: 'Angular · TypeScript' },
      { rotulo: 'Mobile', valor: 'React Native · Expo' }
    ],
    fundo: ['FULLSTACK', '2026']
  },
  {
    aba: 'Back-end',
    titulo: ['Back-end', 'Engineer'],
    texto: 'APIs REST com Spring Boot, segurança com Spring Security e JWT, persistência com JPA e MySQL, documentadas com Swagger.',
    itens: [
      { rotulo: 'Linguagem', valor: 'Java 21' },
      { rotulo: 'Framework', valor: 'Spring Boot · HATEOAS' },
      { rotulo: 'Dados', valor: 'MySQL · Docker' }
    ],
    fundo: ['SPRING BOOT', 'JAVA']
  },
  {
    aba: 'Web',
    titulo: ['Front-end', 'Angular'],
    texto: 'Interfaces web responsivas e acessíveis, com componentes reutilizáveis, animações e atenção a cada detalhe.',
    itens: [
      { rotulo: 'Framework', valor: 'Angular · Signals' },
      { rotulo: 'Linguagem', valor: 'TypeScript' },
      { rotulo: 'Design', valor: 'Figma · CSS' }
    ],
    fundo: ['ANGULAR', 'WEB']
  },
  {
    aba: 'Mobile',
    titulo: ['Mobile', 'Developer'],
    texto: 'Apps em React Native com Expo: navegação, telas autenticadas, feed social e experiências pensadas para o toque.',
    itens: [
      { rotulo: 'Framework', valor: 'React Native' },
      { rotulo: 'Plataforma', valor: 'Expo' },
      { rotulo: 'Linguagem', valor: 'TypeScript' }
    ],
    fundo: ['REACT NATIVE', 'APP']
  }
];

export const SERVICOS = [
  { nome: 'APIs e back-end', texto: 'APIs REST seguras com Java e Spring Boot: autenticação JWT, banco de dados, documentação e deploy com Docker.' },
  { nome: 'Sites e sistemas web', texto: 'Sites institucionais, lojas e painéis em Angular, responsivos, acessíveis e rápidos.' },
  { nome: 'Apps mobile', texto: 'Aplicativos em React Native com Expo, para Android e iOS a partir do mesmo código.' },
  { nome: 'Landing pages', texto: 'Páginas de apresentação com animações, foco em conversão e cara de marca.' },
  { nome: 'Interfaces e protótipos', texto: 'Telas no Figma e protótipos navegáveis antes de escrever a primeira linha de código.' }
];

export const AREAS = [
  {
    numero: '01',
    titulo: 'Back-end',
    texto: 'APIs REST com Java 21 e Spring Boot, segurança com Spring Security e JWT, banco MySQL com JPA e documentação em Swagger.'
  },
  {
    numero: '02',
    titulo: 'Web',
    texto: 'Interfaces em Angular e TypeScript: componentes reutilizáveis, responsivas, acessíveis e com atenção ao design.'
  },
  {
    numero: '03',
    titulo: 'Mobile',
    texto: 'Apps com React Native e Expo: navegação, telas autenticadas e experiência pensada para o toque.'
  }
];

export const TECNOLOGIAS = [
  ['Java 21', 'Spring Boot', 'Spring Security', 'JWT', 'Spring Data JPA', 'HATEOAS', 'Swagger', 'MySQL'],
  ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'React Native', 'Expo', 'Docker', 'Git', 'Figma']
];

export const PROJETOS: Projeto[] = [
  {
    id: 'petvitaliz-web',
    nome: 'PetVitaliz',
    tipo: 'Site · Angular',
    ano: '2026',
    resumo:
      'Plataforma de planos de saúde para pets: apresentação dos planos, área do tutor e páginas de serviços, adoção e emergência.',
    destaques: ['Banners animados e responsivos', 'Tema claro e escuro', 'Assistente virtual Vitalino'],
    tecnologias: ['Angular', 'TypeScript', 'CSS'],
    imagem: '/projetos/petvitaliz-web-claro-site.jpg',
    imagemAlternativa: '/projetos/petvitaliz-web-site.jpg',
    notebook: true,
    cor: '#21479b',
    github: 'https://github.com/PetVitaliz/petvitaliz-web'
  },
  {
    id: 'petvitaliz-app',
    nome: 'PetVitaliz App',
    tipo: 'Mobile · React Native',
    ano: '2026',
    resumo:
      'App para tutores gerenciarem pets, planos e serviços, com um feed social de pets no estilo Instagram.',
    destaques: ['Feed com curtidas, comentários e perfis', 'Moderação de texto', 'Área pública e privada'],
    tecnologias: ['React Native', 'Expo', 'TypeScript'],
    imagem: '/projetos/app-1-inicio.jpg',
    celulares: [
      '/projetos/app-1-inicio.jpg',
      '/projetos/app-2-planos.jpg',
      '/projetos/app-3-feed.jpg',
      '/projetos/app-4-beneficios.jpg',
      '/projetos/app-5-perfil.jpg',
    ],
    cor: '#21479b',
    github: 'https://github.com/jadiborgees/petvitaliz-mobile'
  },
  {
    id: 'cintra-beauty',
    nome: 'Elegance Cintra Beauty',
    tipo: 'E-commerce · Angular',
    ano: '2026',
    resumo:
      'Loja de perfumes importados com catálogo filtrável, carrinho com frete por CEP e pedido finalizado pelo WhatsApp.',
    destaques: ['Banners editoriais', 'Assistente que indica perfumes', 'Acessibilidade, Libras e EN/ES'],
    tecnologias: ['Angular', 'TypeScript', 'CSS'],
    imagem: '/projetos/cintra-beauty-site.jpg',
    notebook: true,
    telas: [
      '/projetos/cintra-beauty-site.jpg',
      '/projetos/cintra-2-asad-site.jpg',
      '/projetos/cintra-3-khamrah-site.jpg',
      '/projetos/cintra-4-fakhar-site.jpg'
    ],
    cor: '#b8913f',
    github: 'https://github.com/jadiborgees/cintra-beauty'
  },
  {
    id: 'biblioteca',
    nome: 'Biblioteca',
    tipo: 'Fullstack · Spring + Angular',
    ano: '2025',
    resumo:
      'Biblioteca Comunitária: painel administrativo para cuidar do acervo e dos empréstimos, com API REST em Spring Boot e front-end em Angular.',
    destaques: ['API REST documentada', 'Autenticação com JWT', 'Front-end consumindo a API'],
    tecnologias: ['Java', 'Spring Boot', 'MySQL', 'Angular'],
    imagem: '/projetos/biblioteca-site.jpg',
    notebook: true,
    cor: '#1d4f57',
    github: 'https://github.com/jadiborgees/biblioteca-front'
  }
];
