import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle.jsx';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { to: '/', label: 'Home' },
    { to: '/login', label: 'Login' },
    { to: '/signup', label: 'Sign Up' },
    { to: '/dashboard', label: 'Dashboard' },
  ];

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'py-3 bg-background/80 backdrop-blur-md border-b border-border shadow-premium' 
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo / Brand */}
        <NavLink to='/' className='text-lg font-bold font-heading tracking-tightest text-foreground flex items-center gap-2'>
          <span className="w-2.5 h-2.5 rounded-full bg-primary" />
          <span>Matcher</span>
        </NavLink>

        {/* Desktop Links */}
        <div className='hidden md:flex space-x-1 items-center relative bg-neutral-900/40 p-1 rounded-full border border-border'>
          {links.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                className="relative px-4 py-1.5 text-xs font-semibold tracking-tight transition-colors duration-200"
              >
                {isActive && (
                  <motion.div
                    layoutId="active-nav-indicator"
                    className="absolute inset-0 bg-neutral-800 rounded-full z-0"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className={`relative z-10 ${isActive ? 'text-white' : 'text-neutral-400 hover:text-neutral-200'}`}>
                  {link.label}
                </span>
              </NavLink>
            );
          })}
        </div>

        <div className="hidden md:block">
          <ThemeToggle />
        </div>

        {/* Mobile Hamburger */}
        <button
          className='md:hidden p-2 rounded-lg text-neutral-400 hover:text-foreground hover:bg-neutral-900 focus:outline-none transition-colors border border-border'
          onClick={() => setMobileOpen(true)}
          aria-label='Open menu'
        >
          <Menu className='w-4 h-4' />
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black z-40"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 400, damping: 40 }}
              className='fixed inset-y-0 right-0 w-72 bg-card border-l border-border text-foreground p-6 shadow-premium z-50 flex flex-col justify-between'
            >
              <div className="space-y-6">
                <div className="flex justify-between items-center pb-4 border-b border-border">
                  <span className="font-bold tracking-tightest">Menu</span>
                  <button
                    className='p-1.5 rounded-lg border border-border text-neutral-400 hover:text-foreground'
                    onClick={() => setMobileOpen(false)}
                    aria-label='Close menu'
                  >
                    <X className='w-4 h-4' />
                  </button>
                </div>
                <nav className='flex flex-col space-y-2'>
                  {links.map((link) => {
                    const isActive = location.pathname === link.to;
                    return (
                      <NavLink
                        key={link.to}
                        to={link.to}
                        onClick={() => setMobileOpen(false)}
                        className={`px-4 py-2 rounded-lg text-sm font-semibold tracking-tight transition-colors ${
                          isActive ? 'bg-neutral-950 text-white border border-border' : 'text-neutral-400 hover:text-foreground hover:bg-neutral-900/50'
                        }`}
                      >
                        {link.label}
                      </NavLink>
                    );
                  })}
                </nav>
              </div>
              <div className='flex justify-between items-center pt-6 border-t border-border'>
                <span className="text-xs font-semibold text-neutral-500">Theme</span>
                <ThemeToggle />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
