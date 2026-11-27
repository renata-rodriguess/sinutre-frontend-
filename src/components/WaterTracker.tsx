import { useState } from 'react';

export function WaterTracker() {
  const [waterMl, setWaterMl] = useState(0);

  const addWater = () => {
    setWaterMl((prev) => Math.min(prev + 250, 2000));
  };

  const removeWater = () => {
    setWaterMl((prev) => Math.max(prev - 250, 0));
  };

  return (
    <div className="bg-white/70 backdrop-blur-md p-6 rounded-2xl border border-[#D5CEBF] shadow-sm flex flex-col justify-between h-full">
      <div>
        <div className="flex justify-between items-center mb-1">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#3B4E27]">
            Hidratação Diária
          </h3>
          <span className="text-xs font-bold text-[#556B2F]">
            {waterMl}ml / 2000ml
          </span>
        </div>

        <p className="text-xs text-[#7A8571] mb-4">
          Mantenha o consumo de água regular.
        </p>

        <div className="w-full bg-[#E2DDD3] h-2.5 rounded-full overflow-hidden mb-6">
          <div
            className="bg-[#556B2F] h-full transition-all duration-300"
            style={{ width: `${(waterMl / 2000) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={addWater}
          className="py-3 bg-white border border-[#D5CEBF] hover:bg-[#556B2F] hover:text-white hover:border-[#556B2F] text-[#3B4E27] rounded-xl font-medium transition text-xs shadow-sm"
        >
          + 250ml
        </button>

        <button
          onClick={removeWater}
          disabled={waterMl === 0}
          className="py-3 bg-white border border-[#D5CEBF] hover:bg-[#556B2F] hover:text-white hover:border-[#556B2F] text-[#3B4E27] rounded-xl font-medium transition text-xs shadow-sm disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-[#3B4E27]"
        >
          − 250ml
        </button>
      </div>
    </div>
  );
}
