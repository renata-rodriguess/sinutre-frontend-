import { List } from '@phosphor-icons/react';

interface SimpleHeaderProps {
  title: string;
  subtitle?: string;
}

const DRAWER_ID = 'main-drawer';

export function SimpleHeader({ title, subtitle }: SimpleHeaderProps) {
  return (
    <header className="flex flex-col justify-items-start items-start gap-2 text-[#3B4E27]">
      <div className="flex-none lg:hidden">
        <label
          htmlFor={DRAWER_ID}
          className="btn btn-square btn-ghost drawer-button text-[#3B4E27]"
          aria-label="Abrir menu"
        >
          <List size={24} />
        </label>
      </div>

      <h1 className="text-base lg:text-4xl font-bold tracking-tight text-[#3B4E27]">
        {title}
      </h1>
      {subtitle && (
        <p className="text-sm lg:text-base text-[#7A8571]">
          {subtitle}
        </p>
      )}
    </header>
  );
}