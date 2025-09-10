import React from 'react';
import { Bot, Brain, Sparkles, Zap, Star, Image, MessageSquare, Video, User, Play, Camera, FileText } from 'lucide-react';

export type ModelType = 'ChatGPT' | 'Claude' | 'Gemini' | 'Grok' | 'GPT-5' | 'Midjourney' | 'Sora' | 'Higgsfield' | 'Veo3' | 'Runway';

export interface ModelInfo {
  name: string;
  format: string;
  explanation: string;
  icon: React.ReactElement;
}

export const getModelInfo = (model: ModelType): ModelInfo => {
  const modelInfoMap: Record<ModelType, ModelInfo> = {
    'ChatGPT': {
      name: 'ChatGPT',
      format: 'JSON Estruturado',
      explanation: 'O ChatGPT funciona melhor com prompts JSON estruturados que separam claramente instruções, entrada e formato de saída. Esta estrutura alinha-se com o protocolo de saída estruturada da OpenAI, melhorando a consistência e qualidade das respostas.',
      icon: React.createElement(MessageSquare, { className: 'h-7 w-7 text-emerald-600' })
    },
    'Claude': {
      name: 'Claude',
      format: 'Tags XML',
      explanation: 'O Claude destaca-se com prompts estruturados em XML usando tags semânticas. Este formato utiliza tags como <input>, <instruction> e <output_format> que criam uma hierarquia clara, melhorando a compreensão do contexto.',
      icon: React.createElement(Brain, { className: 'h-7 w-7 text-orange-600' })
    },
    'Gemini': {
      name: 'Gemini',
      format: 'JSON + Markdown',
      explanation: 'O Gemini beneficia de uma estrutura híbrida que combina JSON com formatação Markdown. Os cabeçalhos ## Task e ## Requirements criam uma organização visual que o modelo processa de forma mais eficiente.',
      icon: React.createElement(Sparkles, { className: 'h-7 w-7 text-blue-600' })
    },
    'Grok': {
      name: 'Grok',
      format: 'JSON Simples',
      explanation: 'O Grok prefere estruturas JSON simples e diretas sem aninhamento complexo. Esta abordagem "flat" alinha-se com a filosofia direta do modelo, evitando confusão e garantindo interpretação clara.',
      icon: React.createElement(Zap, { className: 'h-7 w-7 text-purple-600' })
    },
    'GPT-5': {
      name: 'GPT-5',
      format: 'Híbrido JSON+XML',
      explanation: 'O GPT-5 beneficia de uma abordagem híbrida que combina estrutura JSON com elementos XML incorporados. Esta abordagem maximiza as capacidades avançadas do modelo, permitindo estruturação clara e flexibilidade semântica.',
      icon: React.createElement(Star, { className: 'h-7 w-7 text-yellow-600' })
    },
    'Midjourney': {
      name: 'Midjourney',
      format: 'Descrição Visual Rica',
      explanation: 'O Midjourney funciona melhor com descrições visuais ricas e detalhadas que incluem elementos específicos como sujeito, ambiente, estilo, tipo de câmara e iluminação. Os parâmetros técnicos (--ar, --style, --quality) otimizam ainda mais o resultado.',
      icon: React.createElement(Image, { className: 'h-6 w-6 text-pink-600' })
    },
    'Sora': {
      name: 'Sora',
      format: 'Cena + Movimento + Atmosfera',
      explanation: 'O Sora requer uma estrutura que separa claramente Cena, Movimento e Atmosfera. Esta organização ajuda o modelo a compreender não apenas o que mostrar, mas como a câmara se deve mover e que mood criar.',
      icon: React.createElement(Video, { className: 'h-6 w-6 text-red-600' })
    },
    'Higgsfield': {
      name: 'Higgsfield',
      format: 'Prompt de Personagem',
      explanation: 'O Higgsfield especializa-se em vídeos com personagens, pelo que o formato foca na descrição detalhada do Personagem, ângulos de Câmara e Estilo visual. Esta estrutura garante que o avatar gerado tenha a aparência e comportamento desejados.',
      icon: React.createElement(User, { className: 'h-6 w-6 text-indigo-600' })
    },
    'Veo3': {
      name: 'Veo3',
      format: 'Linguagem Natural + Plano',
      explanation: 'O Veo3 otimiza para geração de vídeo usando linguagem natural combinada com descrições técnicas de cinematografia. A especificação de planos, iluminação e transições ajuda o modelo a criar vídeos com qualidade profissional.',
      icon: React.createElement(Play, { className: 'h-6 w-6 text-green-600' })
    },
    'Runway': {
      name: 'Runway',
      format: 'Linguagem Natural + Plano',
      explanation: 'O Runway foca em edição e geração de vídeo criativo, beneficiando de descrições que incluem não apenas a cena, mas também especificações de pós-produção como correção de cor e efeitos visuais.',
      icon: React.createElement(Camera, { className: 'h-6 w-6 text-teal-600' })
    }
  };

  return modelInfoMap[model];
};

export const getModelIcon = (model: ModelType) => {
  return getModelInfo(model).icon;
};

export const getPlaceholderText = (model: ModelType): string => {
  const placeholders: Record<ModelType, string> = {
    'ChatGPT': 'Exemplo: Explica computação quântica de forma simples para uma criança de 12 anos',
    'Claude': 'Exemplo: Redige um email profissional para declinar educadamente uma proposta de emprego',
    'Gemini': 'Exemplo: Cria um guia passo-a-passo para fazer pão de massa-mãe caseiro',
    'Grok': 'Exemplo: Resume os principais benefícios das energias renováveis em Portugal',
    'GPT-5': 'Exemplo: Analisa os prós e contras do teletrabalho para a produtividade empresarial',
    'Midjourney': 'Exemplo: Gato futurista com armadura néon, grande plano, iluminação cinematográfica',
    'Sora': 'Exemplo: Bailarina a dançar numa sala vazia com luz natural suave ao entardecer',
    'Higgsfield': 'Exemplo: Empresário confiante a apresentar resultados numa sala de reuniões moderna',
    'Veo3': 'Exemplo: Drone a sobrevoar uma praia tropical portuguesa ao nascer do sol',
    'Runway': 'Exemplo: Transformar uma fotografia de rua lisboeta numa cena com movimento e vida'
  };
  
  return placeholders[model];
};

export const transformPrompt = (input: string, model: ModelType): string => {
  const cleanInput = input.trim();
  
  switch (model) {
    case 'ChatGPT':
      // Official OpenAI structured JSON format
      return JSON.stringify({
        "instructions": `Act as an expert assistant specialized in helping with the following request.`,
        "input": cleanInput,
        "output_format": "Return the response in a clear, structured format with proper explanations and examples when relevant."
      }, null, 2);

    case 'Claude':
      // Official Anthropic XML format
      return `<input>${cleanInput}</input>
<instruction>Answer in a formal and structured way, providing comprehensive information with clear explanations</instruction>
<output_format>Text with bullet points and clear sections when appropriate</output_format>`;

    case 'Gemini':
      // Official Google Gemini format with Markdown
      return `## Task
${cleanInput}

## Requirements
- Use Markdown formatting for better readability
- Be clear and concise in your explanations
- Provide practical examples when relevant
- Structure the response with appropriate headings and bullet points`;

    case 'Grok':
      // Official xAI Grok flat JSON structure
      return JSON.stringify({
        "task": cleanInput,
        "details": "Use simple structure. Provide direct and helpful response. One task only."
      }, null, 2);

    case 'GPT-5':
      // Official OpenAI GPT-5 hybrid JSON + XML format
      return JSON.stringify({
        "query": `<input>${cleanInput}</input>`,
        "meta": {
          "goal": "Well-structured answer with comprehensive analysis",
          "style": "Precise and reliable with practical insights"
        }
      }, null, 2);

    case 'Midjourney':
      // Rich visual description format for Midjourney
      const visualElements = [
        "highly detailed", "professional photography", "stunning composition",
        "perfect lighting", "ultra-realistic", "masterpiece quality", 
        "cinematic", "award-winning", "photorealistic"
      ];
      
      const selectedElements = visualElements.sort(() => 0.5 - Math.random()).slice(0, 3);
      
      return `${cleanInput}, ${selectedElements.join(", ")}, 8K resolution, professional camera, cinematic lighting, detailed composition

--ar 16:9 --style raw --quality 2`;

    case 'Sora':
      // Official OpenAI Sora format: Scene + Motion + Mood
      return `Scene: ${cleanInput}
Motion: Smooth camera movement with natural transitions, subtle depth of field
Mood: Cinematic atmosphere with professional lighting and composition

Duration: 30-60 seconds
Quality: 4K, high definition
Style: Realistic with cinematic qualities`;

    case 'Higgsfield':
      // Character-driven video prompt format
      return `Character: Professional presenter delivering the following content: "${cleanInput}"
Camera: Medium shot with slight zoom, maintaining eye contact
Style: Clean, professional background with soft lighting and modern aesthetic
Duration: 30-45 seconds
Quality: HD, crisp and clear`;

    case 'Veo3':
      // Natural language with shot description for Veo3
      return `${cleanInput}

Shot Description: Cinematic approach with smooth camera movements and professional framing
Lighting: Natural, well-balanced lighting with atmospheric depth
Transitions: Soft, seamless transitions between scenes
Quality: 4K resolution with high detail and clarity`;

    case 'Runway':
      // Natural language with shot description for Runway
      return `${cleanInput}

Shot Description: Creative cinematography with dynamic movement and artistic framing
Atmosphere: Professional lighting with mood-appropriate ambiance
Style: Modern, polished aesthetic with smooth transitions
Post-Production: Color grading and effects to enhance visual impact`;

    default:
      return cleanInput;
  }
};