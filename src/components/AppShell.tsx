import {
  Activity,
  BarChart3,
  Briefcase,
  ClipboardList,
  CreditCard,
  FileText,
  Grid,
  Home,
  Languages,
  LogOut,
  Moon,
  Package,
  Settings,
  ShoppingCart,
  Stethoscope,
  Sun,
  Truck,
  UserCheck,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import React, {useState} from 'react';
import {APP_ICON_DATA_URI} from '../lib/iconAsset';
import {type Lang, tr} from '../lib/i18n';
import type {AppSection, UserAccount} from '../types/pharmacy';
import {PWAInstallButton} from './PWAInstallButton';

export interface NavItem {
  id: AppSection;
  labelKey: string;
  group: 'main' | 'ops' | 'records' | 'system';
  icon: React.FC<{className?: string}>;
}

export const NAV_ITEMS: NavItem[] = [
  {id: 'dashboard', labelKey: 'dashboard', group: 'main', icon: Home},
  {id: 'pos', labelKey: 'pos', group: 'main', icon: ShoppingCart},
  {id: 'purchase', labelKey: 'purchase', group: 'main', icon: Truck},
  {id: 'po', labelKey: 'po', group: 'ops', icon: ClipboardList},
  {id: 'prescription', labelKey: 'prescription', group: 'ops', icon: Stethoscope},
  {id: 'stock', labelKey: 'stock', group: 'ops', icon: Package},
  {id: 'receipts', labelKey: 'receipts', group: 'records', icon: CreditCard},
  {id: 'income_expense', labelKey: 'income_expense', group: 'records', icon: Wallet},
  {id: 'parties', labelKey: 'parties', group: 'records', icon: Users},
  {id: 'employees', labelKey: 'employees', group: 'records', icon: Briefcase},
  {id: 'personal', labelKey: 'personal', group: 'records', icon: UserCheck},
  {id: 'reports', labelKey: 'reports', group: 'system', icon: BarChart3},
  {id: 'users_work', labelKey: 'users_work', group: 'system', icon: Activity},
  {id: 'settings', labelKey: 'settings', group: 'system', icon: Settings},
];

interface AppShellProps {
  section: AppSection;
  onSelectSection: (s: AppSection) => void;
  shopName: string;
  user: UserAccount;
  lang: Lang;
  onToggleLang: () => void;
  darkMode: boolean;
  onToggleDark: () => void;
  onLogout: () => void;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  section,
  onSelectSection,
  shopName,
  user,
  lang,
  onToggleLang,
  darkMode,
  onToggleDark,
  onLogout,
  children,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const currentNav = NAV_ITEMS.find((n) => n.id === section) || NAV_ITEMS[0];

  const handleSelect = (id: AppSection) => {
    onSelectSection(id);
    setMenuOpen(false);
  };

  return (
    <div className="min-h-[100dvh] flex flex-col lg:flex-row bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Desktop Persistent Sidebar — All 14 menus always visible */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-slate-900 text-slate-100 border-r border-slate-800 no-print z-30">
        <div className="px-4 py-4 border-b border-slate-800 flex items-center gap-3">
          <img src={APP_ICON_DATA_URI} alt="Logo" className="w-9 h-9 rounded-xl shrink-0" />
          <div className="min-w-0">
            <h1 className="text-sm font-extrabold text-white truncate">{shopName}</h1>
            <p className="text-[11px] text-slate-400 truncate">
              {user.name} · {user.role}
            </p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full min-h-[42px] px-3 rounded-xl flex items-center gap-3 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-teal-600 text-white shadow-xs'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{tr(item.labelKey, lang)}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-800 space-y-2">
          <PWAInstallButton />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleDark}
              className="flex-1 min-h-[40px] px-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-sky-300" />}
              <span>{darkMode ? 'Light' : 'Dark'}</span>
            </button>
            <button
              type="button"
              onClick={onToggleLang}
              className="flex-1 min-h-[40px] px-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5"
            >
              <Languages className="w-4 h-4 text-teal-400" />
              <span>{lang === 'en' ? 'বাংলা' : 'EN'}</span>
            </button>
          </div>
          <button
            type="button"
            onClick={onLogout}
            className="w-full min-h-[40px] px-3 rounded-xl bg-rose-600/15 hover:bg-rose-600/25 text-rose-300 text-xs font-semibold flex items-center justify-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            <span>{tr('logout', lang)}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Mobile Compact Top Header */}
        <header className="lg:hidden sticky top-0 z-30 min-h-12 pt-[env(safe-area-inset-top)] px-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 no-print">
          <div className="flex items-center gap-2 min-w-0">
            <img src={APP_ICON_DATA_URI} alt="Logo" className="w-7 h-7 rounded-lg shrink-0" />
            <span className="text-sm font-bold truncate text-slate-900 dark:text-white">
              {tr(currentNav.labelKey, lang)}
            </span>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <PWAInstallButton compact />
            <button
              type="button"
              onClick={onToggleLang}
              aria-label="Toggle language"
              className="min-w-[40px] min-h-[42px] px-1.5 flex items-center justify-center rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {lang === 'en' ? 'বাং' : 'EN'}
            </button>
            <button
              type="button"
              onClick={onToggleDark}
              aria-label="Toggle dark mode"
              className="min-w-[40px] min-h-[42px] flex items-center justify-center rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="All menus"
              className="min-w-[40px] min-h-[42px] flex items-center justify-center rounded-xl text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/50"
            >
              <Grid className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Desktop Top Bar */}
        <header className="hidden lg:flex sticky top-0 z-20 h-14 px-6 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 items-center justify-between no-print">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">{tr(currentNav.labelKey, lang)}</h2>
          </div>
          <div className="flex items-center gap-2">
            <PWAInstallButton compact />
            <button
              type="button"
              onClick={() => onSelectSection('pos')}
              className="min-h-[38px] px-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>{tr('pos', lang)}</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectSection('purchase')}
              className="min-h-[38px] px-3.5 rounded-xl bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Truck className="w-3.5 h-3.5" />
              <span>{tr('purchase', lang)}</span>
            </button>
            <button
              type="button"
              onClick={onToggleDark}
              title="Toggle Dark Mode"
              className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* Scrollable Page Content */}
        <main className="flex-1 p-3 sm:p-5 lg:p-6 pb-[calc(5.5rem+env(safe-area-inset-bottom))] lg:pb-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>

      {/* Mobile Fixed Bottom Navigation Bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-30 min-h-14 pb-[env(safe-area-inset-bottom)] bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 grid grid-cols-5 items-center no-print">
        {(
          [
            {id: 'dashboard', label: 'Home', icon: Home},
            {id: 'pos', label: 'Sale', icon: ShoppingCart},
            {id: 'purchase', label: 'Buy', icon: Truck},
            {id: 'stock', label: 'Stock', icon: Package},
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = section === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSelect(tab.id)}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 ${
                active ? 'text-teal-600 dark:text-teal-400 font-bold' : 'text-slate-500 dark:text-slate-400 font-medium'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] leading-none">{tab.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 ${
            menuOpen ? 'text-teal-600 dark:text-teal-400 font-bold' : 'text-slate-500 dark:text-slate-400 font-medium'
          }`}
        >
          <Grid className="w-5 h-5" />
          <span className="text-[10px] leading-none">Menus</span>
        </button>
      </nav>

      {/* Mobile Full-Menu Grid Sheet — Guarantees zero hidden menus */}
      {menuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end no-print"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMenuOpen(false);
          }}
        >
          <div className="w-full max-h-[85dvh] rounded-t-3xl bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{shopName}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {user.name} · {user.role} — All Menus
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = section === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className={`min-h-[56px] p-3 rounded-2xl border text-left flex items-center gap-2.5 transition-colors ${
                      active
                        ? 'bg-teal-600 text-white border-teal-600'
                        : 'bg-slate-50 dark:bg-slate-800/70 text-slate-800 dark:text-slate-100 border-slate-200 dark:border-slate-700 hover:border-teal-500'
                    }`}
                  >
                    <Icon className="w-5 h-5 shrink-0" />
                    <span className="text-xs font-bold leading-tight">{tr(item.labelKey, lang)}</span>
                  </button>
                );
              })}
            </div>

            <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-2 pb-safe">
              <div className="flex-1 min-w-[180px]">
                <PWAInstallButton />
              </div>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onLogout();
                }}
                className="min-h-[44px] px-4 rounded-xl bg-rose-600 text-white text-sm font-bold inline-flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                <span>{tr('logout', lang)}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
