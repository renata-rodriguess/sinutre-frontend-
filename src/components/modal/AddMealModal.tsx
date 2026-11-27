import { useState, useEffect, useMemo } from 'react';
import type { MealCategory } from '@/types/meal';
import { MEAL_CATEGORIES } from '@/constants/mealCategories';
import { api } from '@/lib/api';

interface AddMealModalProps {
  open: boolean;
  typeMeal: MealCategory | null;
  onClose: () => void;
  onSave: () => void;
  onMealCreated?: () => void;
}

export function AddMealModal({
  open,
  typeMeal,
  onClose,
  onSave,
  onMealCreated,
}: AddMealModalProps) {
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<MealCategory>(typeMeal || 'breakfast');
  const [eatTime, setEatTime] = useState('');
  const [items, setItems] = useState<{ name: string; grams: number; calories: number; carbs: number; proteins: number; fats: number }[]>([]);
  
  const [itemName, setItemName] = useState('');
  const [itemGrams, setItemGrams] = useState('');

  useEffect(() => {
    if (typeMeal) {
      setCategory(typeMeal);
    }
  }, [typeMeal]);

  const totals = useMemo(() => {
    return items.reduce(
      (acc, item) => {
        acc.calories += item.calories;
        acc.carbs += item.carbs;
        acc.proteins += item.proteins;
        acc.fats += item.fats;
        return acc;
      },
      { calories: 0, carbs: 0, proteins: 0, fats: 0 }
    );
  }, [items]);

  if (!open) return null;

  const handleAddItem = () => {
    if (!itemName || !itemGrams) return;
    const grams = Number(itemGrams);
    const lowerName = itemName.toLowerCase().trim();

    let calPerGram = 1.5;
    let carbPerGram = 0.2;
    let protPerGram = 0.1;
    let fatPerGram = 0.05;

    if (lowerName.includes('cuscuz')) {
      calPerGram = 1.13;
      carbPerGram = 0.24;
      protPerGram = 0.027;
      fatPerGram = 0.007;
    } else if (lowerName.includes('ovo')) {
      calPerGram = 1.45;
      carbPerGram = 0.007;
      protPerGram = 0.127;
      fatPerGram = 0.09;
    } else if (lowerName.includes('frango') || lowerName.includes('coxa')) {
      calPerGram = 1.85;
      carbPerGram = 0;
      protPerGram = 0.18;
      fatPerGram = 0.12;
    } else if (lowerName.includes('uva')) {
      calPerGram = 0.68;
      carbPerGram = 0.175;
      protPerGram = 0.006;
      fatPerGram = 0.002;
    }

    const newItem = {
      name: itemName,
      grams,
      calories: Math.round(grams * calPerGram),
      carbs: Math.round(grams * carbPerGram * 10) / 10,
      proteins: Math.round(grams * protPerGram * 10) / 10,
      fats: Math.round(grams * fatPerGram * 10) / 10,
    };

    setItems([...items, newItem]);
    setItemName('');
    setItemGrams('');
  };

  const handleSaveMeal = async () => {
    try {
      const formattedEatTime = eatTime ? new Date(eatTime).toISOString() : new Date().toISOString();

      const mealData = {
        type: category,
        description: description.trim() || 'Refeição',
        eatTime: formattedEatTime,
        items: items.map((item) => ({
          name: item.name,
          grams: Number(item.grams),
          calories: item.calories,
          carbs: item.carbs,
          proteins: item.proteins,
          fats: item.fats,
        })),
      };

      const response = await api.post('/meals', mealData);
      
      if (onMealCreated) onMealCreated();
      onSave();
      onClose();
    } catch (error: any) {
      console.error('Erro detalhado ao salvar refeição:', error.response?.data || error.message);
      alert('Erro ao salvar refeição. Verifique o console (F12).');
    }
  };

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-[#EBE6DD] border border-[#D5CEBF] rounded-3xl w-full max-w-3xl p-6 lg:p-8 shadow-xl text-[#3B4E27] flex flex-col gap-6 my-8">
        
        <div className="flex justify-between items-center border-b border-[#D5CEBF] pb-4">
          <h2 className="text-xl lg:text-2xl font-extrabold text-[#3B4E27]">
            Adicionar Refeição
          </h2>
          <button 
            onClick={onClose}
            className="text-[#7A8571] hover:text-[#3B4E27] text-sm font-bold uppercase transition"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 bg-white/70 p-4 rounded-2xl border border-[#D5CEBF]">
          <div className="flex flex-col">
            <span className="text-[11px] font-bold text-[#7A8571] uppercase">Carboidratos</span>
            <span className="text-lg font-extrabold mt-1">{totals.carbs} g</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-bold text-[#7A8571] uppercase">Proteínas</span>
            <span className="text-lg font-extrabold mt-1">{totals.proteins} g</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-bold text-[#7A8571] uppercase">Gorduras</span>
            <span className="text-lg font-extrabold mt-1">{totals.fats} g</span>
          </div>
          <div className="flex flex-col text-white p-3 rounded-xl shadow-sm" style={{ backgroundColor: '#556B2F' }}>
            <span className="text-[10px] font-bold uppercase opacity-80">Calorias</span>
            <span className="text-lg font-extrabold mt-0.5">{totals.calories} kcal</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold uppercase text-[#7A8571]">Descrição</label>
            <input
              type="text"
              placeholder="Ex: Almoço pós treino"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-white border border-[#D5CEBF] rounded-xl px-4 py-2.5 text-sm text-[#3B4E27] focus:outline-none focus:border-[#556B2F]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold uppercase text-[#7A8571]">Categoria</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as MealCategory)}
              className="bg-white border border-[#D5CEBF] rounded-xl px-4 py-2.5 text-sm text-[#3B4E27] focus:outline-none focus:border-[#556B2F]"
            >
              {MEAL_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold uppercase text-[#7A8571]">Data e horário</label>
            <input
              type="datetime-local"
              value={eatTime}
              onChange={(e) => setEatTime(e.target.value)}
              className="bg-white border border-[#D5CEBF] rounded-xl px-4 py-2.5 text-sm text-[#3B4E27] focus:outline-none focus:border-[#556B2F]"
            />
          </div>
        </div>

        <div className="bg-white/50 p-4 rounded-2xl border border-[#D5CEBF] flex flex-col gap-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#3B4E27]">Itens da Refeição</h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr_auto] gap-3 items-end">
            <input
              type="text"
              placeholder="Digite um alimento"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              className="bg-white border border-[#D5CEBF] rounded-xl px-4 py-2 text-sm text-[#3B4E27] focus:outline-none focus:border-[#556B2F]"
            />
            <input
              type="number"
              placeholder="Grams (g)"
              value={itemGrams}
              onChange={(e) => setItemGrams(e.target.value)}
              className="bg-white border border-[#D5CEBF] rounded-xl px-4 py-2 text-sm text-[#3B4E27] focus:outline-none focus:border-[#556B2F]"
            />
            <button
              type="button"
              onClick={handleAddItem}
              className="text-white font-bold text-xs uppercase px-5 py-2.5 rounded-xl transition shadow-sm"
              style={{ backgroundColor: '#556B2F' }}
            >
              Adicionar
            </button>
          </div>

          <div className="grid grid-cols-6 gap-2 pt-3 pb-1 px-2 text-[11px] font-bold uppercase text-[#7A8571] border-b border-[#D5CEBF] mt-2">
            <span>Alimento</span>
            <span className="text-center">Quantidade</span>
            <span className="text-center">Calorias</span>
            <span className="text-center">Carboidratos</span>
            <span className="text-center">Proteínas</span>
            <span className="text-right">Gordura</span>
          </div>

          {items.length > 0 && (
            <div className="flex flex-col gap-2 max-h-36 overflow-y-auto">
              {items.map((item, index) => (
                <div key={index} className="grid grid-cols-6 gap-2 items-center bg-white px-3 py-2 rounded-xl border border-[#D5CEBF] text-xs text-[#3B4E27]">
                  <span className="font-bold truncate">{item.name}</span>
                  <span className="text-center text-[#7A8571]">{item.grams}g</span>
                  <span className="text-center font-bold">{item.calories}</span>
                  <span className="text-center">{item.carbs}g</span>
                  <span className="text-center">{item.proteins}g</span>
                  <span className="text-right">{item.fats}g</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-end items-center gap-3 pt-4 border-t border-[#D5CEBF]">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#7A8571] hover:text-[#3B4E27] transition"
          >
            Cancelar
          </button>
          <button
            onClick={handleSaveMeal}
            className="text-white px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider shadow-sm transition"
            style={{ backgroundColor: '#556B2F' }}
          >
            Salvar Refeição
          </button>
        </div>

      </div>
    </div>
  );
}