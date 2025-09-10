import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import PromptRefiner from './components/PromptRefiner';

function App() {
  const [showOptimizer, setShowOptimizer] = useState(false);

  const handleStartOptimizer = () => {
    setShowOptimizer(true);
  };

  const handleBackToLanding = () => {
    setShowOptimizer(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {!showOptimizer ? (
        <LandingPage onStartOptimizer={handleStartOptimizer} />
      ) : (
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="mb-8">
            <button
              onClick={handleBackToLanding}
              className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-2 transition-colors duration-200"
            >
              ← Voltar à página inicial
            </button>
          </div>
          <PromptRefiner />
        </div>
      )}
    </div>
  );
}

export default App;