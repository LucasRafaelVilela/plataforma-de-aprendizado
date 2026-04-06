export type Lesson = {
  id: string
  moduleId: string
  title: string
  description: string
  contentUrl: string
  contentType: "video" | "article"
  duration: string
}

export type Module = {
  id: string
  title: string
  description: string
  icon: string
  color: string
  lessons: Lesson[]
}

export const modules: Module[] = [
  {
    id: "fundamentals",
    title: "Fundamentos",
    description: "Lógica de programação, estruturas de dados e algoritmos essenciais para qualquer desenvolvedor.",
    icon: "cpu",
    color: "blue",
    lessons: [
      {
        id: "fundamentals-1",
        moduleId: "fundamentals",
        title: "Estruturas de Dados: Arrays e Listas",
        description:
          "Entenda como arrays e listas ligadas funcionam na memória e quando usar cada uma. Cobrimos operações de inserção, remoção e busca com análise de complexidade.",
        contentUrl: "https://www.youtube.com/watch?v=RBSGKlAvoiM",
        contentType: "video",
        duration: "1h 50min",
      },
      {
        id: "fundamentals-2",
        moduleId: "fundamentals",
        title: "Algoritmos de Ordenação",
        description:
          "Bubble Sort, Merge Sort, Quick Sort e Heap Sort na prática. Aprenda a analisar complexidade de tempo e espaço e saiba escolher o algoritmo certo para cada situação.",
        contentUrl: "https://www.youtube.com/watch?v=kPRA0W1kECg",
        contentType: "video",
        duration: "18min",
      },
      {
        id: "fundamentals-3",
        moduleId: "fundamentals",
        title: "Big O Notation",
        description:
          "Domine a notação Big O para medir a eficiência do seu código. Aprenda a identificar gargalos de performance e escrever soluções mais eficientes.",
        contentUrl: "https://www.youtube.com/watch?v=v4cd1O4zkGw",
        contentType: "video",
        duration: "8min",
      },
      {
        id: "fundamentals-4",
        moduleId: "fundamentals",
        title: "Programação Orientada a Objetos",
        description:
          "Os quatro pilares da POO: encapsulamento, herança, polimorfismo e abstração. Exemplos práticos em linguagens modernas com boas práticas de design.",
        contentUrl: "https://www.youtube.com/watch?v=pTB0EiLXUC8",
        contentType: "video",
        duration: "40min",
      },
      {
        id: "fundamentals-5",
        moduleId: "fundamentals",
        title: "Recursão e Dynamic Programming",
        description:
          "Resolva problemas complexos com recursão e memoization. Abordamos os padrões clássicos de DP como Fibonacci, mochila e subsequência comum.",
        contentUrl: "https://www.youtube.com/watch?v=oBt53YbR9Kk",
        contentType: "video",
        duration: "5h 20min",
      },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description: "APIs RESTful, autenticação, servidores e boas práticas de desenvolvimento backend.",
    icon: "server",
    color: "green",
    lessons: [
      {
        id: "backend-1",
        moduleId: "backend",
        title: "REST APIs: Design e Boas Práticas",
        description:
          "Aprenda a projetar APIs RESTful seguindo as convenções da indústria. Cobrimos verbos HTTP, status codes, versionamento, paginação e documentação com OpenAPI.",
        contentUrl: "https://www.youtube.com/watch?v=lsMQRaeKNDk",
        contentType: "video",
        duration: "40min",
      },
      {
        id: "backend-2",
        moduleId: "backend",
        title: "Autenticação com JWT e OAuth 2.0",
        description:
          "Implemente autenticação segura com JSON Web Tokens e entenda o fluxo do OAuth 2.0. Diferenças entre autenticação e autorização, refresh tokens e boas práticas de segurança.",
        contentUrl: "https://www.youtube.com/watch?v=7Q17ubqLfaM",
        contentType: "video",
        duration: "28min",
      },
      {
        id: "backend-3",
        moduleId: "backend",
        title: "Node.js: Arquitetura Assíncrona",
        description:
          "Entenda o event loop do Node.js, Promises, async/await e como lidar com operações assíncronas. Aprenda a evitar callback hell e construir APIs de alta performance.",
        contentUrl: "https://www.youtube.com/watch?v=8aGhZQkoFbQ",
        contentType: "video",
        duration: "26min",
      },
      {
        id: "backend-4",
        moduleId: "backend",
        title: "Mensageria: Kafka e RabbitMQ",
        description:
          "Introdução a sistemas de mensageria para arquiteturas distribuídas. Quando usar filas vs streams, padrões pub/sub e como integrar no seu backend.",
        contentUrl: "https://www.youtube.com/watch?v=oFLKtaX9l-s",
        contentType: "video",
        duration: "37min",
      },
    ],
  },
  {
    id: "databases",
    title: "Bancos de Dados",
    description: "SQL, NoSQL, modelagem, queries otimizadas e estratégias de escalabilidade.",
    icon: "database",
    color: "orange",
    lessons: [
      {
        id: "databases-1",
        moduleId: "databases",
        title: "SQL Avançado: Joins e Subqueries",
        description:
          "Domine consultas SQL complexas com INNER, LEFT, RIGHT e FULL JOINs. Aprenda subqueries correlacionadas, CTEs e window functions para análise de dados.",
        contentUrl: "https://www.youtube.com/watch?v=HXV3zeQKqGY",
        contentType: "video",
        duration: "3h",
      },
      {
        id: "databases-2",
        moduleId: "databases",
        title: "Indexação e Performance",
        description:
          "Como índices funcionam internamente, quando criá-los e como evitar over-indexing. Aprenda a usar EXPLAIN para analisar e otimizar queries lentas.",
        contentUrl: "https://use-the-index-luke.com/",
        contentType: "article",
        duration: "Leitura",
      },
      {
        id: "databases-3",
        moduleId: "databases",
        title: "NoSQL: MongoDB na Prática",
        description:
          "Modelagem de documentos, agregações e operações CRUD no MongoDB. Comparação com banco relacional e quando escolher cada abordagem para o seu projeto.",
        contentUrl: "https://www.youtube.com/watch?v=EE8ZTQxa0AM",
        contentType: "video",
        duration: "1h 10min",
      },
      {
        id: "databases-4",
        moduleId: "databases",
        title: "Transações e ACID",
        description:
          "Entenda as propriedades ACID, níveis de isolamento de transações e como evitar problemas de concorrência como dirty reads e phantom reads.",
        contentUrl: "https://www.youtube.com/watch?v=pomxJOFVcQs",
        contentType: "video",
        duration: "16min",
      },
    ],
  },
  {
    id: "architecture",
    title: "Arquitetura de Software",
    description: "Design patterns, SOLID, microsserviços e princípios de sistemas escaláveis.",
    icon: "layout",
    color: "purple",
    lessons: [
      {
        id: "architecture-1",
        moduleId: "architecture",
        title: "Princípios SOLID",
        description:
          "Os cinco princípios SOLID explicados com exemplos práticos. Aprenda a escrever código mais limpo, flexível e fácil de manter seguindo as boas práticas da engenharia.",
        contentUrl: "https://www.youtube.com/watch?v=pTB0EiLXUC8",
        contentType: "video",
        duration: "40min",
      },
      {
        id: "architecture-2",
        moduleId: "architecture",
        title: "Design Patterns: Gang of Four",
        description:
          "Os padrões de design mais usados: Factory, Singleton, Observer, Strategy e muito mais. Quando aplicar cada padrão e como eles resolvem problemas recorrentes.",
        contentUrl: "https://refactoring.guru/design-patterns",
        contentType: "article",
        duration: "Leitura",
      },
      {
        id: "architecture-3",
        moduleId: "architecture",
        title: "Microsserviços vs Monolito",
        description:
          "Entenda as trade-offs entre arquitetura monolítica e microsserviços. Quando migrar, como decompor serviços e os desafios de consistência e observabilidade.",
        contentUrl: "https://www.youtube.com/watch?v=lTAcCNbJ7KE",
        contentType: "video",
        duration: "19min",
      },
      {
        id: "architecture-4",
        moduleId: "architecture",
        title: "Clean Architecture",
        description:
          "O modelo de Clean Architecture de Robert Martin. Camadas de domínio, aplicação, infraestrutura e como organizar o código para máxima testabilidade e manutenção.",
        contentUrl: "https://www.youtube.com/watch?v=C7MRkqP5NRI",
        contentType: "video",
        duration: "1h",
      },
      {
        id: "architecture-5",
        moduleId: "architecture",
        title: "Domain-Driven Design (DDD)",
        description:
          "Introdução ao DDD: bounded contexts, aggregates, entities e value objects. Como alinhar o código ao negócio e criar uma linguagem ubíqua com seu time.",
        contentUrl: "https://www.youtube.com/watch?v=pMuiVlnGqjk",
        contentType: "video",
        duration: "55min",
      },
    ],
  },
  {
    id: "testing",
    title: "Testes",
    description: "Testes unitários, de integração, TDD e estratégias de qualidade de software.",
    icon: "check-circle",
    color: "teal",
    lessons: [
      {
        id: "testing-1",
        moduleId: "testing",
        title: "Fundamentos de Testes com Jest",
        description:
          "Escreva seus primeiros testes unitários com Jest. Cobrimos assertions, mocks, spies e como estruturar uma suíte de testes limpa e legível.",
        contentUrl: "https://www.youtube.com/watch?v=FgnxcUQ5vho",
        contentType: "video",
        duration: "47min",
      },
      {
        id: "testing-2",
        moduleId: "testing",
        title: "Test-Driven Development (TDD)",
        description:
          "O ciclo Red-Green-Refactor na prática. Como TDD muda sua forma de pensar o design do código e por que escrever o teste antes leva a interfaces melhores.",
        contentUrl: "https://www.youtube.com/watch?v=Eu35xM76kKY",
        contentType: "video",
        duration: "20min",
      },
      {
        id: "testing-3",
        moduleId: "testing",
        title: "Testes de Integração e E2E",
        description:
          "Além dos testes unitários: como testar integrações entre componentes e fluxos completos com Playwright e Cypress. A pirâmide de testes na prática.",
        contentUrl: "https://www.youtube.com/watch?v=r9HdJ8P6GQI",
        contentType: "video",
        duration: "1h 9min",
      },
    ],
  },
  {
    id: "devops",
    title: "DevOps",
    description: "CI/CD, containers, infraestrutura como código e cultura de entrega contínua.",
    icon: "git-branch",
    color: "red",
    lessons: [
      {
        id: "devops-1",
        moduleId: "devops",
        title: "Docker do Zero ao Deploy",
        description:
          "Crie e gerencie containers Docker com confiança. Aprenda Dockerfile, docker-compose, volumes e redes. Como containerizar uma aplicação Node.js do início ao fim.",
        contentUrl: "https://www.youtube.com/watch?v=Gjnup-PuquQ",
        contentType: "video",
        duration: "1h 1min",
      },
      {
        id: "devops-2",
        moduleId: "devops",
        title: "CI/CD com GitHub Actions",
        description:
          "Automatize builds, testes e deploys com GitHub Actions. Crie pipelines profissionais com jobs paralelos, environments, secrets e integração com serviços de cloud.",
        contentUrl: "https://www.youtube.com/watch?v=R8_veQiYBjI",
        contentType: "video",
        duration: "11min",
      },
      {
        id: "devops-3",
        moduleId: "devops",
        title: "Kubernetes: Conceitos Essenciais",
        description:
          "Pods, deployments, services e ingress explicados de forma clara. Como orquestrar containers em produção, auto-scaling e estratégias de rolling updates.",
        contentUrl: "https://www.youtube.com/watch?v=s_o8dwzRlu4",
        contentType: "video",
        duration: "47min",
      },
      {
        id: "devops-4",
        moduleId: "devops",
        title: "Observabilidade: Logs, Métricas e Traces",
        description:
          "Os três pilares da observabilidade. Como implementar logging estruturado, métricas com Prometheus e rastreamento distribuído com OpenTelemetry.",
        contentUrl: "https://www.youtube.com/watch?v=h4rV4Crz9LE",
        contentType: "video",
        duration: "7min",
      },
    ],
  },
]

export type Badge = {
  id: string
  title: string
  description: string
  icon: string
  condition: (completedLessons: string[]) => boolean
}

export const badges: Badge[] = [
  {
    id: "first-step",
    title: "Primeiro Passo",
    description: "Complete sua primeira lição",
    icon: "star",
    condition: (completed) => completed.length >= 1,
  },
  {
    id: "on-fire",
    title: "Em Chamas",
    description: "Complete 5 lições",
    icon: "flame",
    condition: (completed) => completed.length >= 5,
  },
  {
    id: "fundamentals-master",
    title: "Mestre dos Fundamentos",
    description: "Complete todos os fundamentos",
    icon: "cpu",
    condition: (completed) =>
      modules
        .find((m) => m.id === "fundamentals")!
        .lessons.every((l) => completed.includes(l.id)),
  },
  {
    id: "backend-dev",
    title: "Desenvolvedor Backend",
    description: "Complete todo o módulo de Backend",
    icon: "server",
    condition: (completed) =>
      modules
        .find((m) => m.id === "backend")!
        .lessons.every((l) => completed.includes(l.id)),
  },
  {
    id: "data-wizard",
    title: "Mago dos Dados",
    description: "Complete todo o módulo de Banco de Dados",
    icon: "database",
    condition: (completed) =>
      modules
        .find((m) => m.id === "databases")!
        .lessons.every((l) => completed.includes(l.id)),
  },
  {
    id: "architect",
    title: "Arquiteto",
    description: "Complete todo o módulo de Arquitetura",
    icon: "layout",
    condition: (completed) =>
      modules
        .find((m) => m.id === "architecture")!
        .lessons.every((l) => completed.includes(l.id)),
  },
  {
    id: "quality-guardian",
    title: "Guardião da Qualidade",
    description: "Complete todo o módulo de Testes",
    icon: "shield",
    condition: (completed) =>
      modules
        .find((m) => m.id === "testing")!
        .lessons.every((l) => completed.includes(l.id)),
  },
  {
    id: "ops-master",
    title: "Mestre DevOps",
    description: "Complete todo o módulo de DevOps",
    icon: "git-branch",
    condition: (completed) =>
      modules
        .find((m) => m.id === "devops")!
        .lessons.every((l) => completed.includes(l.id)),
  },
  {
    id: "halfway",
    title: "Meio Caminho",
    description: "Alcance 50% de progresso geral",
    icon: "trending-up",
    condition: (completed) => {
      const total = modules.reduce((acc, m) => acc + m.lessons.length, 0)
      return completed.length / total >= 0.5
    },
  },
  {
    id: "senior",
    title: "Engenheiro Sênior",
    description: "Complete 100% da plataforma",
    icon: "award",
    condition: (completed) => {
      const total = modules.reduce((acc, m) => acc + m.lessons.length, 0)
      return completed.length >= total
    },
  },
]

export function getLevelInfo(progressPercent: number): {
  label: string
  next: string | null
  nextThreshold: number | null
  color: string
} {
  if (progressPercent < 20)
    return { label: "Iniciante", next: "Júnior", nextThreshold: 20, color: "blue" }
  if (progressPercent < 50)
    return { label: "Júnior", next: "Pleno", nextThreshold: 50, color: "green" }
  if (progressPercent < 80)
    return { label: "Pleno", next: "Sênior", nextThreshold: 80, color: "orange" }
  return { label: "Sênior", next: null, nextThreshold: null, color: "purple" }
}
