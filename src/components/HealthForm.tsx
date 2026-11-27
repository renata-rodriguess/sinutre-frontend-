import React, { useState, useEffect } from 'react';
import { api } from '@/lib/api';

export function HealthForm() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [calorieGoal, setCalorieGoal] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    async function fetchHealthData() {
      try {
        const response = await api.get('/health-data/health');
        if (response.data) {
          if (response.data.weight) setWeight(String(response.data.weight));
          
          if (response.data.height) {
            setHeight(String(response.data.height));
          }
          if (response.data.calorieGoal || response.data.goalCalories || response.data.caloriesGoal) {
            setCalorieGoal(String(response.data.calorieGoal || response.data.goalCalories || response.data.caloriesGoal));
          }
        }
      } catch (error) {
        console.log('Nenhum dado de saúde anterior encontrado ou erro ao carregar.');
      } finally {
        setFetching(false);
      }
    }

    fetchHealthData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setIsError(false);

    const w = Number(weight);
    const h = Number(height);
    const c = Number(calorieGoal);

    if (isNaN(w) || w <= 0 || isNaN(h) || h <= 0 || isNaN(c) || c <= 0) {
      setMessage('Por favor, preencha todos os campos com valores válidos.');
      setIsError(true);
      return;
    }

    setLoading(true);

    try {
      
      const formattedHeight = h > 3 ? h / 100 : h;

      await api.post('/health-data/health', {
        weight: w,
        height: formattedHeight,
        calorieGoal: c,
      });

      setMessage('Dados atualizados com sucesso!');
      setIsError(false);
      
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (error: any) {
      console.error('Detalhe do erro da API:', error.response?.data || error);
      const serverMsg = error.response?.data?.message || error.response?.data?.error;
      setMessage(serverMsg ? `Erro do servidor: ${JSON.stringify(serverMsg)}` : 'Erro ao salvar os dados. Tente novamente.');
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return <div className="text-sm text-gray-500">Carregando dados de saúde...</div>;
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label className="block text-sm font-medium text-[#3B4E27] mb-1">Peso (kg):</label>
        <input
          type="number"
          step="0.1"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          placeholder="Ex: 70.5"
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#3B4E27]"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-[#3B4E27] mb-1">Altura (m ou cm):</label>
        <input
          type="number"
          step="0.01"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          placeholder="Ex: 1.75 ou 175"
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#3B4E27]"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-[#3B4E27] mb-1">Meta Calórica Diária (kcal):</label>
        <input
          type="number"
          value={calorieGoal}
          onChange={(e) => setCalorieGoal(e.target.value)}
          placeholder="Ex: 2000"
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#3B4E27]"
          required
        />
      </div>

      {message && (
        <p className={`text-sm font-medium ${isError ? 'text-red-600' : 'text-green-600'}`}>
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 bg-[#3B4E27] text-white font-semibold rounded-lg hover:bg-[#2d3c1e] transition-colors disabled:opacity-50"
      >
        {loading ? 'Salvando...' : 'Salvar Alterações'}
      </button>
    </form>
  );
}