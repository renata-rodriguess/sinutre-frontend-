interface MacroStatProps {
  label: string;
  value: number;
  unit: string;
  variant?: 'default' | 'highlight' | 'danger';
  goal?: number;
  hint?: string;
}

export function MacroStat({
  label,
  value,
  unit,
  variant = 'default',
  goal,
  hint,
}: MacroStatProps) {
  const isHighlight = variant === 'highlight';
  const isDanger = variant === 'danger';

  const wrapperClasses = isHighlight
    ? 'stat text-center bg-[#556B2F] text-white border-none shadow-md rounded-2xl'
    : (isDanger) 
      ? 'stat text-center bg-red-700 text-white border-none shadow-md rounded-2xl' 
      : 'stat text-center lg:border-r border-[#D5CEBF]';
  
  const valueMutedClass = isHighlight || isDanger ? 'text-white/80' : 'text-[#7A8571]';

  const titleClass = isHighlight || isDanger
    ? 'stat-title font-semibold mt-1 text-white/90'
    : 'stat-title font-semibold mt-1 text-[#7A8571]';

  const descClass = isHighlight || isDanger
    ? 'stat-desc font-medium text-white/70'
    : 'stat-desc font-medium text-[#7A8571]';

  return (
    <div className={wrapperClasses}>
      <div className="stat-value text-2xl lg:text-4xl mb-1">
        {value}
        {goal !== undefined ? (
          <span className={`text-sm lg:text-xl font-normal ${valueMutedClass}`}>
            {' '}/ {goal}
          </span>
        ) : (
          <span className={`text-sm lg:text-xl font-normal ${valueMutedClass}`}>
            {unit}
          </span>
        )}
      </div>
      <div className={titleClass}>{label}</div>
      {hint && <div className={descClass}>{hint}</div>}
    </div>
  );    
}
