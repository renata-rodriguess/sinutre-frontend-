export function WorkoutCheckIn() {
  return (
    <div className="bg-white/70 backdrop-blur-md p-6 rounded-2xl border border-[#D5CEBF] shadow-sm flex flex-col justify-between h-full">
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider text-[#3B4E27]">
          Movimento e Saúde
        </h3>

        <p className="text-lg font-extrabold text-[#3B4E27] mt-3">
          20 minutos fazem diferença!
        </p>

        <p className="text-xs text-[#7A8571] mt-2 leading-relaxed">
          Uma caminhada, uma pedalada ou uma dança podem ajudar a melhorar sua saúde e seu bem-estar.
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-[#D5CEBF]">
        <p className="text-sm font-semibold text-[#556B2F]">
          Pequenos movimentos fazem parte de uma vida mais saudável.
        </p>
      </div>
    </div>
  );
}
