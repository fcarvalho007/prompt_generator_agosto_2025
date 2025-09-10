import React, { useState } from 'react';
import { PromptScore } from '../utils/promptScoring';
import { TrendingUp, Target, FileText, Zap } from 'lucide-react';

interface PromptScoringProps {
  score: PromptScore;
  showAfterGeneration?: boolean;
}

const PromptScoring: React.FC<PromptScoringProps> = ({ score, showAfterGeneration = false }) => {
  const [showDetails, setShowDetails] = useState(false);

  const getScoreColor = (value: number) => {
    if (value >= 80) return 'text-emerald-600';
    if (value >= 60) return 'text-blue-600';
    if (value >= 40) return 'text-amber-600';
    return 'text-red-600';
  };

  const getScoreBackground = (value: number) => {
    if (value >= 80) return 'bg-emerald-100';
    if (value >= 60) return 'bg-blue-100';
    if (value >= 40) return 'bg-amber-100';
    return 'bg-red-100';
  };

  const getProgressColor = (value: number) => {
    if (value >= 80) return 'bg-emerald-500';
    if (value >= 60) return 'bg-blue-500';
    if (value >= 40) return 'bg-amber-500';
    return 'bg-red-500';
  };

  const ScoreBar: React.FC<{ label: string; value: number; icon: React.ReactNode }> = ({ label, value, icon }) => (
    <div className="flex items-center space-x-3 bg-white rounded-lg p-3 shadow-sm">
      <div className="flex items-center space-x-2 min-w-0 flex-1">
        <div className="text-gray-500 p-1 bg-gray-100 rounded">{icon}</div>
        <span className="text-sm md:text-base font-medium text-gray-700 truncate">{label}</span>
      </div>
      <div className="flex items-center space-x-2">
        <div className="w-16 md:w-20 h-2 md:h-3 bg-gray-200 rounded-full overflow-hidden shadow-inner">
          <div 
            className={`h-full transition-all duration-700 ease-out ${getProgressColor(value)} shadow-sm`}
            style={{ width: `${value}%` }}
          />
        </div>
        <span className={`text-sm md:text-base font-bold min-w-[3rem] text-right ${getScoreColor(value)}`}>
          {value}%
        </span>
      </div>
    </div>
  );

  return (
    <div className={`bg-white border border-gray-200 rounded-2xl overflow-hidden animate-in slide-in-from-bottom duration-300 ${
      showAfterGeneration ? 'shadow-2xl border-blue-200' : 'shadow-lg'
    }`}>
      <div className={`p-4 md:p-6 ${showAfterGeneration ? 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50' : 'bg-gray-50'}`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className={`font-bold text-gray-900 flex items-center space-x-2 ${
            showAfterGeneration ? 'text-xl md:text-2xl' : 'text-lg'
          }`}>
            <div className={`p-2 rounded-lg bg-gradient-to-r from-blue-100 to-purple-100 ${showAfterGeneration ? 'shadow-md' : ''}`}>
              <TrendingUp className={`text-blue-600 ${showAfterGeneration ? 'h-6 w-6' : 'h-5 w-5'}`} />
            </div>
            <span>Qualidade do Prompt</span>
          </h3>
          <div className={`px-4 md:px-6 py-2 md:py-3 rounded-2xl shadow-lg ${getScoreBackground(score.overall)} border-2 border-white`}>
            <span className={`font-black ${getScoreColor(score.overall)} ${
              showAfterGeneration ? 'text-2xl md:text-4xl' : 'text-xl md:text-2xl'
            }`}>
              {score.overall}%
            </span>
          </div>
        </div>

        {score.suggestions.length > 0 && (
          <div className="mb-4">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg flex items-center justify-center flex-shrink-0 shadow-inner">
                <span className="text-blue-600">💡</span>
              </div>
              <div>
                <h4 className="text-sm md:text-base font-semibold text-gray-900 mb-1">Sugestão principal:</h4>
                <p className="text-sm md:text-base text-gray-700 leading-relaxed">{score.suggestions[0]}</p>
              </div>
            </div>
          </div>
        )}

        <button
          onClick={() => setShowDetails(!showDetails)}
          className="text-sm md:text-base text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200 hover:underline"
        >
          {showDetails ? 'Ocultar detalhes' : 'Ver análise detalhada'}
        </button>
      </div>

      {showDetails && (
        <div className="px-4 md:px-6 pb-4 md:pb-6 border-t border-gray-200 space-y-4 bg-gray-50">
          <div className="space-y-3 md:space-y-4 pt-4">
            <ScoreBar 
              label="Clareza" 
              value={score.clarity} 
              icon={<FileText className="h-4 w-4" />} 
            />
            <ScoreBar 
              label="Estrutura" 
              value={score.structure} 
              icon={<Target className="h-4 w-4" />} 
            />
            <ScoreBar 
              label="Especificidade" 
              value={score.specificity} 
              icon={<Zap className="h-4 w-4" />} 
            />
            <ScoreBar 
              label="Alinhamento" 
              value={score.modelAlignment} 
              icon={<TrendingUp className="h-4 w-4" />} 
            />
          </div>

          {score.suggestions.length > 1 && (
            <div className="border-t border-gray-200 pt-4">
              <h4 className="text-sm md:text-base font-semibold text-gray-900 mb-3">Outras sugestões:</h4>
              <ul className="space-y-2">
                {score.suggestions.slice(1).map((suggestion, index) => (
                  <li key={index} className="text-sm md:text-base text-gray-600 flex items-start space-x-2">
                    <span className="text-blue-500 mt-0.5">•</span>
                    <span>{suggestion}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PromptScoring;