import { useEffect, useState } from 'react';
import { NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom';
import {
  Activity,
  FileWarning,
  MailCheck,
  Building2,
  LogOut,
  ShieldAlert,
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export function AdminGuard() {
  const [checking, setChecking] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [deniedReason, setDeniedReason] = useState<string | null>(null);

  useEffect(() => {
    async function verifyAdmin() {
      if (!isSupabaseConfigured) {
        setAdminEmail('demo-admin@keralacivic.org (Mock Mode)');
        setAuthorized(true);
        setChecking(false);
        return;
      }

      // Verify JWT server-side via getUser() rather than trusting cached session alone
      const { data: userData, error: authErr } = await supabase.auth.getUser();
      const user = userData.user;
      if (authErr || !user?.email) {
        setAuthorized(false);
        setChecking(false);
        return;
      }

      // Strict check against admin_users (protected by RLS is_admin())
      const { data: adminRow, error } = await supabase
        .from('admin_users')
        .select('email, role')
        .eq('email', user.email)
        .maybeSingle();

      if (error || !adminRow) {
        await supabase.auth.signOut();
        setDeniedReason(`Access denied for ${user.email}. Not listed in admin_users.`);
        setAuthorized(false);
      } else {
        setAdminEmail(adminRow.email);
        setAuthorized(true);
      }
      setChecking(false);
    }
    verifyAdmin();
  }, []);

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] text-sm text-slate-600">
        Verifying admin credentials...
      </div>
    );
  }

  if (deniedReason) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] p-4">
        <div className="max-w-md w-full bg-white border border-red-200 rounded-xl p-6 text-center space-y-3">
          <ShieldAlert className="w-10 h-10 text-red-600 mx-auto" />
          <h1 className="text-base font-bold text-[#0F172A]">Admin Access Blocked</h1>
          <p className="text-xs text-slate-600">{deniedReason}</p>
          <a
            href="/login"
            className="inline-block px-4 py-2 rounded-lg bg-[#0F766E] text-white text-xs font-semibold"
          >
            Return to Admin Login
          </a>
        </div>
      </div>
    );
  }

  if (!authorized) {
    return <Navigate to="/login" replace />;
  }

  return <AdminShell adminEmail={adminEmail} />;
}

function AdminShell({ adminEmail }: { adminEmail: string | null }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  const links = [
    { to: '/', label: 'Live Overview', icon: Activity },
    { to: '/reports', label: 'Reports', icon: FileWarning },
    { to: '/automations', label: 'Automations', icon: MailCheck },
    { to: '/authorities', label: 'Authorities & Regions', icon: Building2 },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-r border-slate-200 flex flex-col">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between md:block">
          <div>
            <div className="text-sm font-bold text-[#0F766E]">Sarvam Haritham Admin</div>
            <div className="text-[11px] text-slate-500 truncate mt-0.5">{adminEmail}</div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="md:hidden inline-flex items-center gap-1 text-xs font-semibold text-red-600"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>

        <nav className="flex md:flex-col overflow-x-auto p-2 gap-1 flex-1">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                    isActive
                      ? 'bg-teal-50 text-[#0F766E] border border-teal-200'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden md:block p-3 border-t border-slate-200">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6 max-w-7xl w-full mx-auto">
        <Outlet />
      </main>
    </div>
  );
}
