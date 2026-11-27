import type { Icon } from '@phosphor-icons/react';

interface MealActionButtonProps {
  label: string;
  Icon: Icon;
  onClick?: () => void;
}

export function MealActionButton({
  label,
  Icon,
  onClick,
}: MealActionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="btn bg-white hover:bg-[#556B2F] text-[#3B4E27] hover:text-white border border-[#D5CEBF] hover:border-[#556B2F] flex flex-col items-center justify-center gap-2 h-auto py-4 shadow-sm transition-all duration-200 group"
    >
      <Icon size={24} className="text-[#556B2F] group-hover:text-white transition-colors" />
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
}