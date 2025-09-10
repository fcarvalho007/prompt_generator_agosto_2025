import React from 'react';
import { MessageSquare } from 'lucide-react';
import { ModelType, getPlaceholderText } from '../utils/promptTransformer';

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  selectedModel: ModelType | null;
  disabled?: boolean;
}

const PromptInput: React.FC<PromptInputProps> = ({ value, onChange, selectedModel, disabled = false }) => {
  const getPlaceholder = () => {
    if (!selectedModel) return "Primeiro, selecione um modelo de IA acima";
    return getPlaceholderText(selectedModel);
  };

  return (
    <div className="relative">
      <div className="absolute top-3 sm:top-4 left-3 sm:left-4 text-gray-400">
        <MessageSquare className="h-4 w-4 sm:h-5 sm:w-5" />
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={getPlaceholder()}
        disabled={disabled}
        rows={3}
        className={`w-full pl-9 sm:pl-10 md:pl-12 pr-3 sm:pr-4 py-3 sm:py-4 border-2 border-gray-200 rounded-lg md:rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none transition-all duration-200 text-gray-900 placeholder-gray-400 text-sm sm:text-base md:text-lg leading-relaxed shadow-sm hover:shadow-md ${
          disabled ? 'bg-gray-50 cursor-not-allowed' : 'bg-white hover:border-gray-300'
        }`}
      />
      <div className="absolute bottom-2 sm:bottom-3 right-2 sm:right-3 text-xs text-gray-400 bg-white px-1.5 sm:px-2 rounded text-center">
        {value.length} characters
      </div>
    </div>
  );
};

export default PromptInput;