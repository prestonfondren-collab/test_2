
import React, { useState, useEffect } from 'react';
import HabitCard from './components/HabitCard';
import GoalProgress from './components/GoalProgress';
import AICoachCard from './components/AICoachCard';
import ActivityChart from './components/ActivityChart';
import { INITIAL_HABITS, INITIAL_GOALS, MOCK_ACTIVITY } from './constants';
import { Habit, Goal } from './types';

const App: React.FC = () => {
  const [habits, setHabits] = useState<Habit[]>(INITIAL_HABITS);
  const [goals] = useState<Goal[]>(INITIAL_GOALS);
  const [currentDate] = useState(new Date());

  const handleToggleHabit = (id: string) => {
    const todayStr = new Date().toISOString().split('T')[0];
    setHabits(prev => prev.map(h => {
      if (h.id === id) {
        const isCompletedToday = h.completedDays.includes(todayStr);
        if (isCompletedToday) return h;
        
        return {
          ...h,
          streak: h.streak + 1,
          completedDays: [...h.completedDays, todayStr]
        };
      }
      return h;
    }));
  };

  const getDayGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Sidebar - Desktop Only */}
      <aside className="hidden lg:flex w-72 bg-white border-r border-slate-100 flex-col p-8 fixed h-screen">
        <div className="flex items-center gap-2 mb-12">
          <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl">Z</div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight italic">Zenith</h1>
        </div>
        
        <nav className="space-y-2 flex-1">
          {['Dashboard', 'Habits', 'Goals', 'Analytics', 'Settings'].map((item, idx) => (
            <button 
              key={item}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all ${
                idx === 0 ? 'bg-indigo-50 text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
              }`}
            >
              <div className="w-5 h-5 opacity-80">
                {idx === 0 && '🏠'}
                {idx === 1 && '⚡'}
                {idx === 2 && '⛳'}
                {idx === 3 && '📊'}
                {idx === 4 && '⚙️'}
              </div>
              {item}
            </button>
          ))}
        </nav>

        <div className="bg-slate-50 p-6 rounded-3xl mt-auto">
          <p className="text-xs text-slate-400 font-bold uppercase mb-2">Weekly Goal</p>
          <div className="flex justify-between mb-1">
            <span className="text-sm font-bold text-slate-700">65% Reached</span>
          </div>
          <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
             <div className="h-full w-[65%] bg-indigo-500 rounded-full" />
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 lg:ml-72 p-4 md:p-8 lg:p-12 max-w-7xl mx-auto w-full">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {getDayGreeting()}, Alex! 👋
            </h2>
            <p className="text-slate-500 mt-1 font-medium">
              You're currently on a <span className="text-indigo-600 font-bold">12-day</span> productivity streak. Keep it up!
            </p>
          </div>
          <div className="flex items-center gap-3 bg-white p-2 pr-5 rounded-2xl shadow-sm border border-slate-100">
            <img src="https://picsum.photos/40/40" alt="Avatar" className="w-10 h-10 rounded-xl object-cover" />
            <div>
               <p className="text-xs font-bold text-slate-400">Zenith Pro</p>
               <p className="text-sm font-bold text-slate-700">Alex Thompson</p>
            </div>
          </div>
        </header>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8">
          
          {/* Left Column - Main Habits & Stats */}
          <div className="xl:col-span-8 space-y-8">
            
            {/* Summary Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <p className="text-xs font-bold text-slate-400 uppercase mb-1">Focus Score</p>
                <p className="text-2xl font-black text-slate-800">84%</p>
                <div className="mt-2 text-xs text-emerald-500 font-bold flex items-center gap-1">
                  <span>↑ 4%</span>
                  <span className="text-slate-400 font-medium">vs yesterday</span>
                </div>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <p className="text-xs font-bold text-slate-400 uppercase mb-1">Active Habits</p>
                <p className="text-2xl font-black text-slate-800">14</p>
                <div className="mt-2 text-xs text-slate-400 font-medium">Daily Target: 10</div>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hidden md:block">
                <p className="text-xs font-bold text-slate-400 uppercase mb-1">Milestones</p>
                <p className="text-2xl font-black text-slate-800">22</p>
                <div className="mt-2 text-xs text-indigo-500 font-bold italic">2 new unlocked</div>
              </div>
            </div>

            {/* Habits Section */}
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-slate-800">Morning Rituals</h2>
                <button className="text-indigo-600 font-bold text-sm hover:underline">View All</button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {habits.map(habit => (
                  <HabitCard key={habit.id} habit={habit} onToggle={handleToggleHabit} />
                ))}
              </div>
            </div>

            {/* Chart Section */}
            <ActivityChart data={MOCK_ACTIVITY} />

          </div>

          {/* Right Column - AI & Goals */}
          <div className="xl:col-span-4 space-y-8">
            <AICoachCard habits={habits} goals={goals} />
            <GoalProgress goals={goals} />
            
            {/* Daily Reflection Placeholder */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
               <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                 <span className="text-xl">📓</span> Daily Reflection
               </h3>
               <textarea 
                placeholder="What are you grateful for today?"
                className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-indigo-100 h-32 resize-none"
               />
               <button className="mt-4 w-full bg-slate-800 text-white py-3 rounded-2xl font-bold hover:bg-slate-700 transition-colors">
                 Save Entry
               </button>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;
