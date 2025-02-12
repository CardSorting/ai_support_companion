import { Outlet, Link, useLocation } from 'react-router-dom';
import { Button } from '../UI/Button';
import { supabase } from '../../services/supabase';

interface NavItem {
  to: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { to: '/chat', label: 'Chat' },
  { to: '/companions', label: 'Browse Companions' },
  { to: '/companions/my', label: 'My Companions' },
  { to: '/companions/new', label: 'Create' }
];

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  const location = useLocation();
  const isActive = location.pathname === to || location.pathname.startsWith(`${to}/`);

  return (
    <Link
      to={to}
      className={`text-sm font-medium transition-colors ${
        isActive
          ? 'text-blue-600 hover:text-blue-700'
          : 'text-gray-600 hover:text-gray-900'
      }`}
    >
      {children}
    </Link>
  );
}

export function AuthenticatedLayout() {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-8">
            <h1 className="text-2xl font-bold">Matrix Mingle</h1>
            <nav className="flex gap-6">
              {NAV_ITEMS.map(item => (
                <NavLink key={item.to} to={item.to}>
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
          <Button
            variant="outline"
            onClick={() => supabase.auth.signOut()}
          >
            Sign Out
          </Button>
        </header>
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
