import React from 'react';
import { ModelType, getModelIcon } from '../utils/promptTransformer';
import InfoTooltip from './InfoTooltip';

interface ModelSelectorProps {
  selectedModel: ModelType | null;
  onModelChange: (model: ModelType) => void;
}

const textModels: { id: ModelType; name: string; tooltip: string }[] = [
  { 
    id: 'ChatGPT', 
    name: 'ChatGPT', 
    tooltip: 'Otimizado com estrutura JSON para instruções claras e resultados consistentes' 
  },
  { 
    id: 'GPT-5', 
    name: 'GPT-5', 
    tooltip: 'Abordagem híbrida que combina JSON com XML para capacidades avançadas de raciocínio' 
  },
  { 
    id: 'Claude', 
    name: 'Claude', 
    tooltip: 'Usa tags XML para melhor análise de instruções complexas e processos multi-etapa' 
  },
  { 
    id: 'Gemini', 
    name: 'Gemini', 
    tooltip: 'Combina estrutura JSON com formatação Markdown para melhor compreensão' 
  },
  { 
    id: 'Grok', 
    name: 'Grok', 
    tooltip: 'Prefere estruturas JSON simples e diretas alinhadas com o seu estilo conversacional' 
  }
];

const visualModels: { id: ModelType; name: string; tooltip: string }[] = [
  { 
    id: 'Midjourney', 
    name: 'Midjourney', 
    tooltip: 'Linguagem natural descritiva com ênfase em detalhes visuais e estilo artístico' 
  },
  { 
    id: 'Sora', 
    name: 'Sora', 
    tooltip: 'Descrições cinematográficas detalhadas para geração de vídeo de alta qualidade' 
  },
  { 
    id: 'Higgsfield', 
    name: 'Higgsfield', 
    tooltip: 'Prompts especializados para criação de avatares e vídeos com personagens' 
  },
  { 
    id: 'Veo3', 
    name: 'Veo3', 
    tooltip: 'Estrutura otimizada para geração de vídeo com controlo de movimento e estilo' 
  },
  { 
    id: 'Runway', 
    name: 'Runway', 
    tooltip: 'Formato especializado para edição e geração de vídeo criativo' 
  }
];

const ModelSelector: React.FC<ModelSelectorProps> = ({ selectedModel, onModelChange }) => {
  return (
    <div className="space-y-6 md:space-y-8 lg:space-y-10">
      {/* Text & Language Models */}
      <div className="space-y-6">
        <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 text-center px-4">
          Modelos de Texto e Linguagem
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-3 md:gap-4 lg:gap-6 px-2 md:px-0">
          {textModels.map((model) => (
            <button
              key={model.id}
              onClick={() => onModelChange(model.id)}
              className={`relative p-3 sm:p-4 md:p-5 lg:p-6 rounded-lg md:rounded-xl border-2 transition-all duration-300 text-center hover:shadow-lg md:hover:shadow-xl group transform hover:scale-105 ${
                selectedModel === model.id
                  ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-xl'
                  : 'border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50'
              }`}
            >
              <div className="flex flex-col items-center space-y-2 sm:space-y-3 md:space-y-4">
                <div className={`p-1.5 sm:p-2 md:p-3 rounded-md md:rounded-lg transition-all duration-200 shadow-inner ${
                  selectedModel === model.id ? 'bg-gradient-to-br from-blue-100 to-indigo-100' : 'bg-gray-100 group-hover:bg-blue-100'
                }`}>
                  {getModelIcon(model.id)}
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-center space-x-2">
                    <div className={`font-semibold text-xs sm:text-sm md:text-base lg:text-lg text-center leading-tight ${
                      selectedModel === model.id ? 'text-blue-900' : 'text-gray-900'
                    }`}>
                      {model.name}
                    </div>
                    <div className="hidden lg:block">
                      <InfoTooltip content={model.tooltip} />
                    </div>
                  </div>
                </div>
              </div>
              
              {selectedModel === model.id && (
                <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center shadow-lg">
                  <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 bg-white rounded-full"></div>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Visual & Video Models */}
      <div className="space-y-6">
        <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 text-center px-4">
          Modelos Visuais e de Vídeo
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-3 md:gap-4 lg:gap-6 px-2 md:px-0">
          {visualModels.map((model) => (
            <button
              key={model.id}
              onClick={() => onModelChange(model.id)}
              className={`relative p-3 sm:p-4 md:p-5 rounded-lg md:rounded-xl border-2 transition-all duration-300 text-center hover:shadow-lg md:hover:shadow-xl group transform hover:scale-105 ${
                selectedModel === model.id
                  ? 'border-purple-500 bg-gradient-to-br from-purple-50 to-pink-50 shadow-xl'
                  : 'border-gray-200 bg-white hover:border-purple-300 hover:bg-purple-50'
              }`}
            >
              <div className="flex flex-col items-center space-y-2 sm:space-y-3">
                <div className={`p-1.5 sm:p-2 md:p-2.5 rounded-md md:rounded-lg transition-all duration-200 shadow-inner ${
                  selectedModel === model.id ? 'bg-gradient-to-br from-purple-100 to-pink-100' : 'bg-gray-100 group-hover:bg-purple-100'
                }`}>
                  {getModelIcon(model.id)}
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-center space-x-2">
                    <div className={`font-semibold text-xs sm:text-sm md:text-base text-center leading-tight ${
                      selectedModel === model.id ? 'text-purple-900' : 'text-gray-900'
                    }`}>
                      {model.name}
                    </div>
                    <div className="hidden lg:block">
                      <InfoTooltip content={model.tooltip} />
                    </div>
                  </div>
                </div>
              </div>
              
              {selectedModel === model.id && (
                <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                  <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 bg-white rounded-full"></div>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ModelSelector;