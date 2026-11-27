import React, { useState } from 'react';
import { updateFood } from '../services/foodService';
import type { Food } from '@/types/food';

interface EditFoodModalProps {
  food: Food;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function EditFoodModal({ food, isOpen, onClose, onSuccess }: EditFoodModalProps) {
  const [name, setName] = useState(food.name);
  const [calories, setCalories] = useState(food.caloriesPer100g.toString());
  const [protein, setProtein] = useState(food.proteinPer100g.toString());
  const [carbs, setCarbs] = useState(food.carbsPer100g.toString());
  const [fat, setFat] = useState(food.fatPer100g.toString());
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!food.id) return;

    setLoading(true);
    try {
      await updateFood(food.id, {
        name,
        caloriesPer100g: Number(calories),
        proteinPer100g: Number(protein),
        carbsPer100g: Number(carbs),
        fatPer100g: Number(fat),
      });
      onSuccess();
      onClose();
    } catch (error) {
      console.error('Erro ao atualizar alimento:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-lg flex flex-col gap-4">
        <h3 className="text-xl font-bold text-[#3B4E27]">Editar Alimento</h3>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div>
            <label className="text-sm font-medium">Nome:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full p-2.5 border border-[#D5CEBF] rounded-xl mt-1"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-sm font-medium">Calorias (kcal):</label>
              <input
                type="number"
                value={calories}
                onChange={(e) => setCalories(e.target.value)}
                required
                className="w-full p-2.5 border border-[#D5CEBF] rounded-xl mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Proteínas (g):</label>
              <input
                type="number"
                value={protein}
                onChange={(e) => setProtein(e.target.value)}
                required
                className="w-full p-2.5 border border-[#D5CEBF] rounded-xl mt-1"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-sm font-medium">Carboidratos (g):</label>
              <input
                type="number"
                value={carbs}
                onChange={(e) => setCarbs(e.target.value)}
                required
                className="w-full p-2.5 border border-[#D5CEBF] rounded-xl mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Gorduras (g):</label>
              <input
                type="number"
                value={fat}
                onChange={(e) => setFat(e.target.value)}
                required
                className="w-full p-2.5 border border-[#D5CEBF] rounded-xl mt-1"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#D5CEBF] text-gray-700"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 rounded-xl bg-[#3B4E27] text-white font-medium hover:opacity-90"
            >
              {loading ? 'Salvando...' : 'Salvar Alterações'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}