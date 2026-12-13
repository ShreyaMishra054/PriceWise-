import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Bell,
  Heart,
  LineChart,
  LogOut,
  Menu,
  Scale,
  ShieldCheck,
  Sparkles,
  Tag,
  User as UserIcon,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'Categories', to: '/categories' },
    { label: 'Deals', to: '/deals', icon: Tag },
    { label: 'Price Alerts', to: '/alerts', icon: Bell },
    { label: 'Price History', to: '/price-history', icon: LineChart },
    { label: 'Compare', to: '/compare', icon: Scale },
    { label: 'Wishlist', to: '/wishlist', icon: Heart },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-pw-border bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pw-primary text-white shadow-sm group-hover:bg-pw-primary-hover transition-colors">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight text-pw-text">
              Price<span className="text-pw-primary">Wise</span>
            </span>
            <span className="hidden sm:block text-[10px] font-medium uppercase tracking-wider text-pw-muted -mt-1">
              Smart Comparison
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-pw-secondary text-pw-primary font-semibold'
                    : 'text-pw-text hover:bg-pw-surface hover:text-pw-primary'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          {user?.role === 'ADMIN' && (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `ml-1 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-pw-primary text-white'
                    : 'bg-pw-surface text-pw-primary border border-purple-200 hover:bg-pw-secondary'
                }`
              }
            >
              <ShieldCheck className="h-4 w-4" />
              Admin
            </NavLink>
          )}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5">
          {user ? (
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-2 rounded-xl bg-pw-surface px-3 py-1.5 border border-purple-100">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-pw-secondary text-pw-primary">
                  <UserIcon className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-semibold text-pw-text leading-tight">{user.name}</p>
                  <p className="text-[10px] font-medium text-pw-muted uppercase">{user.role}</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-pw-border bg-white px-3 py-2 text-xs font-semibold text-pw-text hover:bg-pw-surface hover:text-pw-primary transition-colors"
                title="Log out"
              >
                <LogOut className="h-3.5 w-3.5" />
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-xl px-4 py-2 text-sm font-semibold text-pw-text hover:bg-pw-surface hover:text-pw-primary transition-colors"
              >
                Login
              </Link>
              <Link to="/register" className="pw-btn-primary">
                Sign Up
              </Link>
            </>
          )}
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden rounded-xl border border-pw-border p-2 text-pw-text hover:bg-pw-surface"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-pw-border bg-white px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                  isActive ? 'bg-pw-secondary text-pw-primary font-semibold' : 'text-pw-text hover:bg-pw-surface'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          {user?.role === 'ADMIN' && (
            <NavLink
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold bg-pw-surface text-pw-primary"
            >
              Admin Console
            </NavLink>
          )}
          <div className="pt-2 border-t border-pw-border flex gap-2">
            {user ? (
              <button onClick={handleLogout} className="pw-btn-secondary w-full">
                Logout ({user.name})
              </button>
            ) : (
              <>
                <Link to="/login" onClick={() => setMobileOpen(false)} className="pw-btn-secondary flex-1">
                  Login
                </Link>
                <Link to="/register" onClick={() => setMobileOpen(false)} className="pw-btn-primary flex-1">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
