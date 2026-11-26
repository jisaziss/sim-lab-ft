import { type ReactNode } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { useSimLab } from '@/hooks/use-simlab';
import type { Role } from '@/lib/simlab-types';

export interface NavItem {
  id: string;
  label: string;
  count?: number;
}

export function DashboardLayout({
  activeRole,
  roleLabel,
  navItems,
  activeNavId,
  onSelectNav,
  topRightInfo,
  children,
}: {
  activeRole: Role;
  roleLabel: string;
  navItems: NavItem[];
  activeNavId: string;
  onSelectNav: (id: string) => void;
  topRightInfo?: ReactNode;
  children: ReactNode;
}) {
  const { setRole } = useSimLab();
  const navigate = useNavigate();

  const handleSwitchRole = () => {
    navigate({ to: '/masuk' });
  };

  return (
    <div className="min-h-screen bg-[#f6f4ee] flex flex-col md:flex-row text-foreground font-sans">
      {/* Sidebar */}
      <aside className="w-full md:w-64 lg:w-72 bg-[#091b30] text-white flex flex-col shrink-0 justify-between p-6 md:min-h-screen border-r border-[#152e4d]">
        <div className="flex flex-col">
          {/* Logo */}
          <Link to="/" className="inline-block mb-8 group">
            <div className="font-display text-3xl font-bold tracking-tight text-white flex items-baseline gap-1">
              SIM-LAB
            </div>
            <div className="font-display text-xs tracking-widest text-[#f5a623] font-semibold -mt-1">
              FAKULTAS TEKNIK
            </div>
          </Link>

          {/* Role Header */}
          <div className="font-display tracking-wider text-xs uppercase text-slate-400 font-semibold mb-4">
            {roleLabel}
          </div>

          {/* Nav Items */}
          <nav className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const isActive = item.id === activeNavId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectNav(item.id)}
                  className={`text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-[#1b3452] text-white shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-[#122741]'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.count !== undefined && item.count > 0 && (
                    <span className="text-xs bg-[#f05523] text-white px-2 py-0.5 rounded-full font-mono">
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Role Switcher Button */}
        <div className="pt-8 mt-6 border-t border-[#162e49]">
          <button
            type="button"
            onClick={handleSwitchRole}
            className="w-full py-2.5 px-4 rounded-full bg-[#f4efe6] hover:bg-white text-[#091b30] font-semibold text-xs tracking-wider uppercase transition-all shadow-sm text-center"
          >
            GANTI PERAN
          </button>
        </div>
      </aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="border-b border-[#e5dfd3] px-6 py-4 flex items-center justify-between bg-[#f6f4ee]">
          <div className="font-sans text-xs tracking-wider uppercase text-slate-500 font-medium hidden sm:block">
            SISTEM INFORMASI MANAJEMEN LABORATORIUM
          </div>
          <div className="flex items-center gap-3 ml-auto">
            {topRightInfo}
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-10 max-w-7xl w-full mx-auto">
          {children}
        </main>

        {/* Footer */}
        <footer className="px-6 py-4 border-t border-[#e5dfd3] text-xs text-slate-400">
          SIM-LAB FT / <span className="capitalize">{activeRole}</span>
        </footer>
      </div>
    </div>
  );
}
