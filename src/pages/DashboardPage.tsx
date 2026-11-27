import { WaterTracker } from '@/components/WaterTracker';
import { WorkoutCheckIn } from '@/components/WorkoutCheckIn';
import { HealthForm } from '@/components/HealthForm';
import { useState, useEffect, useMemo } from 'react';
import { AddMealCard } from '@/components/cards/AddMealCard';
import { TotalMealsCard } from '@/components/cards/TotalMealsCard';
import { Header } from '@/components/layout/Header';
import { MacroStatsBar } from '@/components/macros/MacroStatsBar';
import { MealFab } from '@/components/meals/MealFab';
import { MealsList } from '@/components/meals/MealsList';
import { MealsTable } from '@/components/meals/MealsTable';
import { AddMealModal } from '@/components/modal/AddMealModal';
import { useAuth } from '@/context/AuthContext';
import { Meal } from '@/types/mealSummary';
import { api } from '@/lib/api';
import { useMealModal } from '@/hooks/useMealModal';

interface DashboardPageProps {
  drawerId: string;
}

export function DashboardPage({ drawerId }: DashboardPageProps) {
  const { user } = useAuth();
  const modal = useMealModal();

  const [meals, setMeals] = useState<Meal[]>([]);
  const [calorieGoal, setCalorieGoal] = useState<number>(1000);
  const [loading, setLoading] = useState(true);

  async function loadDashboardData() {
    try {
      setLoading(true);

      const [mealsRes, healthRes] = await Promise.allSettled([
        api.get('/meals'),
        api.get('/health-data/health'),
      ]);

      if (mealsRes.status === 'fulfilled') {
        const data = mealsRes.value.data;
        const mealList = Array.isArray(data)
          ? data
          : Array.isArray(data?.items)
            ? data.items
            : Array.isArray(data?.meals)
              ? data.meals
              : Array.isArray(data?.data)
                ? data.data
                : [];
        setMeals(mealList);
      }

      if (healthRes.status === 'fulfilled') {
        const healthData = healthRes.value.data;

        const goal =
          healthData?.calorieGoal ||
          healthData?.goalCalories ||
          healthData?.caloriesGoal;

        if (goal) {
          setCalorieGoal(Number(goal));
        }
      }
    } catch (error) {
      console.error('Erro ao carregar dados do dashboard:', error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (user) {
      loadDashboardData();
    }
  }, [user]);

  const mealsSummary = useMemo(() => {
    const today = new Date();

    const total = meals.length;

    const todayCount = meals.filter((meal) => {
      const date = new Date(meal.eatTime);

      return (
        date.getDate() === today.getDate() &&
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear()
      );
    }).length;

    const monthCount = meals.filter((meal) => {
      const date = new Date(meal.eatTime);

      return (
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear()
      );
    }).length;

    return {
      total,
      thisMonth: monthCount,
      today: todayCount,
    };
  }, [meals]);

  const macroSummary = useMemo(() => {
    const today = new Date();

    const rawSummary = meals
      .filter((meal) => {
        const date = new Date(meal.eatTime);

        return (
          date.getDate() === today.getDate() &&
          date.getMonth() === today.getMonth() &&
          date.getFullYear() === today.getFullYear()
        );
      })
      .reduce(
        (acc, meal) => {
          acc.carbs += meal.totals.carbs;
          acc.proteins += meal.totals.proteins;
          acc.fats += meal.totals.fats;
          acc.calories += meal.totals.calories;

          return acc;
        },
        {
          carbs: 0,
          proteins: 0,
          fats: 0,
          calories: 0,
        },
      );

    return {
      carbs: Number(rawSummary.carbs.toFixed(1)),
      proteins: Number(rawSummary.proteins.toFixed(1)),
      fats: Number(rawSummary.fats.toFixed(1)),
      calories: Math.round(rawSummary.calories),
      caloriesGoal: calorieGoal,
    };
  }, [meals, calorieGoal]);

  if (!user) {
    return <></>;
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center w-full h-full bg-[#EBE6DD]">
        <span className="text-[#596353]">Carregando...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#EBE6DD] p-6 md:p-10 text-[#3B4E27]">
      <div className="flex flex-col gap-6 w-full max-w-[1200px] mx-auto mb-8">
        <Header
          drawerId={drawerId}
          userName={user.name}
          avatarUrl={user.avatarUrl}
        />

        <MacroStatsBar summary={macroSummary} />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-6 items-stretch">
          <TotalMealsCard summary={mealsSummary} />
          <AddMealCard onSelectCategory={modal.openWith} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <WaterTracker />
          <WorkoutCheckIn />
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <h2 className="text-lg font-semibold mb-4 text-[#3B4E27]">
            Dados de Saúde e Meta
          </h2>
          <HealthForm />
        </div>

        <MealsTable meals={meals} />
        <MealsList meals={meals} />
      </div>

      <MealFab onSelectCategory={modal.openWith} />

      <AddMealModal
        open={modal.open}
        typeMeal={modal.selectedCategory}
        onClose={modal.close}
        onSave={modal.close}
        onMealCreated={loadDashboardData}
      />
    </div>
  );
}
