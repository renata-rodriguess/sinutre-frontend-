import React, { useState } from 'react';
import { createFood } from '@/services/foodService';

interface AddFoodModalProps {
  modalId: string;
  onCreated: () => void;
}

export function AddFoodModal({ modalId, onCreated }: AddFoodModalProps) {
  const [name, setName] = useState('');
  const [caloriesPer100g, setCaloriesPer100g] = useState('');
  const [carbsPer100g, setCarbsPer100g] = useState('');
  const [proteinPer100g, setProteinPer100g] = useState('');
  const [fatPer100g, setFatPer100g] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await createFood({
        name,
        caloriesPer100g: Number(caloriesPer100g),
        carbsPer100g: Number(carbsPer100g),
        proteinPer100g: Number(proteinPer100g),
        fatPer100g: Number(fatPer100g),
      });

      setName('');
      setCaloriesPer100g('');
      setCarbsPer100g('');
      setProteinPer100g('');
      setFatPer100g('');
      
      onCreated();
      
      const modal = document.getElementById(modalId) as HTMLDialogElement;
      modal?.close();
    } catch (error) {
      console.error('Erro ao criar alimento:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <dialog id={modalId} className="modal">
      <div className="modal-box bg-white rounded-2xl p-6 max-w-md w-full shadow-lg flex flex-col gap-4">
        <h3 className="text-xl font-bold text-[#3B4E27]">Novo Alimento</h3>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div>
            <label className="text-sm font-medium">Nome:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Ex: Frango"
              className="w-full p-2.5 border border-[#D5CEBF] rounded-xl mt-1"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Calorias por 100g (kcal):</label>
            <input
              type="number"
              value={caloriesPer100g}
              onChange={(e) => setCaloriesPer100g(e.target.value)}
              required
              placeholder="Ex: 150"
              className="w-full p-2.5 border border-[#D5CEBF] rounded-xl mt-1"
            />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-sm font-medium">Carb. (g):</label>
              <input
                type="number"
                value={carbsPer100g}
                onChange={(e) => setCarbsPer100g(e.target.value)}
                required
                className="w-full p-2.5 border border-[#D5CEBF] rounded-xl mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Prot. (g):</label>
              <input
                type="number"
                value={proteinPer100g}
                onChange={(e) => setProteinPer100g(e.target.value)}
                required
                className="w-full p-2.5 border border-[#D5CEBF] rounded-xl mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Gord. (g):</label>
              <input
                type="number"
                value={fatPer100g}
                onChange={(e) => setFatPer100g(e.target.value)}
                required
                className="w-full p-2.5 border border-[#D5CEBF] rounded-xl mt-1"
              />
            </div>
          </div>
          <div className="modal-action flex justify-end gap-2 mt-4">
            <button
              type="button"
              onClick={() => (document.getElementById(modalId) as HTMLDialogElement)?.close()}
              className="px-4 py-2 rounded-xl border border-[#D5CEBF] text-gray-700"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 rounded-xl bg-[#3B4E27] text-white font-medium hover:opacity-90"
            >
              {loading ? 'Salvando...' : 'Salvar'}
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}