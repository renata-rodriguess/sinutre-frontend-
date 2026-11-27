import { Plant } from '@phosphor-icons/react';

interface SidebarBrandProps {
  expanded: boolean;
}

export function SidebarBrand({ expanded }: SidebarBrandProps) {
  return (
    <div
      className={`flex items-center w-full h-20 border-b border-[#D5CEBF] ${
        expanded ? 'justify-start px-6' : 'justify-center'
      }`}
    >
      <Plant size={28} weight="fill" className="text-[#556B2F]" />
      {expanded && <span className="ml-3 font-bold text-lg text-[#3B4E27]">SiNutre</span>}
    </div>
  );
}