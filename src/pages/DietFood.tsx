import { useEffect, useState } from 'react';
import { Plus, Trash, PencilSimple } from '@phosphor-icons/react';

import { SimpleHeader } from '@/components/layout/SimpleHeader';
import { AddFoodModal } from '@/components/modal/AddFoodModal';
import { EditFoodModal } from '@/components/EditFoodModal';

import { deleteFood, getFoods } from '@/services/foodService';
import type { Food } from '@/types/food';

const MODAL_ID = 'create-food-modal';

export function DietFoodPage() {
  const [foods, setFoods] = useState<Food[]>([]);
  const [loading, setLoading] = useState(true);

  const [editingFood, setEditingFood] = useState<Food | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  async function loadFoods() {
    try {
      const data = await getFoods();
      setFoods(data);
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteFood(foodId: number) {
    if (!window.confirm('Tem certeza que deseja excluir este alimento?')) return;

    try {
      await deleteFood(foodId);
      setFoods((prevFoods) => prevFoods.filter((f) => f.id !== foodId));
    } catch (error: any) {
      console.error('Erro ao excluir:', error);
      alert(error.response?.data?.message || 'Não foi possível excluir o alimento.');
    }
  }

  function handleOpenEdit(food: Food) {
    setEditingFood(food);
    setIsEditModalOpen(true);
  }

  useEffect(() => {
    loadFoods();
  }, []);

  return (
    <div className="w-full max-w-[1200px] mx-auto">
      <SimpleHeader
        title="Dieta"
        subtitle="Gerencie seus alimentos"
      />

      {loading ? (
        <p>Carregando...</p>
      ) : (
        <div className="grid gap-4 mt-6">
          {foods.map((food) => (
            <div
              key={food.id}
              className="card bg-white border border-[#D5CEBF] shadow-sm text-[#3B4E27] relative"
            >
              <div className="card-body">
                <div className="flex justify-between items-start">
                  <h2 className="card-title text-[#3B4E27]">
                    {food.name}
                  </h2>

                  <div className="flex items-center gap-2">
                    
                    <button
                      onClick={() => handleOpenEdit(food)}
                      className="text-blue-600 hover:text-blue-800 p-1 transition-colors"
                      title="Editar alimento"
                    >
                      <PencilSimple size={20} weight="bold" />
                    </button>

                    <button
                      onClick={() => handleDeleteFood(food.id)}
                      className="text-red-500 hover:text-red-700 p-1 transition-colors"
                      title="Excluir alimento"
                    >
                      <Trash size={20} weight="bold" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-[#3B4E27]">
                  <div>
                    <span className="block text-[11px] font-bold text-[#7A8571] uppercase">Calorias</span>
                    <span className="font-extrabold">{food.caloriesPer100g} kcal</span>
                  </div>

                  <div>
                    <span className="block text-[11px] font-bold text-[#7A8571] uppercase">Carboidratos</span>
                    <span>{food.carbsPer100g} g</span>
                  </div>

                  <div>
                    <span className="block text-[11px] font-bold text-[#7A8571] uppercase">Proteínas</span>
                    <span>{food.proteinPer100g} g</span>
                  </div>

                  <div>
                    <span className="block text-[11px] font-bold text-[#7A8571] uppercase">Gorduras</span>
                    <span>{food.fatPer100g} g</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <button
        className="btn btn-circle btn-lg fixed bottom-6 right-6 shadow-lg z-50 text-white border-none hover:opacity-90"
        style={{ backgroundColor: '#556B2F' }}
        onClick={() =>
          (
            document.getElementById(
              MODAL_ID,
            ) as HTMLDialogElement
          )?.showModal()
        }
      >
        <Plus size={24} weight="bold" />
      </button>

      <AddFoodModal
        modalId={MODAL_ID}
        onCreated={loadFoods}
      />

      {editingFood && (
        <EditFoodModal
          food={editingFood}
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          onSuccess={loadFoods}
        />
      )}
    </div>
  );
}