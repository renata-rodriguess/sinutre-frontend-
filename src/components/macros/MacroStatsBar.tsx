import type { MacroSummary } from '@/types/meal';

interface MacroStatsBarProps {
  summary: MacroSummary;
}

export function MacroStatsBar({ summary }: MacroStatsBarProps) {
  const isGoalReached = summary.calories < summary.caloriesGoal;

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      
      <div className="bg-white/70 backdrop-blur-md p-5 rounded-2xl border border-[#D5CEBF] shadow-sm flex flex-col justify-between">
        <span className="text-xs font-semibold tracking-wider text-[#7A8571] uppercase">Carboidratos</span>
        <div className="flex items-baseline gap-1 mt-2">
          <span className="text-3xl font-extrabold text-[#3B4E27]">{summary.carbs}</span>
          <span className="text-sm font-medium text-[#7A8571]">g</span>
        </div>
      </div>

      <div className="bg-white/70 backdrop-blur-md p-5 rounded-2xl border border-[#D5CEBF] shadow-sm flex flex-col justify-between">
        <span className="text-xs font-semibold tracking-wider text-[#7A8571] uppercase">Proteínas</span>
        <div className="flex items-baseline gap-1 mt-2">
          <span className="text-3xl font-extrabold text-[#3B4E27]">{summary.proteins}</span>
          <span className="text-sm font-medium text-[#7A8571]">g</span>
        </div>
      </div>

      <div className="bg-white/70 backdrop-blur-md p-5 rounded-2xl border border-[#D5CEBF] shadow-sm flex flex-col justify-between">
        <span className="text-xs font-semibold tracking-wider text-[#7A8571] uppercase">Gorduras</span>
        <div className="flex items-baseline gap-1 mt-2">
          <span className="text-3xl font-extrabold text-[#3B4E27]">{summary.fats}</span>
          <span className="text-sm font-medium text-[#7A8571]">g</span>
        </div>
      </div>

      <div className={`p-5 rounded-2xl shadow-sm flex flex-col justify-between text-white ${isGoalReached ? 'bg-[#556B2F]' : 'bg-red-700'}`}>
        <span className="text-xs font-semibold tracking-wider uppercase opacity-80">Calorias / Meta</span>
        <div className="flex items-baseline gap-1 mt-2">
          <span className="text-3xl font-extrabold">{summary.calories}</span>
          <span className="text-sm font-medium opacity-80">/ {summary.caloriesGoal} kcal</span>
        </div>
      </div>
    </section>
  );
}
