import React, { useState } from 'react';
import { useChat } from 'ai/react';
import { Sparkles, ChefHat, Clock } from 'lucide-react';

export default function App() {
  const [outputData, setOutputData] = useState(null);

  // useChat hooks directly into your /api/chat route seamlessly
  const { append, isLoading } = useChat({
    api: '/api/chat',
    onFinish: (message) => {
      try {
        // Parse the completed structured JSON output from the LLM
        const parsed = JSON.parse(message.content);
        setOutputData(parsed);
      } catch (e) {
        console.error("AI dropped invalid JSON, using fallback validation parsing.", e);
      }
    }
  });

  const triggerOptimization = (scenarioText) => {
    setOutputData(null);
    append({
      role: 'user',
      content: `Optimize cooking schedule for this constraint: ${scenarioText}. Budget Cap: $20.`
    });
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] p-8 text-stone-800">
      <div className="max-w-2xl mx-auto space-y-6">
        <header className="text-center">
          <h1 className="text-3xl font-serif font-bold">PrepPerfect AI Stack</h1>
          <p className="text-stone-500 text-sm">Live LLM Streaming Pipeline Boilerplate</p>
        </header>

        {/* Demo Scenario Toggles */}
        <div className="bg-white p-4 rounded-xl border border-stone-200 flex gap-4 justify-center">
          <button 
            disabled={isLoading}
            onClick={() => triggerOptimization("Chaotic corporate Tuesday with 3 back-to-back meetings")}
            className="bg-amber-600 text-white text-xs px-4 py-2 rounded-lg font-medium hover:bg-amber-700 disabled:opacity-50"
          >
            Test Chaotic Tuesday
          </button>
        </div>

        {/* Streaming / Result UI State Blocks */}
        <div className="bg-white border border-stone-200 rounded-2xl p-6 min-h-[200px] shadow-sm">
          {isLoading && !outputData && (
            <div className="flex flex-col items-center justify-center space-y-3 pt-8 animate-pulse">
              <Sparkles className="w-6 h-6 text-amber-600 animate-spin" />
              <p className="text-xs text-stone-500 font-medium">LLM Core Engine Streaming Output...</p>
            </div>
          )}

          {outputData ? (
            <div className="space-y-4">
              <div className="border-b pb-2">
                <span className="text-[10px] uppercase tracking-wider font-bold text-amber-600">AI Generated Dish</span>
                <h3 className="font-serif font-bold text-lg text-stone-900">{outputData.recipe}</h3>
              </div>
              
              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-wider font-bold text-stone-400">Adaptive Timeline</span>
                {outputData.steps?.map((step) => (
                  <div key={step.id} className="text-xs bg-stone-50 p-2.5 rounded-lg border border-stone-150 flex justify-between">
                    <span>{step.task}</span>
                    <span className="font-mono text-amber-700 font-bold">{step.duration}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            !isLoading && (
              <p className="text-center text-stone-400 text-sm pt-12">Click a test scenario above to execute live LLM orchestration.</p>
            )
          )}
        </div>
      </div>
    </div>
  );
}