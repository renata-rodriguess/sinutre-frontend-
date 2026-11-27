import { SimpleHeader } from '@/components/layout/SimpleHeader';
import { useNavigate } from 'react-router-dom';
import { SignOut } from '@phosphor-icons/react';

export function SettingsPage() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('@Sinutre:token');
    navigate('/login');
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#F4F1EA]">
      <SimpleHeader title="Configurações" />
      
      <main className="flex-1 p-6 max-w-4xl mx-auto w-full flex flex-col gap-6">
   
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#E5E0D8] flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <SignOut size={24} className="text-red-600" />
            <h2 className="text-lg font-semibold text-[#3B4E27]">
              Sessão
            </h2>
          </div>
          <p className="text-sm text-gray-600">
            Encerrar a sua sessão atual neste dispositivo e voltar para a tela de login.
          </p>
          <button
            onClick={handleLogout}
            className="mt-2 w-fit py-2.5 px-5 bg-red-600 text-white font-medium rounded-xl hover:bg-red-700 transition"
          >
            Sair da Conta
          </button>
        </div>
      </main>
    </div>
  );
}