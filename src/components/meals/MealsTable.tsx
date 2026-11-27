import { useState } from 'react';
import { Meal } from '@/types/mealSummary';
import { api } from '@/lib/api';

interface MealsTableProps {
  meals: Meal[];
  onMealDeleted?: () => void;
}

export function MealsTable({ meals, onMealDeleted }: MealsTableProps) {
  const [deletingId, setDeletingId] = useState<number | null>(null);

  async function handleDelete(id: number) {
    if (!confirm('Deseja realmente apagar esta refeição?')) return;

    try {
      setDeletingId(id);
      
      await api.delete(`/meals/${id}`);

      if (onMealDeleted) {
        onMealDeleted();
      } else {
        window.location.reload();
      }
    } catch (error: any) {
      console.error('Erro ao apagar refeição:', error);
      alert(`Não foi possível apagar a refeição: ${error.response?.data?.message || error.message}`);
    } finally {
      setDeletingId(null);
    }
  }

  if (!meals || meals.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-2xl border border-[#D5CEBF] shadow-sm overflow-hidden mt-6 text-[#3B4E27]">
      <div className="overflow-x-auto">
        <table className="table w-full text-left">
          <thead>
            <tr className="border-b border-[#D5CEBF] text-[#7A8571] font-semibold text-xs uppercase bg-[#F5F2EC]">
              <th className="py-3 px-4">ID</th>
              <th className="py-3 px-4">Descrição</th>
              <th className="py-3 px-4">Data</th>
              <th className="py-3 px-4">Categoria</th>
              <th className="py-3 px-4">Total de Calorias</th>
              <th className="py-3 px-4 text-center">Ação</th>
            </tr>
          </thead>
          <tbody>
            {meals.map((meal) => (
              <tr key={meal.id} className="border-b border-[#EBE6DD] hover:bg-[#F9F8F6] transition">
                <td className="py-3 px-4 font-medium">{meal.id}</td>
                <td className="py-3 px-4">{meal.name || 'Refeição'}</td>
                <td className="py-3 px-4">
                  {new Date(meal.eatTime).toLocaleDateString('pt-BR')}
                </td>
                <td className="py-3 px-4">{meal.type || '-'}</td>
                <td className="py-3 px-4">
                  <span 
                    className="inline-block px-3 py-1 rounded-full text-xs font-semibold border"
                    style={{ color: '#556B2F', borderColor: '#556B2F', backgroundColor: '#F0F4EC' }}
                  >
                    {meal.totals.calories} kcal
                  </span>
                </td>
                <td className="py-3 px-4 text-center">
                  <button
                    onClick={() => handleDelete(meal.id)}
                    disabled={deletingId === meal.id}
                    className="btn btn-ghost btn-sm hover:bg-[#D5CEBF]/20 rounded-lg text-[#7A8571] hover:text-[#3B4E27]"
                    title="Apagar refeição"
                  >
                    {deletingId === meal.id ? '...' : '...'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}