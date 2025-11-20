import { NavLink } from 'react-router-dom';

type SidebarProps = {
  role: 'patient' | 'doctor' | 'admin';
};

const navByRole: Record<SidebarProps['role'], { label: string; href: string }[]> = {
  patient: [
    { label: 'Dashboard', href: '/patient' },
    { label: 'Appointments', href: '/patient/appointments' },
    { label: 'Prescriptions', href: '/patient/prescriptions' }
  ],
  doctor: [
    { label: 'Schedule', href: '/doctor' },
    { label: 'Prescriptions', href: '/doctor/prescriptions' },
    { label: 'Records', href: '/doctor/records' }
  ],
  admin: [
    { label: 'Overview', href: '/admin' },
    { label: 'Inventory', href: '/admin/inventory' },
    { label: 'Notifications', href: '/admin/notifications' }
  ]
};

const Sidebar = ({ role }: SidebarProps) => (
  <aside className="w-60 bg-slate-900 text-white min-h-screen p-6 space-y-8">
    <div>
      <p className="text-sm uppercase tracking-wide text-slate-400">SHAPTS</p>
      <p className="text-xl font-semibold">{role.toUpperCase()}</p>
    </div>
    <nav className="space-y-2">
      {navByRole[role].map((item) => (
        <NavLink
          key={item.href}
          to={item.href}
          className={({ isActive }) =>
            `block rounded-lg px-3 py-2 font-medium ${isActive ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5'}`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  </aside>
);

export default Sidebar;

