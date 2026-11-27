import { NavLink } from 'react-router-dom';
import type { Icon } from '@phosphor-icons/react';

interface SidebarItemProps {
  label: string;
  Icon: Icon;
  expanded: boolean;
  to: string;
}

export function SidebarItem({
  label,
  Icon,
  to,
  expanded,
}: SidebarItemProps) {
  return (
    <li>
      <NavLink
        to={to}
        className={({ isActive }) =>
          `flex items-center gap-4 px-4 h-12 rounded-xl font-medium transition ${
            isActive 
              ? 'bg-[#556B2F] text-white shadow-sm' 
              : 'text-[#596353] hover:bg-[#D5CEBF]/40'
          }`
        }
      >
        {({ isActive }) => (
          <>
            <Icon
              size={22}
              weight={isActive ? 'fill' : 'regular'}
              className={isActive ? 'text-white' : 'text-[#556B2F]'}
            />

            {expanded && <span>{label}</span>}
          </>
        )}
      </NavLink>
    </li>
  );
}