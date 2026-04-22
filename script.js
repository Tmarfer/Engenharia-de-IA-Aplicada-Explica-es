const modules = [
  {
    numero: 1,
    nivel: 'iniciante',
    titulo: 'Panorama de IA Generativa e LLMs',
    resumo: 'Entenda o que é IA, IA Generativa e como os LLMs se encaixam no ecossistema de software.',
    conceitos: ['IA tradicional vs IA generativa', 'O que é um modelo de linguagem', 'Casos de uso no dia a dia do dev'],
    java: `String prompt = "Explique o que é IA Generativa em 3 linhas";\nSystem.out.println(prompt);`,
    js: `const prompt = "Explique o que é IA Generativa em 3 linhas";\nconsole.log(prompt);`,
    desafio: 'Liste 3 tarefas do seu dia de desenvolvimento que podem ganhar produtividade com IA.'
  },
  {
    numero: 2,
    nivel: 'iniciante',
    titulo: 'Fundamentos de NLP para Programadores',
    resumo: 'Base para entender como texto vira dado processável por modelos.',
    conceitos: ['Tokenização', 'Embeddings (intuição)', 'Contexto e ambiguidade'],
    java: `String frase = "IA aplicada ao desenvolvimento";\nString[] tokens = frase.split(" ");`,
    js: `const frase = "IA aplicada ao desenvolvimento";\nconst tokens = frase.split(" ");`,
    desafio: 'Pegue um texto curto e identifique manualmente palavras-chave e intenção.'
  },
  {
    numero: 3,
    nivel: 'iniciante',
    titulo: 'Como LLMs são treinados (visão de alto nível)',
    resumo: 'Pré-treino, ajuste fino e alinhamento explicados para quem programa.',
    conceitos: ['Pré-treinamento', 'Fine-tuning', 'RLHF e segurança'],
    java: `double loss = 0.42;\nSystem.out.println("Loss atual: " + loss);`,
    js: `let loss = 0.42;\nconsole.log(` + "`Loss atual: ${loss}`" + `);`,
    desafio: 'Explique com suas palavras a diferença entre pré-treino e ajuste fino.'
  },
  {
    numero: 4,
    nivel: 'intermediario',
    titulo: 'Prompt Engineering na prática',
    resumo: 'Técnicas para escrever prompts claros, reproduzíveis e orientados a resultado.',
    conceitos: ['Estrutura: contexto + tarefa + formato', 'Few-shot', 'Critérios de qualidade'],
    java: `String prompt = "Você é um tutor. Explique recursão com exemplo em Java.";`,
    js: `const prompt = "Você é um tutor. Explique recursão com exemplo em JavaScript.";`,
    desafio: 'Crie 2 versões de prompt para a mesma tarefa e compare a qualidade da resposta.'
  },
  {
    numero: 5,
    nivel: 'intermediario',
    titulo: 'Integração com APIs de LLM',
    resumo: 'Como consumir modelos via API, controlar custos e tratar erros de forma robusta.',
    conceitos: ['Entrada/saída JSON', 'Timeout e retry', 'Limites de tokens'],
    java: `// Pseudocódigo\nHttpRequest req = HttpRequest.newBuilder().uri(URI.create(apiUrl)).build();`,
    js: `// Pseudocódigo\nconst response = await fetch(apiUrl, { method: "POST" });`,
    desafio: 'Desenhe um fluxo de tratamento para erro 429 (rate limit).'
  },
  {
    numero: 6,
    nivel: 'intermediario',
    titulo: 'RAG (Retrieval-Augmented Generation)',
    resumo: 'Como fazer o modelo responder com base em documentos da sua empresa/projeto.',
    conceitos: ['Busca semântica', 'Chunks de texto', 'Grounding em fontes'],
    java: `List<String> chunks = List.of("Doc 1", "Doc 2");`,
    js: `const chunks = ["Doc 1", "Doc 2"];`,
    desafio: 'Planeje um RAG para consulta de documentação técnica interna.'
  },
  {
    numero: 7,
    nivel: 'intermediario',
    titulo: 'Avaliação de qualidade de respostas',
    resumo: 'Métricas e critérios para saber se o assistente está útil, correto e seguro.',
    conceitos: ['Precisão factual', 'Relevância', 'Consistência de formato'],
    java: `boolean respostaValida = true;\nSystem.out.println(respostaValida);`,
    js: `const respostaValida = true;\nconsole.log(respostaValida);`,
    desafio: 'Monte uma rubrica com nota de 1 a 5 para avaliar respostas de IA.'
  },
  {
    numero: 8,
    nivel: 'intermediario',
    titulo: 'Ética, vieses e segurança em IA',
    resumo: 'Riscos comuns de IA e como mitigar problemas no ciclo de desenvolvimento.',
    conceitos: ['Viés de dados', 'Prompt injection', 'Privacidade e LGPD'],
    java: `String dadoSensivel = "cpf";\n// Nunca enviar sem anonimizar`,
    js: `const dadoSensivel = "cpf";\n// Nunca enviar sem anonimizar`,
    desafio: 'Cite 3 controles de segurança para um chatbot corporativo.'
  },
  {
    numero: 9,
    nivel: 'intermediario',
    titulo: 'Arquitetura de aplicações com IA',
    resumo: 'Boas práticas para colocar IA em produção com observabilidade e governança.',
    conceitos: ['Camadas da solução', 'Logs e telemetria', 'Custos e escalabilidade'],
    java: `class AssistenteService { /* orquestra chamadas e validações */ }`,
    js: `class AssistenteService { /* orquestra chamadas e validações */ }`,
    desafio: 'Desenhe um diagrama simples com front-end, backend e provedor de modelo.'
  },
  {
    numero: 10,
    nivel: 'intermediario',
    titulo: 'Projeto final guiado e próximos passos',
    resumo: 'Síntese prática: construir um mini assistente com prompts, contexto e avaliação.',
    conceitos: ['Planejamento incremental', 'Definição de escopo', 'Evolução contínua'],
    java: `System.out.println("Protótipo de assistente pronto para testes");`,
    js: `console.log("Protótipo de assistente pronto para testes");`,
    desafio: 'Implemente um MVP com uma funcionalidade real e registre aprendizados.'
  }
];

const modulesContainer = document.getElementById('modulesContainer');
const template = document.getElementById('moduleTemplate');
const searchInput = document.getElementById('searchInput');
const levelSelect = document.getElementById('levelSelect');

function render(list) {
  modulesContainer.innerHTML = '';

  list.forEach((module) => {
    const clone = template.content.cloneNode(true);
    clone.querySelector('h3').textContent = `Módulo ${module.numero}: ${module.titulo}`;
    clone.querySelector('.module-tag').textContent = module.nivel;
    clone.querySelector('.summary').textContent = module.resumo;

    const conceptsList = clone.querySelector('.concepts');
    module.conceitos.forEach((c) => {
      const li = document.createElement('li');
      li.textContent = c;
      conceptsList.appendChild(li);
    });

    clone.querySelector('.java-code').textContent = module.java;
    clone.querySelector('.js-code').textContent = module.js;
    clone.querySelector('.challenge').textContent = module.desafio;

    modulesContainer.appendChild(clone);
  });
}

function filterModules() {
  const term = searchInput.value.toLowerCase().trim();
  const level = levelSelect.value;

  const filtered = modules.filter((module) => {
    const matchesLevel = level === 'all' || module.nivel === level;
    const haystack = `${module.titulo} ${module.resumo} ${module.conceitos.join(' ')}`.toLowerCase();
    const matchesTerm = !term || haystack.includes(term);
    return matchesLevel && matchesTerm;
  });

  render(filtered);
}

searchInput.addEventListener('input', filterModules);
levelSelect.addEventListener('change', filterModules);

render(modules);
