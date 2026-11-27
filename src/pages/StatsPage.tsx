import { useState, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { api } from '@/lib/api';

interface StatsPageProps {
  drawerId?: string;
}

interface HealthData {
  weight?: number;
  height?: number;
  calorieGoal?: number;
}

interface Meal {
  eatTime: string;
  totals: {
    calories: number;
  };
}

export function StatsPage({ drawerId = '' }: StatsPageProps) {
  const [healthData, setHealthData] = useState<HealthData | null>(null);
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadStatsData() {
    try {
      setLoading(true);
      const [healthRes, mealsRes] = await Promise.allSettled([
        api.get('/health-data/health'),
        api.get('/meals'),
      ]);

      if (healthRes.status === 'fulfilled') {
        setHealthData(healthRes.value.data);
      }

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
    } catch (error) {
      console.error('Erro ao carregar dados de estatísticas:', error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStatsData();
  }, []);

  const weight = healthData?.weight || 0;
  const height = healthData?.height || 0;
  const imc = height > 0 ? weight / (height * height) : 0;

  function getImcClassification(value: number) {
    if (value === 0) return { text: 'Não informado', color: 'text-gray-500 bg-gray-100' };
    if (value < 18.5) return { text: 'Abaixo do peso', color: 'text-blue-600 bg-blue-50' };
    if (value < 25) return { text: 'Peso normal', color: 'text-green-600 bg-green-50' };
    if (value < 30) return { text: 'Sobrepeso', color: 'text-yellow-600 bg-yellow-50' };
    return { text: 'Obesidade', color: 'text-red-600 bg-red-50' };
  }

  const imcInfo = getImcClassification(imc);

  const calorieGoal = healthData?.calorieGoal || 2000;

  const last7DaysCalories = (() => {
    const today = new Date();
    const past7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      return d.toDateString();
    });

    const dailyTotals: { [key: string]: number } = {};
    past7Days.forEach((dateStr) => {
      dailyTotals[dateStr] = 0;
    });

    meals.forEach((meal) => {
      const mealDate = new Date(meal.eatTime).toDateString();
      if (dailyTotals[mealDate] !== undefined) {
        dailyTotals[mealDate] += meal.totals.calories;
      }
    });

    const values = Object.values(dailyTotals);
    const sum = values.reduce((acc, val) => acc + val, 0);
    return Math.round(sum / 7);
  })();

  const isCalorieExceeded = last7DaysCalories > calorieGoal;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#EBE6DD]">
        <span className="text-[#3B4E27] font-medium">Carregando métricas...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#EBE6DD] p-6 md:p-10 text-[#3B4E27]">
      <div className="flex flex-col gap-6 w-full max-w-[1200px] mx-auto mb-8">
        <Header drawerId={drawerId} userName="Métricas" avatarUrl="" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-bold mb-2 text-[#3B4E27]">Índice de Massa Corporal (IMC)</h2>
              <p className="text-sm text-gray-500 mb-6">Baseado no seu peso e altura cadastrados.</p>
              
              <div className="flex items-baseline gap-4 mb-4">
                <span className="text-4xl font-extrabold text-[#3B4E27]">
                  {imc > 0 ? imc.toFixed(2) : '--'}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${imcInfo.color}`}>
                  {imcInfo.text}
                </span>
              </div>
            </div>

            <div className="text-xs text-gray-400 border-t pt-4">
              Peso: {weight ? `${weight} kg` : 'Não cadastrado'} | Altura: {height ? `${height} m` : 'Não cadastrada'}
            </div>
          </div>

          <div className={`p-6 rounded-2xl shadow-sm flex flex-col justify-between transition-colors ${
            isCalorieExceeded ? 'bg-red-50 border border-red-200' : 'bg-white'
          }`}>
            <div>
              <h2 className="text-xl font-bold mb-2 text-[#3B4E27]">Média Calórica (7 Dias)</h2>
              <p className="text-sm text-gray-500 mb-6">Consumo médio diário comparado à sua meta.</p>

              <div className="flex items-baseline gap-3 mb-4">
                <span className={`text-4xl font-extrabold ${isCalorieExceeded ? 'text-red-700' : 'text-[#3B4E27]'}`}>
                  {last7DaysCalories} <span className="text-lg font-normal">kcal/dia</span>
                </span>
                <span className="text-sm text-gray-600">
                  Meta: {calorieGoal} kcal
                </span>
              </div>
            </div>

            <div className={`text-sm font-medium pt-4 border-t ${
              isCalorieExceeded ? 'text-red-600 border-red-200' : 'text-green-700 border-gray-100'
            }`}>
              {isCalorieExceeded
                ? '⚠️ A sua média calórica superou a meta estabelecida nos últimos 7 dias.'
                : '✔ A sua média calórica está dentro ou abaixo da meta estabelecida.'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}