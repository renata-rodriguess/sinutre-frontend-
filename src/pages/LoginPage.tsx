import React from 'react';

export function LoginPage() {
  const handleGithubLogin = () => {
    window.location.href = 'http://localhost:3333/auth/github';
  };

  return (
    <div className="min-h-screen bg-[#EBE6DD] flex flex-col justify-between p-6 md:p-12 relative overflow-hidden">
      
      <div className="relative z-10 flex items-center gap-3">
        <h1 className="text-3xl md:text-4xl font-bold text-[#3B4E27] tracking-tight">
          SiNutre
        </h1>
      </div>

      <div className="relative z-10 flex-1 flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto w-full py-8 gap-12">
        
        <div className="w-full md:w-1/2 flex justify-center items-center">
          <div className="relative p-3 bg-transparent rounded-3xl border-2 border-[#556B2F] shadow-sm flex flex-col items-center max-w-md w-full">
            <img 
              src="/vida saudável.png" 
              alt="Alimentação e Saúde SiNutre" 
              className="w-full h-auto object-contain max-h-[350px] rounded-2xl"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          </div>
        </div>

        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#3B4E27] tracking-tight">
            Bem-vindo(a)!
          </h2>
          <p className="text-[#596353] mt-3 text-base md:text-lg max-w-sm">
            Faça login com seu Github para começar sua jornada rumo a uma vida mais saudável.
          </p>

          <div className="mt-8 w-full max-w-xs">
            <button
              onClick={handleGithubLogin}
              className="w-full flex items-center justify-center gap-3 bg-black text-white hover:bg-gray-800 font-medium py-3.5 px-6 rounded-xl transition-all duration-200 shadow-md group"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              <span>Entrar com Github</span>
            </button>
          </div>
        </div>

      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto mt-8 pt-6 border-t border-[#D5CEBF] flex flex-col md:flex-row items-center justify-around gap-6 text-center text-sm font-medium text-[#4A5D33]">
        
        <div className="flex items-center gap-3">
          <span>Alimentação Equilibrada</span>
        </div>

        <div className="hidden md:block h-6 w-[1px] bg-[#D5CEBF]"></div>

        <div className="flex items-center gap-3">
          <span>Atividade Física</span>
        </div>

        <div className="hidden md:block h-6 w-[1px] bg-[#D5CEBF]"></div>

        <div className="flex items-center gap-3">
          <svg className="w-6 h-6 fill-[#556B2F]" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <span>Mais Saúde para Você</span>
        </div>

      </div>

    </div>
  );
}