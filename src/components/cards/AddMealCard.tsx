import { MEAL_CATEGORIES } from '@/constants/mealCategories';
import type { MealCategory } from '@/types/meal';
import { MealActionButton } from '../meals/MealActionButton';

interface AddMealCardProps {
  onSelectCategory: (category: MealCategory) => void;
}

export function AddMealCard({ onSelectCategory }: AddMealCardProps) {
  return (
    <article className="bg-white/70 backdrop-blur-md p-6 rounded-2xl border border-[#D5CEBF] shadow-sm hidden lg:flex flex-col justify-between">
      <div className="w-full">
        <h2 className="text-base font-bold text-[#3B4E27] mb-1">
          Incluir refeição
        </h2>
        <p className="text-xs text-[#7A8571] mb-4">Selecione a refeição que deseja registrar agora.</p>

        <div className="grid auto-rows-fr gap-4 [grid-template-columns:repeat(auto-fit,minmax(130px,1fr))]">
          {MEAL_CATEGORIES.map(category => (
            <MealActionButton
              key={category.id}
              label={category.label}
              Icon={category.Icon}
              onClick={() => onSelectCategory(category.id)}
            />
          ))}
        </div>
      </div>
    </article>
  );
}