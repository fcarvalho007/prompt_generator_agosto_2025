export interface PromptScore {
  overall: number;
  clarity: number;
  structure: number;
  specificity: number;
  modelAlignment: number;
  suggestions: string[];
}

export interface FrameworkType {
  id: string;
  name: string;
  description: string;
  whenToUse: string;
  benefit: string;
  template: string;
  placeholder: string;
}

export const promptingFrameworks: FrameworkType[] = [
  {
    id: 'role-prompting',
    name: 'Role Prompting',
    description: 'Define o papel específico que a IA deve assumir',
    whenToUse: 'Quando precisa de expertise específica ou tom profissional',
    benefit: 'Respostas mais contextualizadas e especializadas',
    template: 'Atua como [PAPEL_ESPECÍFICO] com [ANOS] anos de experiência em [ÁREA].\n\nContexto: [SITUAÇÃO]\nTarefa: [PEDIDO_ESPECÍFICO]\nTom: [ESTILO_COMUNICAÇÃO]',
    placeholder: 'Exemplo: Atua como consultor de marketing digital com 15 anos de experiência em startups portuguesas.',
    models: ['ChatGPT', 'GPT-5']
  },
  {
    id: 'react-framework',
    name: 'ReACT (Reason + Act)',
    description: 'Alterna entre raciocínio e ações para tarefas complexas',
    whenToUse: 'Pesquisa, análise de dados, resolução de problemas multi-etapa',
    benefit: 'Melhor precisão e transparência no processo de decisão',
    template: 'Pensamento: [RACIOCÍNIO_INICIAL]\nAção: [PASSO_CONCRETO]\nObservação: [RESULTADO_OBTIDO]\nPensamento: [ANÁLISE_RESULTADO]\nAção Final: [CONCLUSÃO]',
    placeholder: 'Exemplo: Pesquisa sobre tendências de IA em Portugal, analisa dados encontrados e propõe estratégia de investimento.',
    models: ['ChatGPT', 'GPT-5']
  },
  {
    id: 'chain-of-thought',
    name: 'Chain of Thought (CoT)',
    description: 'Guia o raciocínio passo a passo para respostas mais precisas',
    whenToUse: 'Análise complexa, resolução de problemas, decisões estruturadas',
    benefit: 'Melhor precisão em tarefas complexas e raciocínio transparente',
    template: 'Vamos pensar passo a passo:\n1. Primeiro, analisa [SITUAÇÃO]\n2. Depois, considera [FATORES]\n3. Finalmente, conclui [OBJETIVO]',
    placeholder: 'Exemplo: Vamos pensar passo a passo sobre a melhor estratégia de marketing digital para uma startup portuguesa.',
    models: ['ChatGPT', 'GPT-5', 'Claude', 'Gemini']
  },
  {
    id: 'tree-of-thought',
    name: 'Tree of Thoughts (ToT)',
    description: 'Explora múltiplos caminhos de raciocínio antes de concluir',
    whenToUse: 'Decisões complexas, criatividade, análise estratégica',
    benefit: 'Respostas mais argumentadas e exploração de alternativas',
    template: 'Explora 3 abordagens diferentes:\n\nCaminho A: [ABORDAGEM_1]\nPrós: [VANTAGENS_A]\nContras: [DESVANTAGENS_A]\n\nCaminho B: [ABORDAGEM_2]\nPrós: [VANTAGENS_B]\nContras: [DESVANTAGENS_B]\n\nCaminho C: [ABORDAGEM_3]\nPrós: [VANTAGENS_C]\nContras: [DESVANTAGENS_C]\n\nMelhor opção: [ESCOLHA_JUSTIFICADA]',
    placeholder: 'Exemplo: Explora 3 estratégias diferentes para lançar um produto digital no mercado português.',
    models: ['ChatGPT', 'GPT-5', 'Claude']
  },
  {
    id: 'self-ask',
    name: 'Self-Ask',
    description: 'A IA faz perguntas a si própria para estruturar a resposta',
    whenToUse: 'Questões complexas que requerem decomposição',
    benefit: 'Respostas mais estruturadas e completas',
    template: 'Para responder a "[PERGUNTA_PRINCIPAL]", preciso primeiro perguntar:\n\n1. [SUB_PERGUNTA_1]?\n2. [SUB_PERGUNTA_2]?\n3. [SUB_PERGUNTA_3]?\n\nVamos responder a cada uma:',
    placeholder: 'Exemplo: Para criar uma estratégia de marketing, preciso primeiro perguntar: Qual é o público-alvo? Qual é o orçamento? Quais são os objetivos?',
    models: ['ChatGPT', 'GPT-5']
  },
  {
    id: 'plan-and-solve',
    name: 'Plan-and-Solve',
    description: 'Cria um plano detalhado antes de executar a tarefa',
    whenToUse: 'Projetos complexos, tarefas multi-etapa, planeamento estratégico',
    benefit: 'Execução mais organizada e resultados consistentes',
    template: 'Plano:\n1. [ETAPA_1] - Objetivo: [META_1]\n2. [ETAPA_2] - Objetivo: [META_2]\n3. [ETAPA_3] - Objetivo: [META_3]\n\nExecução:\n[DESENVOLVIMENTO_DETALHADO]',
    placeholder: 'Exemplo: Plano para lançar um podcast: 1) Definir nicho e audiência, 2) Criar identidade visual, 3) Gravar episódios piloto.',
    models: ['ChatGPT', 'GPT-5']
  },
  {
    id: 'few-shot-prompting',
    name: 'Few-Shot Prompting',
    description: 'Fornece exemplos para guiar o formato e estilo da resposta',
    whenToUse: 'Quando precisa de formato específico ou estilo consistente',
    benefit: 'Respostas mais alinhadas com expectativas',
    template: 'Exemplos:\n\nInput: [EXEMPLO_1_INPUT]\nOutput: [EXEMPLO_1_OUTPUT]\n\nInput: [EXEMPLO_2_INPUT]\nOutput: [EXEMPLO_2_OUTPUT]\n\nAgora, para o seguinte input:\nInput: [SEU_INPUT]\nOutput:',
    placeholder: 'Exemplo: Mostrar 2-3 exemplos de títulos de blog antes de pedir um novo título.',
    models: ['ChatGPT', 'GPT-5', 'Claude', 'Gemini']
  },
  {
    id: 'critique-revise',
    name: 'Preview do Prompt',
    description: 'A IA pré-visualiza e melhora a própria resposta iterativamente',
    whenToUse: 'Conteúdo que precisa de alta qualidade e refinamento',
    benefit: 'Resultados mais polidos e bem argumentados',
    template: 'Primeira versão:\n[RESPOSTA_INICIAL]\n\nCrítica:\n[PONTOS_A_MELHORAR]\n\nVersão revista:\n[RESPOSTA_MELHORADA]',
    placeholder: 'Escrever um artigo, depois criticar e melhorar a estrutura, argumentos e clareza.',
    models: ['ChatGPT', 'GPT-5']
  },
  {
    id: 'constitutional-ai',
    name: 'Constitutional AI',
    description: 'Aplica princípios éticos e diretrizes de segurança',
    whenToUse: 'Conteúdo sensível, decisões éticas, conformidade',
    benefit: 'Respostas mais seguras e eticamente alinhadas',
    template: 'Princípios a seguir:\n- Ética: [PRINCÍPIO_ÉTICO]\n- Segurança: [MEDIDA_SEGURANÇA]\n- Imparcialidade: [NEUTRALIDADE]\n\nTarefa: [PEDIDO]\n\nResposta alinhada com princípios:',
    placeholder: 'Exemplo: Criar conteúdo sobre saúde mental seguindo princípios de não diagnóstico e recomendação de apoio profissional.',
    models: ['Claude']
  },
  {
    id: 'socratic-questioning',
    name: 'Socratic Questioning',
    description: 'Usa perguntas para guiar o raciocínio e descoberta',
    whenToUse: 'Educação, análise profunda, desenvolvimento de ideias',
    benefit: 'Compreensão mais profunda e pensamento crítico',
    template: 'Vamos explorar através de perguntas:\n\n1. O que sabemos sobre [TÓPICO]?\n2. Porquê é isto importante?\n3. Que evidências temos?\n4. Que alternativas existem?\n5. Quais são as implicações?',
    placeholder: 'Exemplo: Explorar um problema de negócio através de perguntas que levam à raiz do problema.',
    models: ['Claude']
  },
  {
    id: 'multi-turn-refinement',
    name: 'Multi-Turn Refinement',
    description: 'Refina a resposta através de múltiplas iterações',
    whenToUse: 'Conteúdo complexo que precisa de várias revisões',
    benefit: 'Qualidade progressivamente melhor',
    template: 'Iteração 1: [VERSÃO_INICIAL]\n\nRefinamento 1: [MELHORIAS_1]\n\nIteração 2: [VERSÃO_MELHORADA]\n\nRefinamento 2: [MELHORIAS_2]\n\nVersão final: [RESULTADO_POLIDO]',
    placeholder: 'Exemplo: Escrever um artigo técnico, depois refinar linguagem, estrutura e exemplos em várias iterações.',
    models: ['Claude']
  },
  {
    id: 'multimodal-prompting',
    name: 'Multimodal Prompting',
    description: 'Combina texto, imagem e dados no mesmo prompt',
    whenToUse: 'Análise de imagens, conteúdo visual, dados complexos',
    benefit: 'Resultados consistentes em múltiplos formatos',
    template: 'Análise multimodal:\n- Contexto textual: [INFORMAÇÃO_TEXTO]\n- Elementos visuais: [DESCRIÇÃO_VISUAL]\n- Dados estruturados: [TABELAS_GRÁFICOS]\n\nSíntese: [CONCLUSÃO_INTEGRADA]',
    placeholder: 'Exemplo: Analisar um relatório com gráficos, imagens e texto para criar um resumo executivo.',
    models: ['Gemini']
  },
  {
    id: 'pathways-chaining',
    name: 'Pathways-style Chaining',
    description: 'Conecta múltiplas tarefas em sequência lógica',
    whenToUse: 'Fluxos de trabalho complexos, automação de processos',
    benefit: 'Execução eficiente de tarefas interconectadas',
    template: 'Cadeia de tarefas:\n\nTarefa 1: [AÇÃO_1] → Output: [RESULTADO_1]\nTarefa 2: [AÇÃO_2] (usando [RESULTADO_1]) → Output: [RESULTADO_2]\nTarefa 3: [AÇÃO_3] (usando [RESULTADO_2]) → Output: [RESULTADO_FINAL]',
    placeholder: 'Exemplo: 1) Analisar mercado → 2) Criar persona → 3) Desenvolver mensagem → 4) Criar campanha.',
    models: ['Gemini']
  },
  {
    id: 'system-messaging',
    name: 'System Messaging',
    description: 'Define comportamento através de mensagens de sistema',
    whenToUse: 'Controlo preciso de personalidade e comportamento',
    benefit: 'Consistência de comportamento ao longo da conversa',
    template: 'Sistema: [INSTRUÇÕES_COMPORTAMENTO]\nPersonalidade: [TRAÇOS_ESPECÍFICOS]\nLimitações: [RESTRIÇÕES]\n\nUtilizador: [PEDIDO]\nAssistente:',
    placeholder: 'Exemplo: Sistema que define a IA como especialista em marketing digital com tom informal mas profissional.',
    models: ['Grok']
  },
  {
    id: 'multi-persona',
    name: 'Multi-Persona Prompting',
    description: 'Usa múltiplas perspetivas para análise completa',
    whenToUse: 'Decisões complexas, análise de stakeholders, brainstorming',
    benefit: 'Visão mais abrangente e equilibrada',
    template: 'Perspetiva 1 - [PERSONA_1]:\n[OPINIÃO_1]\n\nPerspetiva 2 - [PERSONA_2]:\n[OPINIÃO_2]\n\nPerspetiva 3 - [PERSONA_3]:\n[OPINIÃO_3]\n\nSíntese equilibrada:\n[CONCLUSÃO_INTEGRADA]',
    placeholder: 'Exemplo: Analisar uma estratégia de produto do ponto de vista do CEO, do cliente e do desenvolvedor.',
    models: ['Grok']
  },
  {
    id: 'prompt-layering',
    name: 'Prompt Layering',
    description: 'Constrói prompts em camadas de complexidade crescente',
    whenToUse: 'Imagens complexas, múltiplos elementos visuais',
    benefit: 'Controlo preciso sobre cada elemento da imagem',
    template: 'Camada base: [ELEMENTO_PRINCIPAL]\nCamada 2: [AMBIENTE_CONTEXTO]\nCamada 3: [ILUMINAÇÃO_ATMOSFERA]\nCamada 4: [DETALHES_TÉCNICOS]\nCamada 5: [ESTILO_ARTÍSTICO]',
    placeholder: 'Exemplo: Produto (base) + ambiente luxuoso + iluminação dramática + texturas detalhadas + estilo fotográfico.',
    models: ['Midjourney']
  },
  {
    id: 'style-lock',
    name: 'Style Lock Prompting',
    description: 'Mantém estilo visual consistente ao longo de séries',
    whenToUse: 'Séries de imagens, branding consistente, campanhas visuais',
    benefit: 'Produção visual consistente e controlo artístico',
    template: 'Estilo fixo:\n- Paleta: [CORES_ESPECÍFICAS]\n- Técnica: [ESTILO_ARTÍSTICO]\n- Iluminação: [TIPO_LUZ]\n- Composição: [ENQUADRAMENTO]\n- Mood: [ATMOSFERA]\n\nAplicar a: [DESCRIÇÃO_IMAGEM]',
    placeholder: 'Exemplo: Estilo minimalista com tons pastéis, iluminação suave e composição centrada para série de produtos.',
    models: ['Midjourney']
  },
  {
    id: 'camera-movement',
    name: 'Camera Movement Prompting',
    description: 'Especifica movimentos de câmara detalhados para vídeo',
    whenToUse: 'Vídeos cinematográficos, storytelling visual',
    benefit: 'Controlo preciso da narrativa visual',
    template: 'Movimento de câmara:\n- Início: [POSIÇÃO_INICIAL]\n- Movimento: [TIPO_MOVIMENTO]\n- Velocidade: [RITMO]\n- Foco: [PONTO_INTERESSE]\n- Final: [POSIÇÃO_FINAL]\n\nCena: [DESCRIÇÃO_CONTEÚDO]',
    placeholder: 'Exemplo: Câmara inicia em close-up, faz zoom out lento, revela ambiente completo.',
    models: ['Sora']
  },
  {
    id: 'storyboard-prompting',
    name: 'Storyboard Prompting',
    description: 'Divide vídeo em cenas sequenciais detalhadas',
    whenToUse: 'Narrativas complexas, vídeos promocionais, storytelling',
    benefit: 'Narrativa coerente e bem estruturada',
    template: 'Storyboard:\n\nCena 1 (0-10s): [DESCRIÇÃO_CENA_1]\nTransição: [TIPO_TRANSIÇÃO_1]\n\nCena 2 (10-20s): [DESCRIÇÃO_CENA_2]\nTransição: [TIPO_TRANSIÇÃO_2]\n\nCena 3 (20-30s): [DESCRIÇÃO_CENA_3]',
    placeholder: 'Exemplo: Vídeo promocional: 1) Problema, 2) Solução, 3) Call-to-action.',
    models: ['Sora', 'Veo3', 'Runway']
  },
  {
    id: 'character-state',
    name: 'Character State Prompting',
    description: 'Define estados emocionais e físicos de personagens',
    whenToUse: 'Vídeos com avatares, apresentações, storytelling',
    benefit: 'Personagens mais expressivos e convincentes',
    template: 'Personagem:\n- Estado emocional: [EMOÇÃO_PRINCIPAL]\n- Linguagem corporal: [POSTURA_GESTOS]\n- Expressão facial: [DETALHES_ROSTO]\n- Vestuário: [ROUPA_ESTILO]\n- Ambiente: [CENÁRIO]\n\nAção: [COMPORTAMENTO_ESPECÍFICO]',
    placeholder: 'Exemplo: Apresentador confiante, postura ereta, sorriso profissional, fato elegante, escritório moderno.',
    models: ['Higgsfield']
  },
  {
    id: 'character-lock',
    name: 'Character Prompt Lock',
    description: 'Mantém características visuais consistentes do personagem',
    whenToUse: 'Séries de vídeos, branding pessoal, campanhas',
    benefit: 'Consistência visual e reconhecimento de marca',
    template: 'Personagem fixo:\n- Aparência: [CARACTERÍSTICAS_FÍSICAS]\n- Vestuário: [ROUPA_CONSISTENTE]\n- Acessórios: [ELEMENTOS_DISTINTIVOS]\n- Cenário: [BACKGROUND_PADRÃO]\n\nVariação: [AÇÃO_ESPECÍFICA_NOVA]',
    placeholder: 'Exemplo: CEO sempre com camisa branca, óculos, fundo de escritório, mas com ações diferentes em cada vídeo.',
    models: ['Higgsfield']
  }
];

export function analyzePromptQuality(prompt: string, selectedModel: string | null): PromptScore {
  if (!prompt.trim()) {
    return {
      overall: 0,
      clarity: 0,
      structure: 0,
      specificity: 0,
      modelAlignment: 0,
      suggestions: ['Escreva um prompt para começar a análise.']
    };
  }

  const words = prompt.trim().split(/\s+/);
  const sentences = prompt.split(/[.!?]+/).filter(s => s.trim().length > 0);
  
  // Clarity Analysis (0-100)
  let clarity = 50; // Base score
  
  // Penalize very short prompts
  if (words.length < 5) clarity -= 30;
  else if (words.length < 10) clarity -= 15;
  else if (words.length > 10) clarity += 10;
  
  // Reward clear structure indicators
  const structureWords = ['create', 'write', 'analyze', 'explain', 'generate', 'design', 'develop'];
  if (structureWords.some(word => prompt.toLowerCase().includes(word))) clarity += 15;
  
  // Penalize vague language
  const vagueWords = ['something', 'anything', 'stuff', 'things', 'maybe', 'perhaps'];
  const vaguePenalty = vagueWords.filter(word => prompt.toLowerCase().includes(word)).length * 10;
  clarity -= vaguePenalty;
  
  clarity = Math.max(0, Math.min(100, clarity));

  // Structure Analysis (0-100)
  let structure = 40; // Base score
  
  // Reward multiple sentences
  if (sentences.length > 1) structure += 20;
  if (sentences.length > 3) structure += 10;
  
  // Reward context indicators
  const contextWords = ['for', 'about', 'regarding', 'concerning', 'target', 'audience', 'purpose'];
  if (contextWords.some(word => prompt.toLowerCase().includes(word))) structure += 15;
  
  // Reward format specifications
  const formatWords = ['format', 'style', 'tone', 'length', 'structure', 'organize'];
  if (formatWords.some(word => prompt.toLowerCase().includes(word))) structure += 15;
  
  structure = Math.max(0, Math.min(100, structure));

  // Specificity Analysis (0-100)
  let specificity = 30; // Base score
  
  // Reward specific details
  const specificWords = ['specific', 'detailed', 'exactly', 'precisely', 'particular'];
  if (specificWords.some(word => prompt.toLowerCase().includes(word))) specificity += 20;
  
  // Reward numbers and quantities
  const numberPattern = /\b\d+\b/g;
  const numbers = prompt.match(numberPattern);
  if (numbers) specificity += Math.min(20, numbers.length * 5);
  
  // Reward industry/domain terms
  const domainWords = ['business', 'marketing', 'technical', 'medical', 'legal', 'educational', 'creative'];
  if (domainWords.some(word => prompt.toLowerCase().includes(word))) specificity += 15;
  
  // Penalize generic terms
  const genericTerms = ['help', 'assist', 'general', 'basic', 'simple', 'easy'];
  const genericPenalty = genericTerms.filter(word => prompt.toLowerCase().includes(word)).length * 8;
  specificity -= genericPenalty;
  
  specificity = Math.max(0, Math.min(100, specificity));

  // Model Alignment Analysis (0-100)
  let modelAlignment = selectedModel ? 60 : 20; // Base score higher if model selected
  
  if (selectedModel) {
    const visualModels = ['Midjourney', 'Sora', 'Higgsfield', 'Veo3', 'Runway'];
    const isVisualModel = visualModels.includes(selectedModel);
    
    if (isVisualModel) {
      // Check for visual descriptors
      const visualWords = ['image', 'visual', 'color', 'style', 'lighting', 'composition', 'camera', 'scene'];
      if (visualWords.some(word => prompt.toLowerCase().includes(word))) modelAlignment += 20;
      
      // Check for technical visual terms
      const technicalVisual = ['resolution', 'aspect ratio', 'cinematic', 'professional', 'detailed'];
      if (technicalVisual.some(word => prompt.toLowerCase().includes(word))) modelAlignment += 10;
    } else {
      // Text models - check for structured thinking
      const structuredWords = ['step by step', 'analyze', 'explain', 'structure', 'organize'];
      if (structuredWords.some(word => prompt.toLowerCase().includes(word))) modelAlignment += 15;
    }
  }
  
  modelAlignment = Math.max(0, Math.min(100, modelAlignment));

  // Calculate overall score
  const overall = Math.round((clarity + structure + specificity + modelAlignment) / 4);

  // Generate suggestions
  const suggestions: string[] = [];
  
  if (clarity < 60) {
    suggestions.push('Torne o seu pedido mais claro e direto.');
  }
  
  if (structure < 60) {
    suggestions.push('Adicione mais contexto e estrutura ao prompt.');
  }
  
  if (specificity < 60) {
    suggestions.push('Seja mais específico sobre o que pretende.');
  }
  
  if (!selectedModel) {
    suggestions.push('Selecione um modelo de IA para melhor alinhamento.');
  } else if (modelAlignment < 60) {
    suggestions.push(`Adapte o prompt às características do ${selectedModel}.`);
  }
  
  if (words.length < 10) {
    suggestions.push('Adicione mais detalhes para um resultado mais rico.');
  }
  
  if (overall >= 80) {
    suggestions.push('Excelente! Este prompt está bem estruturado.');
  } else if (overall >= 60) {
    suggestions.push('Bom prompt! Pequenos ajustes podem melhorar ainda mais.');
  }

  return {
    overall,
    clarity,
    structure,
    specificity,
    modelAlignment,
    suggestions: suggestions.slice(0, 3) // Limit to 3 suggestions
  };
}