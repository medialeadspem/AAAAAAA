import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

export function AppLayout() {
  return (
    <div className="min-h-screen bg-background text-on-surface flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar />
        <main className="ml-64 pt-16 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
