import type { ReactNode } from 'react';
import Sidebar from './Sidebar';
import { useAuthContext } from '../../context/AuthContext';

const DashboardLayout = ({ children }: { children: ReactNode }) => {
  const { user, logout } = useAuthContext();
  if (!user?.role) return null;
  return (
    <div className="flex">
      <Sidebar role={user.role} />
      <div className="flex-1 min-h-screen bg-slate-50">
        <header className="flex justify-between items-center px-10 py-6 border-b bg-white">
          <div>
            <p className="text-sm text-slate-500">Welcome back</p>
            <h2 className="text-2xl font-semibold text-slate-900">{user.name}</h2>
          </div>
          <button onClick={logout} className="btn-secondary">
            Logout
          </button>
        </header>
        <main className="p-8 space-y-6">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;

