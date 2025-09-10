import React from 'react';
import { ModelType } from '../utils/promptTransformer';

interface PromptOutputProps {
  content: string;
  modelType: ModelType;
}

const PromptOutput: React.FC<PromptOutputProps> = ({ content, modelType }) => {
  const getFormatLabel = () => {
    switch (modelType) {
      case 'Claude':
        return 'XML';
      case 'ChatGPT':
      case 'GPT-5':
      case 'Gemini':
      case 'Grok':
        return 'JSON';
      case 'Midjourney':
      case 'Sora':
      case 'Higgsfield':
      case 'Veo3':
      case 'Runway':
        return 'Prompt Melhorado';
      default:
        return 'Formatado';
    }
  };

  const isVisualModel = ['Midjourney', 'Sora', 'Higgsfield', 'Veo3', 'Runway'].includes(modelType);

  return (
    <div className="space-y-4 md:space-y-6 mx-2 md:mx-0">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <span className="text-sm sm:text-base md:text-lg font-semibold text-gray-800">
            Otimizado para {modelType}
          </span>
          <span className={`inline-flex items-center px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs font-medium shadow-sm ${
            isVisualModel 
              ? 'bg-purple-100 text-purple-800' 
              : 'bg-blue-100 text-blue-800'
          }`}>
            {getFormatLabel()}
          </span>
        </div>
      </div>
      
      <div className="text-xs sm:text-sm text-gray-600 mb-2 flex items-center space-x-2">
        <div className="w-5 h-5 sm:w-6 sm:h-6 bg-gradient-to-r from-blue-100 to-purple-100 rounded-md sm:rounded-lg flex items-center justify-center">
          <span className="text-xs">🧬</span>
        </div>
        <span className="hidden sm:inline">🧬 Estrutura usada: {getFormatLabel()} (formato preferido pelo {modelType})</span>
        <span className="sm:hidden">🧬 {getFormatLabel()} para {modelType}</span>
      </div>
      
      {!isVisualModel ? (
        <div className="relative">
          <pre className="bg-gradient-to-br from-gray-900 to-gray-800 text-gray-100 rounded-lg md:rounded-2xl p-3 sm:p-4 md:p-6 lg:p-8 overflow-x-auto text-xs sm:text-sm leading-relaxed border shadow-2xl">
            <code className="language-json">
              {content}
            </code>
          </pre>
        </div>
      ) : (
        <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 border border-purple-200 rounded-lg md:rounded-2xl p-3 sm:p-4 md:p-6 lg:p-8 shadow-xl">
          <div className="text-gray-800 whitespace-pre-wrap leading-relaxed text-sm sm:text-base md:text-lg">
            {content}
          </div>
        </div>
      )}
    </div>
  );
};

export default PromptOutput;