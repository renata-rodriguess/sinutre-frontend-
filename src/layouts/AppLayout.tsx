import { Outlet } from 'react-router-dom';
import { Sidebar } from '@/components/layout/Sidebar';

const DRAWER_ID = 'main-drawer';

export function AppLayout() {
  return (
    <div className="drawer lg:drawer-open bg-[#EBE6DD] text-[#3B4E27] min-h-screen">
      <input
        id={DRAWER_ID}
        type="checkbox"
        className="drawer-toggle"
      />

      <div className="drawer-content flex flex-col w-full bg-[#EBE6DD]">
        <Outlet />
      </div>

      <Sidebar drawerId={DRAWER_ID} />
    </div>
  );
}