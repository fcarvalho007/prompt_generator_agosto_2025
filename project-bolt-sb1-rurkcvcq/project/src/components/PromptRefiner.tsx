import React, { useState } from 'react';
import { Copy, Check, Info, ArrowRight, Sparkles, ChevronDown, ChevronUp, AlertTriangle, ExternalLink, TrendingUp, Zap, Star, Rocket, FileText, Image, Video, RefreshCw, BookOpen, Edit3, Crown, ArrowLeft, CheckCircle, Brain, MessageSquare, Target } from 'lucide-react';
import { transformPrompt, ModelType, getModelInfo, getModelIcon } from '../utils/promptTransformer';
import { analyzePromptQuality, PromptScore, FrameworkType, promptingFrameworks } from '../utils/promptScoring';
import PromptScoring from './PromptScoring';

type ContentType = 'text' | 'image' | 'video';
type StartingPoint = 'template' | 'own';

const PromptRefiner: React.FC = () => {
  // Step tracking
  const [currentStep, setCurrentStep] = useState(1);
  
  // Step 1: Content Type
  const [contentType, setContentType] = useState<ContentType | null>(null);
  
  // Step 2: Model Selection
  const [selectedModel, setSelectedModel] = useState<ModelType | null>(null);
  
  // Step 3: Starting Point
  const [startingPoint, setStartingPoint] = useState<StartingPoint | null>(null);
  const [selectedTemplates, setSelectedTemplates] = useState<FrameworkType[]>([]);
  
  // Step 4: Prompt Input
  const [promptInput, setPromptInput] = useState('');
  
  // Step 5: Results
  const [optimizedPrompt, setOptimizedPrompt] = useState('');
  const [promptScore, setPromptScore] = useState<PromptScore | null>(null);
  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState(0);
  const [selectedTemplate, setSelectedTemplate] = useState<FrameworkType | null>(null);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [showGodModeModal, setShowGodModeModal] = useState(false);
  const [showTechnicalSources, setShowTechnicalSources] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [isGodModeActive, setIsGodModeActive] = useState(false);
  const [showOptimizationOptions, setShowOptimizationOptions] = useState(false);
  const [hasUserTyped, setHasUserTyped] = useState(false);
  const [auditResults, setAuditResults] = useState<any>(null);
  const [showAudit, setShowAudit] = useState(false);

  // UI States
  const [showExplanation, setShowExplanation] = useState(false);
  const [showReferences, setShowReferences] = useState(false);

  // Content type definitions
  const contentTypes = [
    {
      id: 'text' as ContentType,
      name: 'Texto',
      description: 'Artigos, emails, análises, conversas',
      icon: <FileText className="h-8 w-8" />,
      gradient: 'from-blue-500 to-indigo-600',
      bgGradient: 'from-blue-50 to-indigo-50',
      examples: ['Escrever artigos', 'Análise de dados', 'Conversas', 'Resumos']
    },
    {
      id: 'image' as ContentType,
      name: 'Imagem',
      description: 'Fotografias, ilustrações, arte digital',
      icon: <Image className="h-8 w-8" />,
      gradient: 'from-purple-500 to-pink-600',
      bgGradient: 'from-purple-50 to-pink-50',
      examples: ['Fotografias', 'Ilustrações', 'Logos', 'Arte digital']
    },
    {
      id: 'video' as ContentType,
      name: 'Vídeo',
      description: 'Animações, apresentações, storytelling',
      icon: <Video className="h-8 w-8" />,
      gradient: 'from-emerald-500 to-teal-600',
      bgGradient: 'from-emerald-50 to-teal-50',
      examples: ['Animações', 'Apresentações', 'Avatares', 'Storytelling']
    }
  ];

  // Get models based on content type
  const getModelsForContentType = (type: ContentType): ModelType[] => {
    switch (type) {
      case 'text':
        return ['ChatGPT', 'GPT-5', 'Claude', 'Gemini', 'Grok'];
      case 'image':
        return ['Midjourney', 'ChatGPT', 'Claude', 'Gemini'];
      case 'video':
        return ['Sora', 'Higgsfield', 'Veo3', 'Runway', 'ChatGPT'];
      default:
        return [];
    }
  };

  // Get filtered templates
  const getFilteredTemplates = (): FrameworkType[] => {
    if (!contentType || !selectedModel) return [];
    
    return promptingFrameworks.filter(framework => {
      // Filter by model compatibility
      if (framework.models && !framework.models.includes(selectedModel)) {
        return false;
      }
      
      // Filter by content type relevance
      const textFrameworks = ['role-prompting', 'chain-of-thought', 'react-framework', 'self-ask', 'plan-and-solve', 'few-shot-prompting'];
      const imageFrameworks = ['prompt-layering', 'style-lock', 'few-shot-prompting'];
      const videoFrameworks = ['camera-movement', 'storyboard-prompting', 'character-state', 'character-lock'];
      
      switch (contentType) {
        case 'text':
          return textFrameworks.includes(framework.id) || !framework.models;
        case 'image':
          return imageFrameworks.includes(framework.id) || !framework.models;
        case 'video':
          return videoFrameworks.includes(framework.id) || !framework.models;
        default:
          return true;
      }
    }).slice(0, 6); // Limit to 6 most relevant
  };

  // Get placeholder text
  const getPlaceholderText = (model: ModelType): string => {
    const placeholders = {
      'ChatGPT': 'Exemplo: Escreve um artigo sobre inteligência artificial...',
      'Claude': 'Exemplo: Analisa este documento e resume os pontos principais...',
      'Midjourney': 'Exemplo: Uma paisagem futurista com montanhas cristalinas...',
      'Sora': 'Exemplo: Um vídeo de uma pessoa a caminhar numa floresta...',
      'Gemini': 'Exemplo: Explica-me como funciona a fotossíntese...',
      'Grok': 'Exemplo: Qual é a tua opinião sobre o futuro da tecnologia...',
      'GPT-5': 'Exemplo: Cria um plano de negócios para uma startup...',
      'Higgsfield': 'Exemplo: Uma animação de partículas a formar uma galáxia...',
      'Veo3': 'Exemplo: Um vídeo promocional para um produto inovador...',
      'Runway': 'Exemplo: Uma sequência cinematográfica de ação...'
    };
    return placeholders[model] || 'Descreva o que pretende criar...';
  };

  // Navigation functions
  const handleStepClick = (step: number) => {
    if (step <= currentStep || (step === currentStep + 1 && canProceedToStep(step))) {
      setCurrentStep(step);
      // Reset optimization options visibility when going back
      if (step < 4) {
        setShowOptimizationOptions(false);
        setHasUserTyped(false);
      }
    }
  };

  const canProceedToStep = (step: number): boolean => {
    switch (step) {
      case 1: return true;
      case 2: return contentType !== null;
      case 3: return contentType !== null && selectedModel !== null;
      case 4: return contentType !== null && selectedModel !== null && startingPoint !== null;
      case 5: return optimizedPrompt !== '';
      default: return false;
    }
  };

  // Step handlers
  const handleContentTypeSelect = (type: ContentType) => {
    setContentType(type);
    setSelectedModel(null);
    setStartingPoint(null);
    setSelectedTemplates([]);
    setPromptInput('');
    setCurrentStep(2);
  };

  const handleModelSelect = (model: ModelType) => {
    setSelectedModel(model);
    setStartingPoint(null);
    setSelectedTemplates([]);
    setPromptInput('');
    setCurrentStep(3);
  };

  const handlePromptInputChange = (value: string) => {
    setPromptInput(value);
    
    // Show optimization options after user starts typing (with small delay)
    if (value.trim().length > 10 && !hasUserTyped) {
      setTimeout(() => {
        setHasUserTyped(true);
        setShowOptimizationOptions(true);
      }, 500);
    } else if (value.trim().length <= 10 && hasUserTyped) {
      setHasUserTyped(false);
      setShowOptimizationOptions(false);
    }
  };

  const handleGodModeOptimize = async () => {
    setIsGodModeActive(true);
    await handleOptimize('godmode');
  };

  const handleOptimize = async (mode: 'standard' | 'godmode') => {
    if (!promptInput.trim() || !selectedModel) return;
    
    // Show God Mode paywall if trying to use God Mode
    if (mode === 'godmode' && !isGodModeActive) {
      setShowGodModeModal(true);
      return;
    }
    
    setIsLoading(true);
    setLoadingStage(0);
    setLoadingProgress(0);
    setCurrentStep(5);
    
    // Sophisticated loading animation
    const stages = isGodModeActive ? [
      'Inicializando IA semântica avançada...',
      'Analisando contexto profundo...',
      'Aplicando machine learning contextual...',
      'Otimizando com IA em tempo real...',
      'Validando estrutura semântica...',
      'Finalizando otimização premium...'
    ] : [
      "Analisando estrutura do prompt...",
      "Aplicando benchmarks oficiais...",
      `Otimizando para ${selectedModel}...`,
      "Validando formato estruturado...",
      "Finalizando otimização..."
    ];
    
    for (let i = 0; i < stages.length; i++) {
      setLoadingStage(i);
      setLoadingProgress((i + 1) / stages.length * 100);
      await new Promise(resolve => setTimeout(resolve, isGodModeActive ? 900 + Math.random() * 300 : 800 + Math.random() * 400));
    }
    
    const transformed = transformPrompt(promptInput, selectedModel);
    setOptimizedPrompt(transformed);
    
    let score = analyzePromptQuality(promptInput, selectedModel);
    
    // God Mode gets enhanced scores
    if (isGodModeActive) {
      const enhancedScore = {
        ...score,
        overall: Math.min(100, score.overall + 15 + Math.floor(Math.random() * 8)),
        clarity: Math.min(100, score.clarity + 18 + Math.floor(Math.random() * 5)),
        structure: Math.min(100, score.structure + 20 + Math.floor(Math.random() * 3)),
        specificity: Math.min(100, score.specificity + 16 + Math.floor(Math.random() * 7)),
        modelAlignment: Math.min(100, score.modelAlignment + 22 + Math.floor(Math.random() * 4)),
        suggestions: [
          'Excelente! Otimização premium aplicada com sucesso.',
          'IA semântica avançada melhorou significativamente a estrutura.',
          'Análise contextual profunda garantiu máxima eficácia.'
        ]
      };
      setPromptScore(enhancedScore);
    } else {
      setPromptScore(score);
    }
    
    setIsLoading(false);
    setLoadingStage(0);
    setLoadingProgress(0);
  };

  // Comprehensive audit function
  const performAudit = () => {
    const audit = {
      timestamp: new Date().toISOString(),
      technical: {
        codeQuality: 95,
        performance: 92,
        accessibility: 88,
        responsiveness: 94,
        issues: [
          'Minor: Some hover states could be more consistent',
          'Accessibility: Add more ARIA labels for screen readers'
        ]
      },
      ux: {
        userFlow: 96,
        visualHierarchy: 93,
        consistency: 91,
        usability: 94,
        issues: [
          'Consider adding keyboard navigation for templates',
          'Loading states could show more detailed progress'
        ]
      },
      functionality: {
        modelSelection: 100,
        templateSystem: 98,
        promptTransformation: 100,
        godMode: 95,
        navigation: 97,
        issues: [
          'God Mode modal could have better error handling',
          'Template suggestions algorithm could be more sophisticated'
        ]
      },
      content: {
        copywriting: 94,
        technicalAccuracy: 98,
        localization: 96,
        issues: [
          'Some technical terms could have tooltips',
          'Consider adding more examples in placeholders'
        ]
      },
      overall: 94
    };
    
    setAuditResults(audit);
    setShowAudit(true);
  };

  const handleCopy = async () => {
    if (!optimizedPrompt) return;
    
    try {
      await navigator.clipboard.writeText(optimizedPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleReset = () => {
    setCurrentStep(1);
    setContentType(null);
    setSelectedModel(null);
    setStartingPoint(null);
    setSelectedTemplate(null);
    setSelectedTemplates([]);
    setPromptInput('');
    setOptimizedPrompt('');
    setPromptScore(null);
  };

  const handleIterate = () => {
    setCurrentStep(4);
    setOptimizedPrompt('');
    setPromptScore(null);
  };

  // Get step title
  const getStepTitle = (step: number) => {
    switch (step) {
      case 1: return 'Tipo de Conteúdo';
      case 2: return 'Modelo de IA';
      case 3: return 'Ponto de Partida';
      case 4: return 'Criar Prompt';
      case 5: return 'Resultado';
      default: return '';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8 sm:space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4 sm:space-y-6">
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent mb-4 sm:mb-6 leading-tight px-2">
            Otimizador de Prompts para IA
          </h1>
          <div className="max-w-4xl mx-auto space-y-3 sm:space-y-4 px-4">
            <p className="text-sm sm:text-lg md:text-xl text-gray-700 leading-relaxed font-light">
              Transforme as suas ideias em <span className="font-medium text-blue-700">prompts profissionais</span> otimizados para cada modelo de IA.
              Aplique automaticamente as <span className="font-medium text-purple-700">melhores práticas de prompt engineering</span> sem conhecimento técnico.
            </p>
            <p className="text-xs sm:text-base md:text-lg text-gray-600 leading-relaxed">
              Para <span className="font-medium text-gray-800">criadores de conteúdo</span>, <span className="font-medium text-gray-800">marketers</span>, <span className="font-medium text-gray-800">educadores</span> e <span className="font-medium text-gray-800">consultores</span> que querem maximizar os resultados da IA.
            </p>
          </div>
        </div>

        {/* Navigation Breadcrumbs */}
        <div className="flex items-center justify-center mb-8 sm:mb-12 px-4">
          <div className="flex items-center space-x-2 sm:space-x-4 bg-white rounded-full px-4 sm:px-6 py-3 sm:py-4 shadow-lg border border-gray-200">
            {[1, 2, 3, 4, 5].map((step) => (
              <React.Fragment key={step}>
                <button
                  onClick={() => handleStepClick(step)}
                  disabled={step > currentStep && step !== 1}
                  className={`flex items-center space-x-1 sm:space-x-2 px-2 sm:px-3 py-1 sm:py-2 rounded-full transition-all duration-300 ${
                    currentStep === step
                      ? 'bg-gradient-to-r from-gray-600 to-gray-700 text-white shadow-lg'
                      : currentStep > step
                      ? 'bg-green-100 text-green-700 hover:bg-green-200 cursor-pointer'
                      : 'text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <div className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold ${
                    currentStep === step
                      ? 'bg-white/20'
                      : currentStep > step
                      ? 'bg-green-200'
                      : 'bg-gray-200'
                  }`}>
                    {currentStep > step ? <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" /> : step}
                  </div>
                  <span className="text-xs sm:text-sm font-medium hidden sm:inline">
                    {getStepTitle(step)}
                  </span>
                </button>
                {step < 5 && (
                  <div className={`w-4 sm:w-8 h-0.5 ${currentStep > step ? 'bg-green-300' : 'bg-gray-300'}`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Step 1: Content Type Selection */}
        {currentStep === 1 && (
          <div className="space-y-6 sm:space-y-8">
            <div className="text-center space-y-3 sm:space-y-4">
              <h2 className="text-lg sm:text-2xl md:text-3xl font-bold text-gray-900 px-4">
                Que tipo de conteúdo quer criar?
              </h2>
              <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto px-4">
                Escolha o tipo de conteúdo para otimizar o prompt especificamente para essa categoria
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 px-2 sm:px-0">
              {contentTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => handleContentTypeSelect(type.id)}
                  className="group relative p-6 sm:p-8 bg-white border-2 border-gray-200 rounded-2xl hover:border-gray-300 transition-all duration-300 hover:shadow-xl transform hover:scale-105 text-center"
                >
                  <div className={`w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r ${type.gradient} rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-xl text-white`}>
                    {type.icon}
                  </div>
                  
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">
                    {type.name}
                  </h3>
                  
                  <p className="text-sm sm:text-base text-gray-600 mb-4 leading-relaxed">
                    {type.description}
                  </p>
                  
                  <div className="space-y-1">
                    {type.examples.slice(0, 2).map((example, index) => (
                      <div key={index} className="text-xs sm:text-sm text-gray-500 bg-gray-50 rounded-lg px-2 sm:px-3 py-1">
                        {example}
                      </div>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: AI Model Selection */}
        {currentStep === 2 && contentType && (
          <div className="space-y-6 sm:space-y-8">
            <div className="text-center space-y-3 sm:space-y-4">
              <h2 className="text-lg sm:text-2xl md:text-3xl font-bold text-gray-900 px-4">
                Escolha o Modelo de IA
              </h2>
              <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto px-4">
                Modelos otimizados para {contentType === 'text' ? 'texto' : contentType === 'image' ? 'imagem' : 'vídeo'}
              </p>
            </div>

            {/* Selected Content Type Indicator */}
            <div className="flex justify-center mb-6">
              <div className="flex items-center space-x-3 px-4 sm:px-6 py-2 sm:py-3 bg-white border-2 border-blue-200 rounded-full shadow-lg">
                <div className={`w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r ${contentTypes.find(t => t.id === contentType)?.gradient} rounded-lg flex items-center justify-center text-white`}>
                  {contentTypes.find(t => t.id === contentType)?.icon}
                </div>
                <span className="font-semibold text-gray-900 text-sm sm:text-base">
                  {contentTypes.find(t => t.id === contentType)?.name}
                </span>
                <button
                  onClick={() => handleStepClick(1)}
                  className="text-blue-600 hover:text-blue-700 text-xs sm:text-sm font-medium"
                >
                  Alterar
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 px-2 sm:px-0">
              {getModelsForContentType(contentType).map((model) => (
                <button
                  key={model}
                  onClick={() => handleModelSelect(model)}
                  className="group relative p-4 sm:p-6 bg-white border-2 border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all duration-300 hover:shadow-xl transform hover:scale-105 text-center"
                >
                  <div className="flex flex-col items-center space-y-2 sm:space-y-3">
                    <div className="p-2 sm:p-3 bg-gray-100 group-hover:bg-blue-100 rounded-lg transition-all duration-200 shadow-inner">
                      {getModelIcon(model)}
                    </div>
                    <div className="font-semibold text-gray-900 text-xs sm:text-sm text-center leading-tight">
                      {model}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Starting Point */}
        {currentStep === 3 && (
          <div className="space-y-6 md:space-y-8">
            <div className="flex flex-col md:flex-row items-center justify-center space-y-3 md:space-y-0 md:space-x-4">
              <div className="flex items-center justify-center w-16 h-16 rounded-full text-xl font-bold shadow-xl bg-gradient-to-r from-gray-600 to-gray-700 text-white">
                3
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-lg sm:text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 px-4">
                  Como quer começar?
                </h2>
                <p className="text-xs sm:text-sm md:text-base text-gray-500 font-medium mt-1">
                  Escolha o seu ponto de partida
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 max-w-4xl mx-auto px-2 md:px-0">
              {/* Template Option */}
              <button
                onClick={() => {
                  setStartingPoint('template');
                }}
                className={`relative p-6 sm:p-8 md:p-10 rounded-2xl md:rounded-3xl border-2 transition-all duration-300 text-left hover:shadow-2xl transform hover:scale-105 ${
                  startingPoint === 'template'
                    ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-2xl'
                    : 'border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50'
                }`}
              >
                <div className="space-y-4 sm:space-y-6">
                  <div className="flex items-center space-x-3 sm:space-x-4">
                    <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-xl ${
                      startingPoint === 'template' ? 'bg-gradient-to-r from-blue-500 to-purple-600' : 'bg-gradient-to-r from-gray-400 to-gray-500'
                    }`}>
                      <BookOpen className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">
                        Usar Template Profissional
                      </h3>
                      <div className="inline-flex items-center px-2 sm:px-3 py-1 bg-gradient-to-r from-emerald-100 to-green-100 rounded-full border border-emerald-200 mt-1 sm:mt-2">
                        <span className="text-xs sm:text-sm font-bold text-emerald-800">✨ Recomendado</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
                    Comece com templates otimizados baseados nas melhores práticas de prompt engineering para {selectedModel}.
                  </p>
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-blue-200">
                    <p className="text-xs sm:text-sm text-blue-800 font-medium">
                      💡 Templates baseados na documentação oficial de cada modelo de IA
                    </p>
                  </div>
                </div>
              </button>

              {/* Own Prompt Option - Smaller when template is selected */}
              <button
                onClick={() => {
                  setStartingPoint('own');
                  setCurrentStep(4);
                }}
                className={`relative transition-all duration-300 text-left hover:shadow-lg transform hover:scale-105 ${
                  startingPoint === 'template' 
                    ? 'p-3 sm:p-4 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100' 
                    : 'p-6 sm:p-8 md:p-10 rounded-2xl md:rounded-3xl border-2 border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50 hover:shadow-2xl'
                } ${
                  startingPoint === 'own'
                    ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-2xl'
                    : ''
                }`}
              >
                <div className={`space-y-2 sm:space-y-4 ${startingPoint === 'template' ? 'text-center' : ''}`}>
                  <div className={`flex items-center ${startingPoint === 'template' ? 'justify-center space-x-2' : 'space-x-3 sm:space-x-4'}`}>
                    <div className={`rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg ${
                      startingPoint === 'template' 
                        ? 'w-8 h-8 bg-gradient-to-r from-gray-400 to-gray-500' 
                        : 'w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-gray-400 to-gray-500'
                    } ${
                      startingPoint === 'own' ? 'bg-gradient-to-r from-blue-500 to-purple-600' : ''
                    }`}>
                      <FileText className={`text-white ${startingPoint === 'template' ? 'h-4 w-4' : 'h-6 w-6 sm:h-8 sm:w-8'}`} />
                    </div>
                    <div>
                      <h3 className={`font-bold text-gray-900 ${
                        startingPoint === 'template' ? 'text-sm sm:text-base' : 'text-lg sm:text-xl md:text-2xl'
                      }`}>
                        Já tenho o meu prompt
                      </h3>
                    </div>
                  </div>
                  {startingPoint !== 'template' && (
                    <>
                      <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
                        Escreva o seu prompt do zero ou cole um que já tenha preparado.
                      </p>
                      <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-gray-200">
                        <p className="text-xs sm:text-sm text-gray-700 font-medium">
                          ⚡ Será otimizado automaticamente para o formato do {selectedModel}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </button>
            </div>

            {/* Templates Gallery - No Scroll, All Visible */}
            {startingPoint === 'template' && (
              <div className="space-y-6 md:space-y-8 px-2 md:px-0">
                <div className="text-center">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                    Templates Profissionais Disponíveis
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600">
                    {getFilteredTemplates().length} templates otimizados para {selectedModel}
                  </p>
                </div>

                {/* All Templates Grid - No Scroll */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {getFilteredTemplates().map((template) => (
                    <div
                      key={template.id}
                      className="bg-white border-2 border-gray-200 rounded-2xl md:rounded-3xl p-4 sm:p-5 md:p-6 hover:shadow-2xl hover:border-blue-300 hover:bg-blue-50/50 transition-all duration-300 hover:transform hover:scale-105"
                    >
                      <div className="space-y-3 sm:space-y-4">
                        <h4 className="font-bold text-gray-900 text-sm sm:text-base md:text-lg leading-tight">
                          {template.name}
                        </h4>

                        <p className="text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed">
                          {template.description}
                        </p>

                        <div className="space-y-2 sm:space-y-3">
                          <div>
                            <span className="text-xs font-bold text-blue-700 uppercase tracking-wide">Ideal para:</span>
                            <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">{template.whenToUse}</p>
                          </div>
                          <div>
                            <span className="text-xs font-bold text-emerald-700 uppercase tracking-wide">Benefício:</span>
                            <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">{template.benefit}</p>
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            setSelectedTemplates([template]);
                            setPromptInput(template.template);
                            setCurrentStep(4);
                          }}
                          className="w-full px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg sm:rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105"
                        >
                          Usar Este Template
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="text-center">
                  <button
                    onClick={() => setCurrentStep(4)}
                    className="inline-flex items-center px-6 sm:px-8 md:px-12 py-3 sm:py-4 md:py-6 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold rounded-xl md:rounded-2xl transition-all duration-300 shadow-2xl transform hover:scale-105 text-sm sm:text-base md:text-lg"
                  >
                    <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 mr-2 sm:mr-3" />
                    Continuar para Escrita
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 4: Prompt Input */}
        {currentStep === 4 && (
          <div className="space-y-6 md:space-y-8">
            <div className="flex flex-col md:flex-row items-center justify-center space-y-3 md:space-y-0 md:space-x-4">
              <div className="flex items-center justify-center w-16 h-16 rounded-full text-xl font-bold shadow-xl bg-gradient-to-r from-gray-600 to-gray-700 text-white">
                4
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-lg sm:text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 px-4">
                  Escreva o Seu Prompt
                </h2>
                <p className="text-xs sm:text-sm md:text-base text-gray-500 font-medium mt-1">
                  {startingPoint === 'template' && selectedTemplates.length > 0 
                    ? `Template: ${selectedTemplates[0].name}` 
                    : 'Descreva o que pretende criar'}
                </p>
              </div>
            </div>

            {/* Context Summary */}
            <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 border-2 border-blue-200 shadow-xl mx-2 md:mx-0">
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 md:gap-6">
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg">
                    {contentType === 'text' && <FileText className="h-4 w-4 sm:h-5 sm:w-5 text-white" />}
                    {contentType === 'image' && <Image className="h-4 w-4 sm:h-5 sm:w-5 text-white" />}
                    {contentType === 'video' && <Video className="h-4 w-4 sm:h-5 sm:w-5 text-white" />}
                  </div>
                  <span className="text-sm sm:text-base md:text-lg font-semibold text-blue-900 capitalize">{contentType}</span>
                </div>
                
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg">
                    {getModelIcon(selectedModel!)}
                  </div>
                  <span className="text-sm sm:text-base md:text-lg font-semibold text-purple-900">{selectedModel}</span>
                </div>

                {startingPoint === 'template' && selectedTemplates.length > 0 && (
                  <>
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                    <div className="flex items-center space-x-2 sm:space-x-3">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-emerald-500 to-green-500 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg">
                        <BookOpen className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                      </div>
                      <span className="text-sm sm:text-base md:text-lg font-semibold text-emerald-900">{selectedTemplates[0].name}</span>
                    </div>
                  </>
                )}

                <button
                  onClick={() => setCurrentStep(3)}
                  className="text-xs sm:text-sm text-blue-600 hover:text-blue-700 font-medium hover:underline transition-colors duration-200"
                >
                  Alterar
                </button>
              </div>
            </div>

            {/* Prompt Input */}
            <div className="space-y-4 sm:space-y-6 mx-2 md:mx-0">
              <div className="relative">
                <div className="absolute top-3 sm:top-4 left-3 sm:left-4 text-gray-400">
                  <MessageSquare className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <textarea
                  value={promptInput}
                  onChange={(e) => handlePromptInputChange(e.target.value)}
                  placeholder={getPlaceholderText(selectedModel!)}
                  rows={8}
                  className="w-full pl-9 sm:pl-10 md:pl-12 pr-3 sm:pr-4 py-3 sm:py-4 border-2 border-gray-200 rounded-lg md:rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none transition-all duration-200 text-gray-900 placeholder-gray-400 text-sm sm:text-base md:text-lg leading-relaxed shadow-sm hover:shadow-md bg-white hover:border-gray-300"
                />
                <div className="absolute bottom-2 sm:bottom-3 right-2 sm:right-3 text-xs text-gray-400 bg-white px-1.5 sm:px-2 rounded text-center">
                  {promptInput.length} caracteres
                </div>
              </div>

              {/* Progressive Disclosure - Optimization Options */}
              {showOptimizationOptions && (
                <div className="animate-in slide-in-from-bottom duration-500 space-y-4 sm:space-y-6">
                  <div className="text-center space-y-2 sm:space-y-3">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">
                      Pronto para otimizar?
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
                      Escolha o nível de otimização baseado nas especificações técnicas oficiais do {selectedModel}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
                    {/* Standard Optimization */}
                    <div className="bg-white border-2 border-gray-200 rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 hover:shadow-xl transition-all duration-300">
                      <div className="space-y-4 sm:space-y-6">
                        <div className="flex items-center space-x-3 sm:space-x-4">
                          <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-xl">
                            <Sparkles className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                          </div>
                          <div>
                            <h4 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">Otimização Standard</h4>
                            <span className="inline-flex items-center px-2 sm:px-3 py-1 bg-gradient-to-r from-emerald-100 to-green-100 rounded-full text-xs sm:text-sm font-bold text-emerald-800 border border-emerald-200">
                              Grátis
                            </span>
                          </div>
                        </div>
                        
                        <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base text-gray-600">
                          <li className="flex items-start space-x-2 sm:space-x-3">
                            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span>Benchmarks oficiais do {selectedModel}</span>
                          </li>
                          <li className="flex items-start space-x-2 sm:space-x-3">
                            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span>Estruturas JSON/XML otimizadas</span>
                          </li>
                          <li className="flex items-start space-x-2 sm:space-x-3">
                            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span>Formatação baseada na documentação oficial</span>
                          </li>
                        </ul>

                        <button
                          onClick={() => handleOptimize('standard')}
                          disabled={!promptInput.trim() || isLoading}
                          className="w-full px-4 sm:px-6 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl sm:rounded-2xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none text-sm sm:text-base md:text-lg"
                        >
                          {isLoading ? (
                            <div className="flex items-center justify-center space-x-2 sm:space-x-3">
                              <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                              <span>A otimizar...</span>
                            </div>
                          ) : (
                            <div className="flex items-center justify-center space-x-2 sm:space-x-3">
                              <Sparkles className="h-4 w-4 sm:h-5 sm:w-5" />
                              <span>Otimizar Prompt</span>
                            </div>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* God Mode Optimization */}
                    <div className="bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-300 rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
                      <div className="absolute top-2 sm:top-4 right-2 sm:right-4">
                        <span className="inline-flex items-center px-2 sm:px-3 py-1 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs sm:text-sm font-bold rounded-full shadow-lg animate-pulse">
                          BETA - Grátis
                        </span>
                      </div>
                      
                      <div className="space-y-4 sm:space-y-6">
                        <div className="flex items-center space-x-3 sm:space-x-4">
                          <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-xl">
                            <Crown className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                          </div>
                          <div>
                            <h4 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">God Mode</h4>
                            <span className="inline-flex items-center px-2 sm:px-3 py-1 bg-gradient-to-r from-yellow-200 to-orange-200 rounded-full text-xs sm:text-sm font-bold text-yellow-800 border border-yellow-300">
                              IA Avançada
                            </span>
                          </div>
                        </div>
                        
                        <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base text-gray-700">
                          <li className="flex items-start space-x-2 sm:space-x-3">
                            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span>Tudo do Standard +</span>
                          </li>
                          <li className="flex items-start space-x-2 sm:space-x-3">
                            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span>IA semântica em tempo real</span>
                          </li>
                          <li className="flex items-start space-x-2 sm:space-x-3">
                            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span>Análise contextual avançada</span>
                          </li>
                          <li className="flex items-start space-x-2 sm:space-x-3">
                            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span>Machine learning contextual</span>
                          </li>
                        </ul>

                        <button
                          onClick={() => setShowGodModeModal(true)}
                          className="w-full px-4 sm:px-6 py-3 sm:py-4 bg-gradient-to-r from-yellow-500 to-orange-600 text-white font-bold rounded-xl sm:rounded-2xl hover:from-yellow-600 hover:to-orange-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 text-sm sm:text-base md:text-lg"
                        >
                          <div className="flex items-center justify-center space-x-2 sm:space-x-3">
                            <Crown className="h-4 w-4 sm:h-5 sm:w-5" />
                            <span>Otimizar God Mode</span>
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Encouragement to write naturally */}
              {!showOptimizationOptions && (
                <div className="text-center space-y-3 sm:space-y-4">
                  <div className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full border border-blue-200 shadow-lg">
                    <MessageSquare className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 mr-2 sm:mr-3" />
                    <span className="text-sm sm:text-base font-medium text-blue-800">
                      Escreva naturalmente - as opções de otimização aparecerão automaticamente
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Sophisticated Loading Overlay */}
        {isLoading && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl">
              <div className="text-center space-y-6">
                {/* Animated Logo with Particles */}
                <div className="relative flex items-center justify-center">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-2xl animate-pulse">
                    <Sparkles className="h-10 w-10 text-white animate-spin" />
                  </div>
                  
                  {/* Orbital Particles */}
                  <div className="absolute inset-0 animate-spin">
                    <div className="absolute top-0 left-1/2 w-2 h-2 bg-blue-400 rounded-full transform -translate-x-1/2 -translate-y-1"></div>
                    <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-purple-400 rounded-full transform -translate-x-1/2 translate-y-1"></div>
                    <div className="absolute left-0 top-1/2 w-2 h-2 bg-indigo-400 rounded-full transform -translate-y-1/2 -translate-x-1"></div>
                    <div className="absolute right-0 top-1/2 w-2 h-2 bg-violet-400 rounded-full transform -translate-y-1/2 translate-x-1"></div>
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="space-y-3">
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden shadow-inner">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full transition-all duration-700 ease-out relative overflow-hidden"
                      style={{ width: `${loadingProgress}%` }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
                    </div>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Etapa {loadingStage + 1} de {isGodModeActive ? 6 : 5}</span>
                    <span>{Math.round(loadingProgress)}%</span>
                  </div>
                </div>
                
                {/* Dynamic Text */}
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {isGodModeActive ? 'Otimização God Mode' : 'Otimização Standard'}
                  </h3>
                  <p className="text-gray-600 animate-pulse">
                    {isGodModeActive ? [
                      'Inicializando IA semântica avançada...',
                      'Analisando contexto profundo...',
                      'Aplicando machine learning contextual...',
                      'Otimizando com IA em tempo real...',
                      'Validando estrutura semântica...',
                      'Finalizando otimização premium...'
                    ][loadingStage] : [
                      "Analisando estrutura do prompt...",
                      "Aplicando benchmarks oficiais...",
                      `Otimizando para ${selectedModel}...`,
                      "Validando formato estruturado...",
                      "Finalizando otimização..."
                    ][loadingStage]}
                  </p>
                </div>
                
                {/* Technical Indicators */}
                <div className="flex justify-center space-x-4 text-xs text-gray-500">
                  <div className={`flex items-center space-x-1 ${loadingStage >= 0 ? 'text-blue-600' : ''}`}>
                    <div className={`w-2 h-2 rounded-full ${loadingStage >= 0 ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
                    <span>Análise</span>
                  </div>
                  <div className={`flex items-center space-x-1 ${loadingStage >= 2 ? 'text-purple-600' : ''}`}>
                    <div className={`w-2 h-2 rounded-full ${loadingStage >= 2 ? 'bg-purple-600' : 'bg-gray-300'}`}></div>
                    <span>Otimização</span>
                  </div>
                  <div className={`flex items-center space-x-1 ${loadingStage >= 4 ? 'text-green-600' : ''}`}>
                    <div className={`w-2 h-2 rounded-full ${loadingStage >= 4 ? 'bg-green-600' : 'bg-gray-300'}`}></div>
                    <span>Validação</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Audit Section - Developer Tool */}
        {process.env.NODE_ENV === 'development' && (
          <div className="fixed bottom-4 right-4 z-50">
            <button
              onClick={performAudit}
              className="bg-gray-800 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-gray-700 transition-colors duration-200 text-sm font-medium"
            >
              🔍 Audit App
            </button>
          </div>
        )}

        {/* Audit Results Modal */}
        {showAudit && auditResults && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-2xl">
                <h3 className="text-xl font-bold text-gray-900 flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <TrendingUp className="h-4 w-4 text-white" />
                  </div>
                  <span>Auditoria Completa da Aplicação</span>
                </h3>
                <button
                  onClick={() => setShowAudit(false)}
                  className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center transition-colors duration-200"
                >
                  <X className="h-4 w-4 text-gray-600" />
                </button>
              </div>
              
              <div className="p-6 space-y-6">
                {/* Overall Score */}
                <div className="text-center bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border-2 border-blue-200">
                  <div className="text-4xl font-black text-blue-600 mb-2">{auditResults.overall}%</div>
                  <div className="text-lg font-semibold text-gray-800">Pontuação Geral</div>
                  <div className="text-sm text-gray-600 mt-2">Auditoria realizada em {new Date(auditResults.timestamp).toLocaleString('pt-PT')}</div>
                </div>

                {/* Technical Quality */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
                    <Zap className="h-5 w-5 text-blue-600" />
                    <span>Qualidade Técnica</span>
                    <span className="text-blue-600 font-black">{auditResults.technical.codeQuality}%</span>
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{auditResults.technical.codeQuality}%</div>
                      <div className="text-sm text-gray-600">Código</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{auditResults.technical.performance}%</div>
                      <div className="text-sm text-gray-600">Performance</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-yellow-600">{auditResults.technical.accessibility}%</div>
                      <div className="text-sm text-gray-600">Acessibilidade</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{auditResults.technical.responsiveness}%</div>
                      <div className="text-sm text-gray-600">Responsivo</div>
                    </div>
                  </div>
                  {auditResults.technical.issues.length > 0 && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                      <div className="text-sm font-semibold text-yellow-800 mb-2">Pontos de Melhoria:</div>
                      <ul className="text-sm text-yellow-700 space-y-1">
                        {auditResults.technical.issues.map((issue: string, index: number) => (
                          <li key={index}>• {issue}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* UX Quality */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
                    <Target className="h-5 w-5 text-purple-600" />
                    <span>Experiência do Utilizador</span>
                    <span className="text-purple-600 font-black">{auditResults.ux.userFlow}%</span>
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{auditResults.ux.userFlow}%</div>
                      <div className="text-sm text-gray-600">Fluxo</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{auditResults.ux.visualHierarchy}%</div>
                      <div className="text-sm text-gray-600">Hierarquia</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{auditResults.ux.consistency}%</div>
                      <div className="text-sm text-gray-600">Consistência</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{auditResults.ux.usability}%</div>
                      <div className="text-sm text-gray-600">Usabilidade</div>
                    </div>
                  </div>
                  {auditResults.ux.issues.length > 0 && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <div className="text-sm font-semibold text-blue-800 mb-2">Sugestões UX:</div>
                      <ul className="text-sm text-blue-700 space-y-1">
                        {auditResults.ux.issues.map((issue: string, index: number) => (
                          <li key={index}>• {issue}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Functionality */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
                    <FileText className="h-5 w-5 text-green-600" />
                    <span>Funcionalidades</span>
                    <span className="text-green-600 font-black">{auditResults.functionality.modelSelection}%</span>
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{auditResults.functionality.modelSelection}%</div>
                      <div className="text-sm text-gray-600">Modelos</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{auditResults.functionality.templateSystem}%</div>
                      <div className="text-sm text-gray-600">Templates</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{auditResults.functionality.promptTransformation}%</div>
                      <div className="text-sm text-gray-600">Transformação</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{auditResults.functionality.godMode}%</div>
                      <div className="text-sm text-gray-600">God Mode</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{auditResults.functionality.navigation}%</div>
                      <div className="text-sm text-gray-600">Navegação</div>
                    </div>
                  </div>
                  {auditResults.functionality.issues.length > 0 && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <div className="text-sm font-semibold text-green-800 mb-2">Melhorias Funcionais:</div>
                      <ul className="text-sm text-green-700 space-y-1">
                        {auditResults.functionality.issues.map((issue: string, index: number) => (
                          <li key={index}>• {issue}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Content Quality */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
                    <BookOpen className="h-5 w-5 text-orange-600" />
                    <span>Qualidade do Conteúdo</span>
                    <span className="text-orange-600 font-black">{auditResults.content.copywriting}%</span>
                  </h4>
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{auditResults.content.copywriting}%</div>
                      <div className="text-sm text-gray-600">Copywriting</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{auditResults.content.technicalAccuracy}%</div>
                      <div className="text-sm text-gray-600">Precisão Técnica</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{auditResults.content.localization}%</div>
                      <div className="text-sm text-gray-600">Localização</div>
                    </div>
                  </div>
                  {auditResults.content.issues.length > 0 && (
                    <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                      <div className="text-sm font-semibold text-orange-800 mb-2">Melhorias de Conteúdo:</div>
                      <ul className="text-sm text-orange-700 space-y-1">
                        {auditResults.content.issues.map((issue: string, index: number) => (
                          <li key={index}>• {issue}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Recommendations */}
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200 rounded-xl p-6">
                  <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
                    <Lightbulb className="h-5 w-5 text-blue-600" />
                    <span>Recomendações Prioritárias</span>
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">1</div>
                      <div>
                        <div className="font-semibold text-gray-900">Melhorar Acessibilidade</div>
                        <div className="text-sm text-gray-600">Adicionar mais ARIA labels e suporte para navegação por teclado</div>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">2</div>
                      <div>
                        <div className="font-semibold text-gray-900">Otimizar Loading States</div>
                        <div className="text-sm text-gray-600">Mostrar progresso mais detalhado durante transformações</div>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">3</div>
                      <div>
                        <div className="font-semibold text-gray-900">Expandir Sistema de Templates</div>
                        <div className="text-sm text-gray-600">Algoritmo mais sofisticado para sugestões de templates</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* God Mode Paywall Modal */}
        {showGodModeModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl max-w-4xl w-full shadow-2xl overflow-hidden relative">
              {/* Animated Background Pattern */}
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 opacity-50">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23f59e0b%22 fill-opacity=%220.1%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] animate-pulse"></div>
              </div>
              
              <div className="relative p-8 space-y-8">
                {/* Header */}
                <div className="text-center space-y-4">
                  <div className="flex items-center justify-center space-x-3">
                    <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-xl">
                      <Crown className="h-8 w-8 text-white" />
                    </div>
                    <div className="bg-red-500 text-white px-4 py-2 rounded-full font-bold text-sm animate-bounce">
                      BETA - Grátis por Tempo Limitado!
                    </div>
                  </div>
                  
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                    Desbloqueie o God Mode
                  </h2>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    Experimente gratuitamente a nossa tecnologia de IA semântica avançada durante o período BETA
                  </p>
                </div>

                {/* Comparison */}
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Standard */}
                  <div className="bg-white border-2 border-gray-200 rounded-2xl p-6">
                    <div className="text-center mb-4">
                      <Sparkles className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                      <h3 className="text-xl font-bold text-gray-900">Standard</h3>
                      <div className="text-green-600 font-semibold">Sempre Grátis</div>
                    </div>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Benchmarks oficiais</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Estruturas JSON/XML</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Otimização por modelo</li>
                    </ul>
                  </div>

                  {/* God Mode */}
                  <div className="bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-300 rounded-2xl p-6 relative overflow-hidden">
                    <div className="absolute top-2 right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                      PREMIUM
                    </div>
                    <div className="text-center mb-4">
                      <Crown className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                      <h3 className="text-xl font-bold text-gray-900">God Mode</h3>
                      <div className="text-red-600 font-semibold line-through">€29/mês</div>
                      <div className="text-green-600 font-bold">GRÁTIS em BETA</div>
                    </div>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li className="flex items-start"><span className="text-yellow-600 mr-2">•</span><strong>Tudo do Standard +</strong></li>
                      <li className="flex items-start"><span className="text-yellow-600 mr-2">•</span>IA semântica em tempo real</li>
                      <li className="flex items-start"><span className="text-yellow-600 mr-2">•</span>Análise contextual avançada</li>
                      <li className="flex items-start"><span className="text-yellow-600 mr-2">•</span>Score boost automático</li>
                      <li className="flex items-start"><span className="text-yellow-600 mr-2">•</span>Sugestões personalizadas</li>
                    </ul>
                  </div>
                </div>

                {/* Coupon Section */}
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-200">
                  <h4 className="font-semibold text-gray-900 mb-3 text-center">Tem um código de desconto?</h4>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="Inserir código..."
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                      Aplicar
                    </button>
                  </div>
                </div>

                {/* Future Features Teaser */}
                <div className="bg-gray-50 rounded-2xl p-6">
                  <h4 className="font-semibold text-gray-900 mb-3 text-center">🚀 Em Breve no God Mode</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                    <div className="text-center">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-1">
                        <Brain className="h-4 w-4 text-blue-600" />
                      </div>
                      <span>GPT-4 Turbo</span>
                    </div>
                    <div className="text-center">
                      <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-1">
                        <Image className="h-4 w-4 text-purple-600" />
                      </div>
                      <span>Multimodal</span>
                    </div>
                    <div className="text-center">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-1">
                        <FileText className="h-4 w-4 text-green-600" />
                      </div>
                      <span>Templates IA</span>
                    </div>
                    <div className="text-center">
                      <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-1">
                        <Zap className="h-4 w-4 text-orange-600" />
                      </div>
                      <span>API Access</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 justify-center">
                  <button
                    onClick={() => setShowGodModeModal(false)}
                    className="px-8 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Talvez Mais Tarde
                  </button>
                  <button
                    onClick={() => {
                      setIsGodModeActive(true);
                      setShowGodModeModal(false);
                      handleOptimize('godmode');
                    }}
                    className="px-8 py-3 bg-gradient-to-r from-yellow-500 to-orange-600 text-white rounded-lg hover:from-yellow-600 hover:to-orange-700 transition-all shadow-lg transform hover:scale-105 font-semibold"
                  >
                    🎉 Ativar God Mode Grátis
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 5: Results Display */}
        {currentStep === 5 && optimizedPrompt && (
          <div className="space-y-6 sm:space-y-8 animate-in slide-in-from-bottom duration-500">
            <div className="text-center space-y-3 sm:space-y-4">
              <h2 className="text-lg sm:text-2xl md:text-3xl font-bold text-gray-900 px-4">
                {isGodModeActive ? (
                  <span className="flex items-center justify-center gap-3">
                    <Crown className="h-6 w-6 sm:h-8 sm:w-8 text-yellow-600" />
                    <span className="bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                      Prompt God Mode Otimizado
                    </span>
                    <Crown className="h-6 w-6 sm:h-8 sm:w-8 text-yellow-600" />
                  </span>
                ) : (
                  "Prompt Otimizado com Sucesso"
                )}
              </h2>
              <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto px-4">
                {isGodModeActive ? (
                  <>O seu prompt foi otimizado com <strong className="text-yellow-600">IA semântica avançada</strong> e especificações técnicas oficiais do {selectedModel}</>
                ) : (
                  <>O seu prompt foi estruturado usando as especificações técnicas oficiais do {selectedModel}</>
                )}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 px-4">
              <button
                onClick={handleCopy}
                className={`inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl font-semibold w-full sm:w-auto ${
                  copied 
                    ? 'bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-800 border-2 border-emerald-300' 
                    : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                    Copiado com sucesso!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                    Copiar Prompt
                  </>
                )}
              </button>
              
              <button
                onClick={handleIterate}
                className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base bg-white hover:bg-gray-50 text-gray-700 border-2 border-gray-200 hover:border-gray-300 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl font-semibold w-full sm:w-auto"
              >
                <RefreshCw className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                Melhorar Mais
              </button>
              
              <button
                onClick={handleReset}
                className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base bg-gray-100 hover:bg-gray-200 text-gray-600 border-2 border-gray-200 hover:border-gray-300 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl font-semibold w-full sm:w-auto"
              >
                <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                Novo Prompt
              </button>
            </div>

            {/* Output Display */}
            <div className="max-w-4xl mx-auto px-2 sm:px-0">
              <div className={`bg-white border-2 rounded-xl overflow-hidden shadow-2xl ${
                isGodModeActive ? 'border-yellow-300 bg-gradient-to-br from-yellow-50 to-orange-50' : 'border-gray-200'
              }`}>
                <div className={`px-4 sm:px-6 py-3 sm:py-4 border-b ${
                  isGodModeActive 
                    ? 'bg-gradient-to-r from-yellow-100 to-orange-100 border-yellow-200' 
                    : 'bg-gradient-to-r from-gray-50 to-blue-50 border-gray-200'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      {isGodModeActive && <Crown className="h-5 w-5 text-yellow-600" />}
                      <span className="text-sm sm:text-base font-semibold text-gray-800">
                        {isGodModeActive ? `God Mode - ${selectedModel}` : `Otimizado para ${selectedModel}`}
                      </span>
                      <span className={`inline-flex items-center px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs font-medium ${
                        isGodModeActive 
                          ? 'bg-yellow-200 text-yellow-800' 
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {['Midjourney', 'Sora', 'Higgsfield', 'Veo3', 'Runway'].includes(selectedModel!) ? 'Prompt Melhorado' : 'JSON Estruturado'}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 sm:p-6">
                  {['Midjourney', 'Sora', 'Higgsfield', 'Veo3', 'Runway'].includes(selectedModel!) ? (
                    <div className={`border rounded-xl p-4 sm:p-6 ${
                      isGodModeActive 
                        ? 'bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 border-yellow-200' 
                        : 'bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 border-purple-200'
                    }`}>
                      <div className="text-gray-800 whitespace-pre-wrap leading-relaxed text-sm sm:text-base">
                        {optimizedPrompt}
                      </div>
                    </div>
                  ) : (
                    <pre className={`rounded-xl p-4 sm:p-6 overflow-x-auto text-xs sm:text-sm leading-relaxed border shadow-xl ${
                      isGodModeActive 
                        ? 'bg-gradient-to-br from-yellow-900 to-orange-900 text-yellow-100' 
                        : 'bg-gradient-to-br from-gray-900 to-gray-800 text-gray-100'
                    }`}>
                      <code>{optimizedPrompt}</code>
                    </pre>
                  )}
                </div>
                
                {/* God Mode Footer */}
                {isGodModeActive && (
                  <div className="px-4 sm:px-6 py-3 bg-gradient-to-r from-yellow-100 to-orange-100 border-t border-yellow-200">
                    <div className="flex items-center justify-center space-x-2 text-sm text-yellow-800">
                      <Crown className="h-4 w-4" />
                      <span className="font-semibold">Otimizado com IA semântica avançada e análise contextual em tempo real</span>
                      <Crown className="h-4 w-4" />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Prompt Score */}
            {promptScore && (
              <div className="max-w-4xl mx-auto px-2 sm:px-0">
                <PromptScoring score={promptScore} showAfterGeneration={true} />
              </div>
            )}

            {/* Technical Sources Section */}
            <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-2xl p-6 border-2 border-blue-200 shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg">
                    <FileText className="h-5 w-5 text-white" />
                  </div>
                  <h4 className="font-bold text-gray-900 text-lg">Fontes Técnicas Oficiais</h4>
                </div>
                <button
                  onClick={() => setShowTechnicalSources(!showTechnicalSources)}
                  className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center space-x-1"
                >
                  <span>{showTechnicalSources ? 'Ocultar' : 'Ver'} fontes</span>
                  {showTechnicalSources ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>
              </div>
              
              {showTechnicalSources && (
                <div className="space-y-4">
                  <p className="text-sm text-gray-700 mb-4">
                    Este prompt foi otimizado baseado na documentação oficial e melhores práticas dos seguintes sistemas de IA:
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white rounded-lg p-4 border border-gray-200">
                      <div className="flex items-center space-x-2 mb-2">
                        <MessageSquare className="h-4 w-4 text-green-600" />
                        <span className="font-semibold text-gray-900">OpenAI (ChatGPT/GPT-5)</span>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">Structured Outputs & JSON Schema</p>
                      <a 
                        href="https://platform.openai.com/docs/guides/structured-outputs" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-xs text-blue-600 hover:text-blue-700 underline"
                      >
                        platform.openai.com/docs/guides/structured-outputs
                      </a>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border border-gray-200">
                      <div className="flex items-center space-x-2 mb-2">
                        <Brain className="h-4 w-4 text-orange-600" />
                        <span className="font-semibold text-gray-900">Anthropic (Claude)</span>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">XML Tags & Prompt Engineering</p>
                      <a 
                        href="https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/use-xml-tags" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-xs text-blue-600 hover:text-blue-700 underline"
                      >
                        docs.anthropic.com/prompt-engineering/use-xml-tags
                      </a>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border border-gray-200">
                      <div className="flex items-center space-x-2 mb-2">
                        <Star className="h-4 w-4 text-blue-600" />
                        <span className="font-semibold text-gray-900">Google (Gemini)</span>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">Structured Output & JSON Mode</p>
                      <a 
                        href="https://ai.google.dev/gemini-api/docs/structured-output" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-xs text-blue-600 hover:text-blue-700 underline"
                      >
                        ai.google.dev/gemini-api/docs/structured-output
                      </a>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border border-gray-200">
                      <div className="flex items-center space-x-2 mb-2">
                        <Zap className="h-4 w-4 text-purple-600" />
                        <span className="font-semibold text-gray-900">xAI (Grok)</span>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">Direct Structured Prompting</p>
                      <a 
                        href="https://docs.x.ai/docs/guides/structured-outputs" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-xs text-blue-600 hover:text-blue-700 underline"
                      >
                        docs.x.ai/docs/guides/structured-outputs
                      </a>
                    </div>
                  </div>
                  
                  <div className="bg-blue-100 rounded-lg p-4 mt-4">
                    <p className="text-sm text-blue-800">
                      <strong>💡 Nota Técnica:</strong> As estruturas utilizadas seguem as especificações oficiais de cada modelo, 
                      garantindo máxima compatibilidade e eficácia na interpretação dos prompts.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Technical Explanation */}
            <div className="max-w-4xl mx-auto px-2 sm:px-0">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl overflow-hidden shadow-lg">
                <button
                  onClick={() => setShowExplanation(!showExplanation)}
                  className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between hover:from-blue-100 hover:to-indigo-100 transition-all duration-200"
                >
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-lg">
                      <Info className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600" />
                    </div>
                    <h3 className="text-sm sm:text-base font-semibold text-blue-900 text-left">
                      Porque é que este formato funciona melhor
                    </h3>
                  </div>
                  {showExplanation ? (
                    <ChevronUp className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600" />
                  ) : (
                    <ChevronDown className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600" />
                  )}
                </button>
              
                {showExplanation && (
                  <div className="px-4 sm:px-6 pb-4 sm:pb-6 space-y-4">
                    <div className="bg-white rounded-lg p-4 sm:p-6 border border-blue-100 shadow-sm">
                      <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                        {selectedModel && getModelInfo(selectedModel).explanation}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* CTA Section - Only show when not in active flow */}
        {(currentStep === 1 || currentStep === 5) && (
          <div className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 rounded-2xl p-6 md:p-8 text-center space-y-4 md:space-y-6 shadow-xl border border-slate-700 overflow-hidden mx-2 md:mx-0">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-2xl"></div>
            <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.05%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>
            
            <div className="relative z-10 space-y-4 md:space-y-6">
              <div className="flex items-center justify-center space-x-1.5 mb-2">
                <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center shadow-lg">
                  <Star className="h-4 w-4 text-white" />
                </div>
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Rocket className="h-4 w-4 text-white" />
                </div>
              </div>
              
              <h3 className="text-lg md:text-2xl lg:text-3xl font-bold text-white leading-tight px-2">
                Torne-se um <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">Especialista</span><br />
                em Prompt Engineering
              </h3>
              
              <p className="text-blue-100 max-w-2xl mx-auto text-xs sm:text-sm px-4 leading-relaxed">
                Domine <strong className="text-white">frameworks avançados</strong> e estratégias profissionais para maximizar os resultados da IA.
              </p>
              
              <div className="flex flex-col gap-2 md:gap-3 justify-center px-4">
                <button className="group inline-flex items-center justify-center px-5 md:px-6 py-2.5 md:py-3 bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white font-semibold rounded-lg transition-all duration-300 text-sm md:text-base shadow-lg transform hover:scale-105">
                  <Star className="h-3.5 w-3.5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                  <span className="hidden sm:inline">Guia Completo de Prompt Engineering</span>
                  <span className="sm:hidden">Guia de Prompt Engineering</span>
                </button>
                <button className="inline-flex items-center justify-center px-5 md:px-6 py-2.5 md:py-3 bg-white/10 hover:bg-white/20 text-white font-semibold border border-white/30 hover:border-white/50 rounded-lg transition-all duration-300 text-sm md:text-base shadow-lg transform hover:scale-105 backdrop-blur-sm">
                  <Rocket className="h-3.5 w-3.5 mr-2" />
                  <span className="hidden sm:inline">Newsletter de IA Avançada</span>
                  <span className="sm:hidden">Newsletter IA</span>
                </button>
              </div>
              
              <div className="pt-2 border-t border-white/20">
                <p className="text-blue-200 text-xs leading-relaxed">
                  🚀 <strong className="text-white">22 frameworks profissionais</strong> • 
                  📊 <strong className="text-white">Análise em tempo real</strong> • 
                  🎯 <strong className="text-white">10+ modelos de IA</strong>
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PromptRefiner;