
import React from 'react';
import { Habit } from '../types';

interface HabitCardProps {
  habit: Habit;
  onToggle: (id: string) => void;
}

const HabitCard: React.FC<HabitCardProps> = ({ habit, onToggle }) => {
  const isCompletedToday = habit.completedDays.includes(new Date().toISOString().split('T')[0]);

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md transition-shadow cursor-pointer"
         onClick={() => onToggle(habit.id)}>
      <div className="flex justify-between items-start mb-4">
        <div className={`w-10 h-10 rounded-xl ${habit.color} flex items-center justify-center text-white`}>
          <span className="text-xl">✨</span>
        </div>
        <div className="text-right">
          <p className="text-sm text-slate-500 font-medium">{habit.category}</p>
          <div className="flex items-center gap-1">
            <span className="text-orange-500">🔥</span>
            <span className="font-bold text-slate-800">{habit.streak}</span>
          </div>
        </div>
      </div>
      
      <div>
        <h3 className="font-semibold text-slate-800 mb-1">{habit.name}</h3>
        <div className="flex items-center gap-2">
           <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
             <div 
               className={`h-full ${habit.color} transition-all duration-500`} 
               style={{ width: `${(habit.streak % 7) * 14.2}%` }}
             />
           </div>
           <span className="text-xs font-medium text-slate-500">{habit.streak % 7}/7</span>
        </div>
      </div>

      <button 
        className={`mt-4 w-full py-2 rounded-xl font-medium transition-all ${
          isCompletedToday 
          ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
          : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'
        }`}
        disabled={isCompletedToday}
      >
        {isCompletedToday ? 'Completed' : 'Complete for today'}
      </button>
    </div>
  );
};

export default HabitCard;
