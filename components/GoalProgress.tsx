
import React from 'react';
import { Goal } from '../types';

interface GoalProgressProps {
  goals: Goal[];
}

const GoalProgress: React.FC<GoalProgressProps> = ({ goals }) => {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
      <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        <span className="p-1 bg-indigo-100 rounded text-indigo-600">🎯</span>
        Core Objectives
      </h2>
      <div className="space-y-6">
        {goals.map(goal => (
          <div key={goal.id}>
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium text-slate-700">{goal.title}</span>
              <span className="text-sm font-bold text-indigo-600">{goal.progress}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-indigo-500 rounded-full transition-all duration-700"
                style={{ width: `${goal.progress}%` }}
              />
            </div>
            <div className="flex justify-between mt-2">
               <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">{goal.category}</span>
               <span className="text-[10px] text-slate-400 font-medium italic">Target: {new Date(goal.targetDate).toLocaleDateString()}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GoalProgress;
