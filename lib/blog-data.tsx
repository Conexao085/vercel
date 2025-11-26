export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  videoUrl?: string
  author: {
    name: string
    avatar: string
    role: string
  }
  publishedAt: string
  readTime: string
  category: string
  tags: string[]
  featured: boolean
  views: number
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "nova-atualizacao-economia",
    title: "Nova Atualização do Sistema Econômico",
    excerpt:
      "Descubra as mudanças revolucionárias que chegaram ao sistema econômico da cidade, incluindo novos empregos, investimentos e oportunidades de negócio.",
    content: `
      <h2>Revolução Econômica na Cidade</h2>
      <p>A mais recente atualização trouxe mudanças significativas para o sistema econômico da nossa cidade de roleplay. Com foco na realidade e imersão, implementamos novos mecanismos que tornam a experiência ainda mais autêntica.</p>
      
      <h3>Novos Empregos Disponíveis</h3>
      <ul>
        <li>Desenvolvedor de Software - Salário inicial: $8,000</li>
        <li>Arquiteto - Salário inicial: $7,500</li>
        <li>Chef de Cozinha - Salário inicial: $6,000</li>
        <li>Personal Trainer - Salário inicial: $5,500</li>
      </ul>
      
      <h3>Sistema de Investimentos</h3>
      <p>Agora você pode investir em ações de empresas da cidade, imóveis e até mesmo criar seu próprio negócio. O sistema de economia dinâmica responde às ações dos jogadores, criando flutuações realistas no mercado.</p>
      
      <h3>Benefícios Premium</h3>
      <p>Membros VIP agora têm acesso a empregos exclusivos e bônus de salário de 25%. Além disso, podem participar de leilões especiais de propriedades premium.</p>
    `,
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    author: {
      name: "Carlos Silva",
      avatar: "/professional-man-avatar.jpg",
      role: "Desenvolvedor Principal",
    },
    publishedAt: "2024-01-15",
    readTime: "5 min",
    category: "Atualizações",
    tags: ["economia", "empregos", "investimentos"],
    featured: true,
    views: 1250,
  },
  {
    id: "2",
    slug: "evento-festival-verao",
    title: "Festival de Verão 2024 - Evento Especial",
    excerpt:
      "Prepare-se para o maior evento do ano! O Festival de Verão trará shows, competições, prêmios exclusivos e muito mais diversão para toda a comunidade.",
    content: `
      <h2>Festival de Verão 2024</h2>
      <p>O evento mais aguardado do ano está chegando! De 20 a 27 de janeiro, nossa cidade se transformará em um verdadeiro festival de verão com atividades para todos os gostos.</p>
      
      <h3>Programação do Evento</h3>
      <ul>
        <li><strong>20/01:</strong> Abertura oficial com show de fogos</li>
        <li><strong>21/01:</strong> Competição de carros tunados</li>
        <li><strong>22/01:</strong> Torneio de poker no cassino</li>
        <li><strong>23/01:</strong> Festival gastronômico</li>
        <li><strong>24/01:</strong> Competição de surf na praia</li>
        <li><strong>25/01:</strong> Show de talentos da comunidade</li>
        <li><strong>26/01:</strong> Corrida de rua pela cidade</li>
        <li><strong>27/01:</strong> Encerramento com premiação</li>
      </ul>
      
      <h3>Prêmios Exclusivos</h3>
      <p>Os participantes poderão ganhar veículos exclusivos, roupas limitadas, dinheiro no jogo e até mesmo propriedades especiais. O grande prêmio é uma mansão na praia avaliada em $2,000,000!</p>
    `,
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    author: {
      name: "Ana Costa",
      avatar: "/professional-woman-avatar.jpg",
      role: "Gerente de Eventos",
    },
    publishedAt: "2024-01-10",
    readTime: "4 min",
    category: "Eventos",
    tags: ["festival", "competição", "prêmios"],
    featured: true,
    views: 2100,
  },
  {
    id: "3",
    slug: "guia-novos-jogadores",
    title: "Guia Completo para Novos Jogadores",
    excerpt:
      "Tudo que você precisa saber para começar sua jornada na nossa cidade de roleplay. Dicas, truques e informações essenciais para iniciantes.",
    content: `
      <h2>Bem-vindo à Nossa Cidade!</h2>
      <p>Se você é novo por aqui, este guia vai te ajudar a dar os primeiros passos e se integrar rapidamente à nossa comunidade de roleplay.</p>
      
      <h3>Primeiros Passos</h3>
      <ol>
        <li>Crie seu personagem com uma história interessante</li>
        <li>Leia as regras da cidade (link no menu)</li>
        <li>Entre no Discord para se conectar com outros jogadores</li>
        <li>Escolha seu primeiro emprego</li>
        <li>Explore a cidade e conheça os locais importantes</li>
      </ol>
      
      <h3>Dicas Importantes</h3>
      <ul>
        <li>Sempre mantenha o roleplay, mesmo em situações difíceis</li>
        <li>Respeite outros jogadores e suas histórias</li>
        <li>Use o chat de forma responsável</li>
        <li>Participe de eventos da comunidade</li>
        <li>Não tenha medo de pedir ajuda aos veteranos</li>
      </ul>
      
      <h3>Recursos Úteis</h3>
      <p>Visite nossa área de suporte para encontrar respostas para perguntas frequentes, tutoriais em vídeo e contato direto com a equipe de moderação.</p>
    `,
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    author: {
      name: "Pedro Santos",
      avatar: "/young-man-avatar.jpg",
      role: "Moderador Sênior",
    },
    publishedAt: "2024-01-05",
    readTime: "7 min",
    category: "Guias",
    tags: ["iniciantes", "tutorial", "dicas"],
    featured: false,
    views: 890,
  },
  {
    id: "4",
    slug: "atualizacao-sistema-policial",
    title: "Reformulação do Sistema Policial",
    excerpt:
      "Conheça as mudanças no departamento de polícia, novas leis, procedimentos e como isso afeta o roleplay criminal e civil.",
    content: `
      <h2>Nova Era da Segurança Pública</h2>
      <p>O sistema policial passou por uma reformulação completa, trazendo mais realismo e oportunidades de roleplay tanto para policiais quanto para civis e criminosos.</p>
      
      <h3>Mudanças Principais</h3>
      <ul>
        <li>Novo sistema de investigação criminal</li>
        <li>Procedimentos policiais mais realistas</li>
        <li>Sistema de fiança e tribunal</li>
        <li>Novas especializações: SWAT, Investigação, Trânsito</li>
      </ul>
      
      <h3>Impacto no Roleplay</h3>
      <p>Essas mudanças criam oportunidades mais ricas de interpretação, com consequências mais realistas para ações criminosas e maior profundidade nas interações entre policiais e civis.</p>
    `,
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    author: {
      name: "Comandante Silva",
      avatar: "/professional-man-avatar.jpg",
      role: "Chefe de Polícia",
    },
    publishedAt: "2024-01-12",
    readTime: "6 min",
    category: "Atualizações",
    tags: ["polícia", "sistema", "roleplay"],
    featured: false,
    views: 1450,
  },
  {
    id: "5",
    slug: "expansao-mapa-cidade",
    title: "Expansão do Mapa - Novos Bairros",
    excerpt:
      "A cidade está crescendo! Descubra os novos bairros, estabelecimentos e oportunidades que chegaram com a última expansão do mapa.",
    content: `
      <h2>A Cidade Está Crescendo!</h2>
      <p>Com o crescimento da nossa comunidade, decidimos expandir o mapa da cidade, adicionando novos bairros e estabelecimentos que oferecem ainda mais possibilidades de roleplay.</p>
      
      <h3>Novos Bairros</h3>
      <ul>
        <li><strong>Distrito Financeiro:</strong> Arranha-céus, bancos e escritórios</li>
        <li><strong>Bairro Residencial Premium:</strong> Mansões e condomínios de luxo</li>
        <li><strong>Zona Industrial:</strong> Fábricas e armazéns</li>
        <li><strong>Distrito Cultural:</strong> Museus, teatros e galerias</li>
      </ul>
      
      <h3>Novos Estabelecimentos</h3>
      <p>Cada bairro traz estabelecimentos únicos: desde restaurantes gourmet no distrito financeiro até oficinas especializadas na zona industrial.</p>
    `,
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    author: {
      name: "Maria Oliveira",
      avatar: "/professional-woman-avatar.jpg",
      role: "Designer de Mapas",
    },
    publishedAt: "2024-01-08",
    readTime: "5 min",
    category: "Expansões",
    tags: ["mapa", "bairros", "estabelecimentos"],
    featured: false,
    views: 1680,
  },
  {
    id: "6",
    slug: "sistema-relacionamentos",
    title: "Novo Sistema de Relacionamentos",
    excerpt:
      "Explore as novas mecânicas sociais que permitem formar relacionamentos mais profundos, casamentos, famílias e conexões sociais na cidade.",
    content: `
      <h2>Conexões Mais Profundas</h2>
      <p>O novo sistema de relacionamentos permite que os jogadores formem vínculos mais significativos, desde amizades até casamentos e famílias.</p>
      
      <h3>Funcionalidades</h3>
      <ul>
        <li>Sistema de amizade com níveis de confiança</li>
        <li>Casamentos oficiais com cerimônias</li>
        <li>Formação de famílias e clãs</li>
        <li>Benefícios sociais e econômicos</li>
      </ul>
      
      <h3>Impacto Social</h3>
      <p>Relacionamentos fortes oferecem vantagens no jogo, como descontos em estabelecimentos parceiros e acesso a eventos exclusivos para casais e famílias.</p>
    `,
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    author: {
      name: "Dr. Roberto Lima",
      avatar: "/young-man-avatar.jpg",
      role: "Psicólogo Social",
    },
    publishedAt: "2024-01-03",
    readTime: "4 min",
    category: "Social",
    tags: ["relacionamentos", "social", "família"],
    featured: false,
    views: 920,
  },
]

export function getBlogPosts() {
  return blogPosts
}

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug)
}

export function getFeaturedPosts() {
  return blogPosts.filter((post) => post.featured)
}

export function getPostsByCategory(category: string) {
  return blogPosts.filter((post) => post.category === category)
}

export function getCategories() {
  const categories = [...new Set(blogPosts.map((post) => post.category))]
  return categories
}
