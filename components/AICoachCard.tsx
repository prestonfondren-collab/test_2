
import React, { useState } from 'react';
import { Habit, Goal } from '../types';
import { getAIInsights } from '../services/geminiService';

interface AICoachCardProps {
  habits: Habit[];
  goals: Goal[];
}

const AICoachCard: React.FC<AICoachCardProps> = ({ habits, goals }) => {
  const [loading, setLoading] = useState(false);
  const [insights, setInsights] = useState<{
    strength: string;
    improvement: string;
    zenithSteps: string[];
  } | null>(null);

  const fetchInsights = async () => {
    setLoading(true);
    const data = await getAIInsights(habits, goals);
    if (data) setInsights(data);
    setLoading(false);
  };

  return (
    <div className="bg-indigo-900 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden group">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
        <svg width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      </div>

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
            <span className="text-lg">🤖</span>
          </div>
          <h2 className="text-xl font-bold">Zenith AI Coach</h2>
        </div>

        {!insights && !loading && (
          <div className="space-y-4">
            <p className="text-indigo-200 text-sm leading-relaxed">
              Based on your current habit streaks and goal progression, I can analyze your trajectory and provide personalized strategic steps.
            </p>
            <button 
              onClick={fetchInsights}
              className="w-full bg-indigo-500 hover:bg-indigo-400 text-white py-3 rounded-2xl font-bold transition-all shadow-lg shadow-indigo-500/20"
            >
              Generate Daily Strategy
            </button>
          </div>
        )}

        {loading && (
          <div className="py-8 flex flex-col items-center justify-center gap-4">
            <div className="w-8 h-8 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-indigo-200 text-xs animate-pulse font-medium">Synthesizing progress patterns...</p>
          </div>
        )}

        {insights && !loading && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div>
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block mb-1">Detected Strength</span>
              <p className="text-sm font-medium">{insights.strength}</p>
            </div>
            
            <div>
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block mb-1">Growth Opportunity</span>
              <p className="text-sm font-medium text-indigo-100">{insights.improvement}</p>
            </div>

            <div className="bg-indigo-800/50 p-4 rounded-2xl border border-indigo-700/50">
               <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest block mb-3">Zenith Steps</span>
               <ul className="space-y-2">
                 {insights.zenithSteps.map((step, i) => (
                   <li key={i} className="flex gap-2 text-sm text-indigo-50">
                     <span className="text-indigo-400 font-bold">•</span>
                     {step}
                   </li>
                 ))}
               </ul>
            </div>

            <button 
              onClick={() => setInsights(null)}
              className="text-xs text-indigo-400 hover:text-white transition-colors underline underline-offset-4"
            >
              Refresh Analysis
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AICoachCard;
