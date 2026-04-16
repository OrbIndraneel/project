import { memo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Home, List, Bell, MapPin, Trophy, LogOut, Menu, X } from "lucide-react";
import { cn } from "../../lib/utils";
import { useAppContext } from "../../context/AppContext";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export const AppLayout = memo(function AppLayout({ children }) {
  const { user, logout } = useAppContext();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const handleLogout = (e) => {
    e.preventDefault();
    logout();
    navigate('/login');
  };

  const volunteerLinks = [
    { label: "Dashboard", href: "/volunteer", icon: Home },
    { label: "Discovery", href: "/volunteer/tasks", icon: List },
    { label: "My Tasks", href: "/volunteer/my-tasks", icon: MapPin },
    { label: "Leaderboard", href: "/leaderboard", icon: Trophy },
  ];

  const ngoLinks = [
    { label: "Dashboard", href: "/ngo", icon: Home },
    { label: "Deploy", href: "/ngo/post", icon: List },
    { label: "Intel", href: "/leaderboard", icon: Trophy },
  ];

  const links = user?.role === 'volunteer' ? volunteerLinks : ngoLinks;

  const isActivePath = (href) => {
    if (href === '/volunteer' || href === '/ngo') return location.pathname === href;
    return location.pathname.startsWith(href);
  };

  return (
    <div className="flex flex-col min-h-screen w-full font-[Inter,system-ui,sans-serif]" style={{ background: '#f0f4f8' }}>

      {/* Subtle page tint — single static element, no animations */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-100 via-[#eef4f5] to-[#e8f4f3]" />
      </div>

      {/* Sticky Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200/70 bg-white/90 backdrop-blur-md shadow-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary text-white font-black text-sm shadow-md">
              R
            </div>
            <span className="text-base font-black tracking-tight text-primary hidden sm:block">ResQMate</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {links.map(link => {
              const isActive = isActivePath(link.href);
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-1.5",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-slate-500 hover:text-slate-800 hover:bg-slate-100"
                  )}
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-2">
            {/* Bell/Alerts */}
            <Link to="/alerts" className="hidden sm:flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors relative" title="View Alerts">
              <Bell className="h-4.5 w-4.5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-destructive shadow-[0_0_0_2px_rgba(255,255,255,1)]" />
            </Link>

            {/* Profile */}
            <div className="hidden md:block relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-2 h-9 pl-2 pr-3 rounded-lg hover:bg-slate-100 transition-colors focus:outline-none"
              >
                <div className="h-7 w-7 rounded-md bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-white font-black text-xs shadow-sm">
                  {user?.name?.[0] || 'V'}
                </div>
                <span className="text-sm font-semibold text-slate-700 hidden lg:block">{user?.name || 'Guest'}</span>
              </button>

              <AnimatePresence>
                {profileDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white shadow-lg p-1.5 origin-top-right"
                  >
                    <div className="px-3 py-2.5 border-b border-slate-100 mb-1">
                      <p className="text-sm font-bold text-slate-800">{user?.name}</p>
                      <p className="text-xs uppercase tracking-widest font-semibold text-slate-400 mt-0.5">{user?.role}</p>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors font-semibold"
                    >
                      <LogOut className="h-4 w-4" /> Sign Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Toggle */}
            <button
              className="md:hidden h-9 w-9 flex items-center justify-center text-slate-500 hover:bg-slate-100 rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="fixed inset-0 bg-black/30 z-[60]"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 220 }}
              className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 rounded-t-2xl shadow-xl z-[70]"
            >
              <div className="p-5">
                <div className="flex justify-between items-center mb-5">
                  <h2 className="text-lg font-black text-slate-800">Navigation</h2>
                  <button onClick={() => setMobileMenuOpen(false)} className="p-1.5 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors">
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <nav className="flex flex-col gap-1">
                  {links.map((link) => {
                    const isActive = isActivePath(link.href);
                    return (
                      <Link
                        key={link.href}
                        to={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          "flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold transition-all",
                          isActive ? "bg-primary/10 text-primary" : "text-slate-600 hover:bg-slate-100"
                        )}
                      >
                        <link.icon className="h-4.5 w-4.5" />
                        {link.label}
                      </Link>
                    );
                  })}
                </nav>
                <div className="mt-5 pt-5 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-white font-black shadow-sm">
                      {user?.name?.[0] || 'V'}
                    </div>
                    <div>
                      <span className="text-sm font-bold text-slate-800 block">{user?.name || 'Guest'}</span>
                      <span className="text-xs uppercase tracking-widest font-semibold text-slate-400">{user?.role || 'user'}</span>
                    </div>
                  </div>
                  <button
                    onClick={(e) => { setMobileMenuOpen(false); handleLogout(e); }}
                    className="p-2.5 text-red-500 bg-red-50 rounded-xl hover:bg-red-100 transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 w-full mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="w-full"
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
});
