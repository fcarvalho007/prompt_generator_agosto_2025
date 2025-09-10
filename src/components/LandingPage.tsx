import React, { useState } from 'react';
import { 
  ArrowRight, 
  FileText, 
  Image, 
  Video, 
  CheckCircle, 
  Star, 
  Zap, 
  Target,
  Brain,
  MessageSquare,
  Sparkles,
  Play,
  User,
  Camera,
  ExternalLink,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface LandingPageProps {
  onStartOptimizer: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStartOptimizer }) => {
  const [selectedContentType, setSelectedContentType] = useState<string | null>(null);
  const [showOfficialSources, setShowOfficialSources] = useState(false);

  const contentTypes = [
    {
      id: 'text',
      name: 'Texto',
      description: 'Artigos, emails, análises, conversas',
      icon: <FileText className="h-8 w-8" />,
      color: 'blue',
      examples: ['Artigos', 'Emails', 'Análises', 'Conversas']
    },
    {
      id: 'image',
      name: 'Imagem',
      description: 'Fotografias, ilustrações, arte digital',
      icon: <Image className="h-8 w-8" />,
      color: 'pink',
      examples: ['Fotografias', 'Ilustrações', 'Logótipos', 'Arte digital']
    },
    {
      id: 'video',
      name: 'Vídeo',
      description: 'Animações, apresentações, storytelling',
      icon: <Video className="h-8 w-8" />,
      color: 'green',
      examples: ['Animações', 'Apresentações', 'Avatares', 'Storytelling']
    }
  ];

  const features = [
    {
      icon: <CheckCircle className="h-6 w-6 text-blue-600" />,
      title: 'Fontes Oficiais Verificadas',
      description: 'Otimiza prompts baseado na documentação oficial de cada modelo de IA'
    },
    {
      icon: <Target className="h-6 w-6 text-purple-600" />,
      title: 'Benchmarks Oficiais',
      description: 'Formatos otimizados para maximizar a eficácia de cada modelo específico'
    },
    {
      icon: <Zap className="h-6 w-6 text-orange-600" />,
      title: 'Múltiplos Modelos',
      description: 'ChatGPT, Claude, Gemini, Midjourney, Sora e mais - todos com formatos específicos'
    },
    {
      icon: <Brain className="h-6 w-6 text-green-600" />,
      title: 'Informação Real das Redes',
      description: 'Aplica as melhores práticas de cada rede profissional online'
    },
    {
      icon: <Sparkles className="h-6 w-6 text-yellow-600" />,
      title: 'Resultados Garantidos',
      description: 'Prompts profissionais que funcionam na primeira tentativa'
    }
  ];

  const modelsByCategory = {
    text: [
      { name: 'ChatGPT', type: 'JSON', verified: true },
      { name: 'Claude (Anthropic)', type: 'XML', verified: true },
      { name: 'GPT-5', type: 'Híbrido', verified: true },
      { name: 'Gemini', type: 'JSON+MD', verified: true },
      { name: 'Grok', type: 'JSON', verified: true }
    ],
    image: [
      { name: 'Midjourney', type: 'Imagem', verified: true },
      { name: 'ChatGPT (Dalle)', type: 'Imagem', verified: true },
      { name: 'Claude (Imagens)', type: 'Imagem', verified: true },
      { name: 'Gemini (Imagens)', type: 'Imagem', verified: true }
    ],
    video: [
      { name: 'Sora', type: 'Vídeo', verified: true },
      { name: 'Higgsfield', type: 'Vídeo', verified: true },
      { name: 'Veo3', type: 'Vídeo', verified: true },
      { name: 'Runway', type: 'Vídeo', verified: true },
      { name: 'ChatGPT (Vídeo)', type: 'Vídeo', verified: true }
    ]
  };

  const officialSources = [
    {
      model: 'ChatGPT (OpenAI)',
      type: 'JSON',
      documentation: 'docs.openai.com/structured-outputs',
      verified: true
    },
    {
      model: 'Claude (Anthropic)',
      type: 'XML',
      documentation: 'docs.anthropic.com/prompt-engineering',
      verified: true
    },
    {
      model: 'Midjourney',
      type: 'Imagem',
      documentation: 'docs.midjourney.com/prompting-guide',
      verified: true
    }
  ];

  const benefits = [
    {
      icon: '🎯',
      title: 'IA 3x mais lista baseada em prompts que funcionam',
      description: 'Prompts mal estruturados fazem a IA "adivinhar" o que você quer'
    },
    {
      icon: '✅',
      title: 'Aplica sua estratégia para respostas claras, precisas e de alta qualidade',
      description: ''
    },
    {
      icon: '⚡',
      title: 'Evita respostas genéricas, vagas ou não interpretadas da IA',
      description: ''
    },
    {
      icon: '🔧',
      title: 'Funciona em múltiplos modelos de IA para encontrar a melhor tecnologia para cada necessidade',
      description: ''
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
          <div className="text-center space-y-6 sm:space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
              🚀 PROMPTS MAIS INTELIGENTES
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Gere Prompts Perfeitos<br />
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                em segundos
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              O único otimizador que usa <strong>documentação oficial</strong> e <strong>informação real</strong> de cada modelo 
              de IA. <strong>Sem mais guesses infinitos de prompts</strong>
            </p>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Baseado em fontes oficiais verificadas</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Funciona com 10+ modelos de IA</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Resultados em segundos</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <button
                onClick={onStartOptimizer}
                className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 flex items-center gap-3"
              >
                <span>Começar Gratuitamente</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:border-gray-400 hover:bg-gray-50 transition-all duration-300 flex items-center gap-3">
                <span>Selecionar Modelos</span>
                <ChevronDown className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Tudo o que precisas para prompts profissionais
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Ferramentas avançadas baseadas na documentação oficial de cada modelo de IA
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  {feature.icon}
                  <h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content Type Selection */}
      <div className="py-16 sm:py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-6">
              🎯 ESCOLHA SEU TIPO DE CONTEÚDO
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Eu quero um prompt para...
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Selecione o tipo de conteúdo que pretende criar para otimizar o prompt 
              especificamente para essa categoria
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {contentTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setSelectedContentType(type.id)}
                className={`group relative p-8 rounded-2xl border-2 transition-all duration-300 text-center hover:shadow-xl transform hover:scale-105 ${
                  selectedContentType === type.id
                    ? `border-${type.color}-500 bg-${type.color}-50 shadow-xl scale-105`
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${
                  type.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                  type.color === 'pink' ? 'bg-pink-100 text-pink-600' :
                  'bg-green-100 text-green-600'
                }`}>
                  {type.icon}
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2">{type.name}</h3>
                <p className="text-gray-600 mb-4">{type.description}</p>
                
                <div className="space-y-1">
                  {type.examples.slice(0, 2).map((example, index) => (
                    <div key={index} className="text-sm text-gray-500 bg-gray-100 rounded-lg px-3 py-1">
                      {example}
                    </div>
                  ))}
                </div>
              </button>
            ))}
          </div>

          {selectedContentType && (
            <div className="text-center">
              <button
                onClick={onStartOptimizer}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 flex items-center gap-3 mx-auto"
              >
                <span>Continuar com {contentTypes.find(t => t.id === selectedContentType)?.name}</span>
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Models by Category */}
      <div className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6">
              ✅ FONTES OFICIAIS VERIFICADAS
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Organização por Categorias
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-2">
              Cada modelo é otimizado usando informação das <strong>suas fontes sociais oficiais</strong> e 
              documentação técnica verificada
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {Object.entries(modelsByCategory).map(([category, models]) => {
              const categoryInfo = contentTypes.find(t => t.id === category);
              return (
                <div key={category} className={`rounded-2xl p-6 border-2 ${
                  category === 'text' ? 'bg-blue-50 border-blue-200' :
                  category === 'image' ? 'bg-pink-50 border-pink-200' :
                  'bg-green-50 border-green-200'
                }`}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      category === 'text' ? 'bg-blue-100 text-blue-600' :
                      category === 'image' ? 'bg-pink-100 text-pink-600' :
                      'bg-green-100 text-green-600'
                    }`}>
                      {categoryInfo?.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{categoryInfo?.name}</h3>
                      <p className="text-sm text-gray-600">Modelos especializados</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {models.map((model, index) => (
                      <div key={index} className="flex items-center justify-between bg-white rounded-lg px-3 py-2 border border-gray-200">
                        <span className="text-sm font-medium text-gray-900">{model.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-500">{model.type}</span>
                          {model.verified && <CheckCircle className="h-4 w-4 text-green-500" />}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Official Sources Table */}
          <div className="bg-gray-50 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                📋 Tabela de Fontes Oficiais Verificadas
              </h3>
              <button
                onClick={() => setShowOfficialSources(!showOfficialSources)}
                className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1"
              >
                {showOfficialSources ? 'Ocultar' : 'Ver todas'}
                {showOfficialSources ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
            </div>
            
            <p className="text-sm text-gray-600 mb-4">
              Garantimos a implementação fiel mostrando exatamente quais fontes oficiais utilizamos
            </p>

            {showOfficialSources && (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                      <th className="text-left py-3 px-4 font-semibold">Modelo</th>
                      <th className="text-left py-3 px-4 font-semibold">Tipo</th>
                      <th className="text-left py-3 px-4 font-semibold">Documentação Oficial</th>
                      <th className="text-left py-3 px-4 font-semibold">Verificado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {officialSources.map((source, index) => (
                      <tr key={index} className="border-b border-gray-200">
                        <td className="py-3 px-4 font-medium text-gray-900">{source.model}</td>
                        <td className="py-3 px-4 text-gray-600">{source.type}</td>
                        <td className="py-3 px-4">
                          <a 
                            href={`https://${source.documentation}`} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-700 underline flex items-center gap-1"
                          >
                            {source.documentation}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </td>
                        <td className="py-3 px-4">
                          {source.verified && <CheckCircle className="h-5 w-5 text-green-500" />}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-16 sm:py-24 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-6">
                🚀 PROMPTS MAIS INTELIGENTES, MELHORES RESULTADOS
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Otimize a Saída de IA<br />
                <span className="text-blue-600">com Precisão</span>
              </h2>

              <div className="space-y-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm flex-shrink-0">
                      <span className="text-lg">{benefit.icon}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{benefit.title}</h3>
                      {benefit.description && (
                        <p className="text-gray-600 text-sm">{benefit.description}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Star className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Prompt Otimizado</h3>
                  <p className="text-sm text-gray-600">Para ChatGPT</p>
                </div>
              </div>

              <div className="bg-gray-900 rounded-lg p-4 text-green-400 font-mono text-sm mb-4">
                <div className="text-gray-500 mb-2">// Estrutura JSON otimizada</div>
                <div>{"{"}</div>
                <div className="ml-4">"instructions": "Act as expert...",</div>
                <div className="ml-4">"input": "Create marketing copy...",</div>
                <div className="ml-4">"output_format": "Structured..."</div>
                <div>{"}"}</div>
              </div>

              <p className="text-sm text-gray-600 italic">
                "Agora posso ter capacidades de marketing digital com 15+ anos de 
                experiência, criando campanhas que realmente convertem e funcionam 
                na primeira tentativa. A diferença é impressionante e conseguimos 
                resultados em minutos ao invés de experimentação."
              </p>

              <div className="flex items-center gap-2 mt-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="text-sm text-gray-600">Sara Martins</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="py-16 sm:py-24 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-5xl font-bold mb-6">
            Pronto para criar prompts<br />
            <span className="text-yellow-300">profissionais?</span>
          </h2>
          
          <p className="text-xl mb-8 text-blue-100">
            Transforme a sua forma de trabalhar com IA usando prompts otimizados e 
            documentação oficial verificada
          </p>

          <button
            onClick={onStartOptimizer}
            className="px-12 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 text-lg"
          >
            Começar Gratuitamente
          </button>

          <p className="text-sm text-blue-200 mt-4">
            Sem registo necessário • Sem cartão de crédito • Resultados imediatos
          </p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;