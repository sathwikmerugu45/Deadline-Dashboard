
import React from 'react';
import { SparklesIcon } from './icons';

interface GeminiInsightProps {
  insight: string;
  isLoading: boolean;
}

const GeminiInsight: React.FC<GeminiInsightProps> = ({ insight, isLoading }) => {
  return (
    <div className="relative bg-gray-800/60 border border-indigo-500/30 rounded-lg p-6 text-center backdrop-blur-sm">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-800 p-2 rounded-full border border-indigo-500/30">
        <SparklesIcon />
      </div>
      <h3 className="text-lg font-semibold text-indigo-300 pt-4">Gemini's Insight</h3>
      <div className="mt-2 text-gray-300 min-h-[48px] flex items-center justify-center">
        {isLoading ? (
            <div className="animate-pulse flex space-x-2">
                <div className="w-2 h-2 bg-indigo-400 rounded-full"></div>
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-delay-200"></div>
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-delay-400"></div>
            </div>
        ) : (
          <p>{insight}</p>
        )}
      </div>
    </div>
  );
};

export default GeminiInsight;
