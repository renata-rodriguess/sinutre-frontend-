import type { MealsSummary } from '@/types/meal';

interface TotalMealsCardProps {
  summary: MealsSummary;
}

export function TotalMealsCard({ summary }: TotalMealsCardProps) {
  return (
    <article className="bg-white/70 backdrop-blur-md p-6 rounded-2xl border border-[#D5CEBF] shadow-sm flex flex-col justify-between">
      <div>
        <h2 className="text-base font-bold text-[#3B4E27] mb-1">
          Total de Refeições
        </h2>
        <p className="text-xs text-[#7A8571]">Controle das suas refeições diárias.</p>
      </div>

      <div className="my-8 text-center">
        <div className="text-6xl font-black text-[#3B4E27]">{summary.total}</div>
        <p className="text-xs text-[#7A8571] mt-2">
          {summary.thisMonth} neste mês / {summary.today} hoje
        </p>
      </div>

      <div className="text-xs text-center text-[#556B2F] font-medium bg-[#556B2F]/10 py-2 rounded-xl">
        Mantenha o foco na dieta!
      </div>
    </article>
  );
}
