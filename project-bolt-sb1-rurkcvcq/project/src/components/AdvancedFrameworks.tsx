import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Lightbulb, BookOpen, Plus, X, Check, AlertCircle, ArrowRight, Sparkles } from 'lucide-react';
import { FrameworkType, promptingFrameworks } from '../utils/promptScoring';

interface AdvancedFrameworksProps {
  selectedFrameworks: FrameworkType[];
  onFrameworksChange: (frameworks: FrameworkType[]) => void;
  onApplyTemplate: (template: string) => void;
  selectedModel?: string;
  onSkip?: () => void;
}

const AdvancedFrameworks: React.FC<AdvancedFrameworksProps> = ({ 
  selectedFrameworks, 
  onFrameworksChange, 
  onApplyTemplate,
  selectedModel,
  onSkip
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [hasAppliedFramework, setHasAppliedFramework] = useState(false);

  const handleFrameworkSelect = (framework: FrameworkType) => {
    if (selectedFrameworks.find(f => f.id === framework.id)) {
      // Remove if already selected
      onFrameworksChange(selectedFrameworks.filter(f => f.id !== framework.id));
      setShowWarning(false);
    } else {
      // Check if adding too many frameworks
      if (selectedFrameworks.length >= 2) {
        setShowWarning(true);
        return;
      }
      // Add to selection
      onFrameworksChange([...selectedFrameworks, framework]);
      setShowWarning(false);
    }
  };

  const handleApplyFramework = (framework: FrameworkType) => {
    onApplyTemplate(framework.template);
    setHasAppliedFramework(true);
    // Don't auto-collapse, let user continue or apply more
  };

  const clearAllFrameworks = () => {
    onFrameworksChange([]);
    setShowWarning(false);
  };

  const hasSelectedFrameworks = selectedFrameworks.length > 0;
  
  // Filter frameworks by selected model
  const getFilteredFrameworks = () => {
    if (!selectedModel) return promptingFrameworks;
    
    return promptingFrameworks.filter(framework => 
      !framework.models || framework.models.includes(selectedModel)
    );
  };
  
  const filteredFrameworks = getFilteredFrameworks();

  // Helper function for singular/plural
  const getTemplateText = (count: number) => {
    return count === 1 ? 'template' : 'templates';
  };

  const getFrameworkText = (count: number) => {
    return count === 1 ? 'framework' : 'frameworks';
  };

  return (
    <div className="space-y-6 md:space-y-8 px-2 md:px-0">
      {/* Step 2 Header */}
      <div className="flex flex-col md:flex-row items-center justify-center space-y-3 md:space-y-0 md:space-x-4">
        <div className={`flex items-center justify-center w-16 h-16 rounded-full text-xl font-bold shadow-xl transition-all duration-500 ${
          hasSelectedFrameworks 
            ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-white animate-pulse' 
            : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
        }`}>
          {hasSelectedFrameworks ? <Check className="h-6 w-6" /> : '2'}
        </div>
        <div className="text-center md:text-left">
          <h2 className="text-lg sm:text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 px-4">
            Framework Avançado
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-gray-500 font-medium mt-1">
            Opcional • Melhora a qualidade do prompt
          </p>
        </div>
      </div>

      {/* Enhanced Quick Decision Interface */}
      <div className="bg-white border-2 border-gray-100 rounded-2xl md:rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300">
        {!isExpanded ? (
          // Collapsed State - Enhanced
          <div className="p-6 sm:p-8 md:p-10 lg:p-12 text-center space-y-6 md:space-y-8">
            <div className="relative">
              <div className="flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50 rounded-full mx-auto shadow-2xl border-4 border-white">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-xl">
                  <Lightbulb className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-white" />
                </div>
              </div>
              <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
              </div>
            </div>
            
            <div className="space-y-3 md:space-y-4">
              <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 leading-tight px-4">
                Quer usar um template profissional?
              </h3>
              <div className="max-w-4xl mx-auto space-y-2 md:space-y-3">
                <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed px-4">
                  Os templates aplicam as <strong className="text-blue-600">melhores práticas de markup e XML</strong> específicas 
                  para cada plataforma de IA, garantindo que o seu prompt seja interpretado da forma mais eficaz possível.
                </p>
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-6 border border-blue-200 mx-2 md:mx-0">
                  <p className="text-xs sm:text-sm md:text-base text-blue-800 font-medium">
                    💡 <strong>O segredo dos profissionais:</strong> Cada modelo de IA (ChatGPT, Claude, Gemini...) 
                    tem preferências específicas de formatação que aumentam drasticamente a qualidade das respostas.
                  </p>
                </div>
              </div>
              
              {selectedModel && (
                <div className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full border-2 border-blue-200 shadow-lg">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-2 sm:mr-3"></div>
                  <span className="text-xs sm:text-sm md:text-base font-semibold text-blue-800">
                    {filteredFrameworks.length} {getFrameworkText(filteredFrameworks.length)} otimizados para {selectedModel}
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-col space-y-3 sm:space-y-4 justify-center px-4">
              <button
                onClick={() => setIsExpanded(true)}
                className="group inline-flex items-center justify-center px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl md:rounded-2xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-xl transform hover:scale-105 text-sm sm:text-base md:text-lg"
              >
                <BookOpen className="h-4 w-4 sm:h-5 sm:w-5 mr-2 sm:mr-3 group-hover:rotate-12 transition-transform duration-300" />
                <span className="hidden sm:inline">Sim, ver {getTemplateText(filteredFrameworks.length)}</span>
                <span className="sm:hidden">Ver Templates</span>
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 ml-2 sm:ml-3 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              <button
                onClick={() => {
                  setIsExpanded(false);
                  onSkip?.();
                }}
                className="inline-flex items-center justify-center px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 bg-white border-2 border-gray-200 text-gray-700 font-semibold rounded-xl md:rounded-2xl hover:bg-gray-50 hover:border-gray-300 transition-all duration-300 shadow-lg hover:shadow-xl text-sm sm:text-base md:text-lg"
              >
                <span className="hidden sm:inline">Não, já tenho o meu prompt quase pronto</span>
                <span className="sm:hidden">Já tenho o prompt</span>
              </button>
            </div>
          </div>
        ) : (
          // Expanded State - Enhanced
          <div className="space-y-6">
            <div className="px-4 sm:px-6 md:px-8 py-4 sm:py-6 md:py-8 bg-gradient-to-r from-slate-50 via-blue-50 to-purple-50 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-xl">
                    <BookOpen className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm sm:text-base md:text-lg lg:text-xl">Templates Profissionais</h4>
                    <p className="text-xs sm:text-sm md:text-base text-gray-600">Escolha até 2 {getTemplateText(2)} para combinar abordagens</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsExpanded(false)}
                  className="text-gray-400 hover:text-gray-600 p-2 sm:p-3 rounded-xl sm:rounded-2xl hover:bg-white transition-all duration-200 shadow-lg"
                >
                  <X className="h-5 w-5 sm:h-6 sm:w-6" />
                </button>
              </div>
            </div>

            {/* Warning for too many selections */}
            {showWarning && (
              <div className="mx-4 sm:mx-6 md:mx-8 bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-6 flex items-start space-x-3 shadow-lg">
                <AlertCircle className="h-5 w-5 sm:h-6 sm:w-6 text-amber-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h5 className="font-bold text-amber-900 text-sm sm:text-base">Máximo 2 templates</h5>
                  <p className="text-xs sm:text-sm md:text-base text-amber-800 mt-1">
                    Demasiados {getTemplateText(3)} podem tornar o prompt confuso. Recomendamos máximo 2 para manter a clareza.
                  </p>
                </div>
              </div>
            )}

            {/* Framework Grid - Enhanced */}
            <div className="px-4 sm:px-6 md:px-8 pb-4 sm:pb-6 md:pb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-h-[500px] sm:max-h-[600px] overflow-y-auto pr-2">
                {filteredFrameworks.map((framework) => {
                  const isSelected = selectedFrameworks.find(f => f.id === framework.id);
                  const isDisabled = !isSelected && selectedFrameworks.length >= 2;
                  
                  return (
                    <div
                      key={framework.id}
                      className={`relative bg-white border-2 rounded-2xl md:rounded-3xl p-4 sm:p-5 md:p-6 transition-all duration-300 hover:shadow-2xl ${
                        isSelected 
                          ? 'border-blue-400 bg-gradient-to-br from-blue-50 to-purple-50 shadow-2xl transform scale-105' 
                          : isDisabled
                          ? 'border-gray-200 bg-gray-50 opacity-60'
                          : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50/50 hover:transform hover:scale-105'
                      }`}
                    >
                      <div className="space-y-3 sm:space-y-4">
                        <div className="flex items-start justify-between">
                          <h4 className="font-bold text-gray-900 text-sm sm:text-base md:text-lg leading-tight pr-2">
                            {framework.name}
                          </h4>
                          {isSelected && (
                            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-xl flex-shrink-0">
                              <Check className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                            </div>
                          )}
                        </div>

                        <p className="text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed">
                          {framework.description}
                        </p>

                        <div className="pt-2 sm:pt-3 border-t border-gray-200 space-y-2 sm:space-y-3">
                          <div>
                            <span className="text-xs font-bold text-blue-700 uppercase tracking-wide">Ideal para:</span>
                            <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">{framework.whenToUse}</p>
                          </div>
                          {framework.models && (
                            <div className="flex flex-wrap gap-1 sm:gap-2">
                              {framework.models.slice(0, 2).map(model => (
                                <span key={model} className="text-xs px-2 sm:px-3 py-0.5 sm:py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 rounded-full font-semibold">
                                  {model}
                                </span>
                              ))}
                              {framework.models.length > 2 && (
                                <span className="text-xs px-2 sm:px-3 py-0.5 sm:py-1 bg-gray-100 text-gray-600 rounded-full font-semibold">
                                  +{framework.models.length - 2}
                                </span>
                              )}
                            </div>
                          )}
                        </div>

                        <div className="flex space-x-2 sm:space-x-3 pt-3 sm:pt-4">
                          <button
                            onClick={() => handleFrameworkSelect(framework)}
                            disabled={isDisabled}
                            className={`flex-1 px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm font-bold rounded-lg sm:rounded-xl transition-all duration-300 ${
                              isSelected
                                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 shadow-xl'
                                : isDisabled
                                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                : 'bg-gray-100 text-gray-700 hover:bg-blue-100 hover:text-blue-700 shadow-lg hover:shadow-xl'
                            }`}
                          >
                            {isSelected ? 'Selecionado' : 'Selecionar'}
                          </button>
                          <button
                            onClick={() => handleApplyFramework(framework)}
                            className="px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-emerald-500 to-green-600 rounded-lg sm:rounded-xl hover:from-emerald-600 hover:to-green-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105"
                          >
                            Usar
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Continue Button - Only show after applying or if user wants to skip */}
            {(hasAppliedFramework || hasSelectedFrameworks) && (
              <div className="mx-4 sm:mx-6 md:mx-8 mb-4 sm:mb-6 md:mb-8 text-center">
                <button
                  onClick={() => {
                    onSkip?.();
                  }}
                  className="inline-flex items-center px-6 sm:px-8 md:px-12 py-3 sm:py-4 md:py-6 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold rounded-xl md:rounded-2xl transition-all duration-300 shadow-2xl transform hover:scale-105 text-sm sm:text-base md:text-lg w-full sm:w-auto max-w-sm sm:max-w-none mx-auto"
                >
                  <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 mr-2 sm:mr-3" />
                  <span className="hidden sm:inline">Continuar para o Prompt</span>
                  <span className="sm:hidden">Continuar</span>
                </button>
              </div>
            )}

            {/* Model-specific note - Enhanced */}
            {selectedModel && (
              <div className="mx-4 sm:mx-6 md:mx-8 mb-4 sm:mb-6 md:mb-8 p-4 sm:p-6 md:p-8 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-2xl md:rounded-3xl border-2 border-blue-200 shadow-xl">
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl sm:rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xl">
                    <Lightbulb className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900 text-sm sm:text-base md:text-lg">Frameworks otimizados para {selectedModel}</h5>
                    <p className="text-xs sm:text-sm md:text-base text-gray-700 mt-1 sm:mt-2 leading-relaxed">
                      Estes {getTemplateText(filteredFrameworks.length)} aplicam o <strong className="text-blue-700">markup e XML</strong> específicos do {selectedModel} para máxima eficácia.
                      <span className="block mt-1 sm:mt-2 text-blue-600 font-medium">
                        🎯 Resultado: Prompts até 3x mais eficazes que texto simples
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Selected Frameworks Summary - Enhanced */}
            {hasSelectedFrameworks && (
              <div className="mx-4 sm:mx-6 md:mx-8 mb-4 sm:mb-6 md:mb-8 bg-gradient-to-r from-blue-50 via-purple-50 to-indigo-50 rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 border-2 border-blue-200 shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <h4 className="font-bold text-gray-900 flex items-center space-x-2 sm:space-x-3 text-sm sm:text-base md:text-lg">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-xl">
                      <BookOpen className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                    </div>
                    <span>Templates Selecionados ({selectedFrameworks.length}/2)</span>
                  </h4>
                  <button
                    onClick={clearAllFrameworks}
                    className="text-xs sm:text-sm text-gray-500 hover:text-gray-700 flex items-center space-x-1 sm:space-x-2 hover:bg-white rounded-xl sm:rounded-2xl px-2 sm:px-4 py-1 sm:py-2 transition-all duration-200 shadow-lg font-medium"
                  >
                    <X className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span>Limpar</span>
                  </button>
                </div>
                
                <div className="space-y-3 sm:space-y-4">
                  {selectedFrameworks.map((framework) => (
                    <div key={framework.id} className="bg-white rounded-2xl md:rounded-3xl p-4 sm:p-5 md:p-6 border-2 border-blue-100 shadow-xl">
                      <div className="flex items-center justify-between mb-3 sm:mb-4">
                        <h5 className="font-bold text-gray-900 text-sm sm:text-base md:text-lg pr-2">{framework.name}</h5>
                        <button
                          onClick={() => handleApplyFramework(framework)}
                          className="px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm md:text-base text-white bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl sm:rounded-2xl hover:from-emerald-600 hover:to-green-700 transition-all duration-300 font-bold shadow-xl hover:shadow-2xl transform hover:scale-105 flex-shrink-0"
                        >
                          Aplicar
                        </button>
                      </div>
                      <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-6 mb-3 sm:mb-4 overflow-x-auto border-2 border-gray-100 shadow-inner">
                        <code className="text-xs sm:text-sm text-gray-800 whitespace-pre-wrap break-words font-mono leading-relaxed">
                          {framework.template}
                        </code>
                      </div>
                      <p className="text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed">
                        {framework.placeholder}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 sm:mt-6 p-4 sm:p-6 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-2xl md:rounded-3xl border-2 border-blue-300 shadow-xl">
                  <p className="text-xs sm:text-sm md:text-base text-blue-900 font-bold text-center">
                    💡 Próximo passo: Clique em "Aplicar" para inserir no campo de texto, depois pode editar livremente.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdvancedFrameworks;