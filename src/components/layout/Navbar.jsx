import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X, Vote, BarChart2 } from 'lucide-react';

export default function Navbar({ theme, toggleTheme, percentage, onNavigate, activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'timeline', label: 'Timeline' },
    { id: 'guide', label: 'Guide' },
    { id: 'roles', label: 'Roles' },
    { id: 'quiz', label: 'Quiz' },
    { id: 'chat', label: 'AI Chat' },
  ];

  const handleNav = (id) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          padding: scrolled ? '10px 24px' : '16px 24px',
          background: scrolled ? 'var(--bg-glass)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border-glass)' : 'none',
          transition: 'all 0.3s ease',
        }}
      >
        <div style={{
          maxWidth: 1280,
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}
            onClick={() => handleNav('home')}
          >
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: 'var(--gradient-accent)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 15px var(--glow-primary)',
            }}>
              <Vote size={22} color="white" />
            </div>
            <span style={{
              fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.2rem',
              color: 'var(--text-primary)',
            }}>
              Election<span className="gradient-text">Guide</span>
            </span>
          </motion.div>

          {/* Desktop Nav */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
          }} className="desktop-nav">
            {navItems.map(item => (
              <motion.button
                key={item.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleNav(item.id)}
                style={{
                  background: activeSection === item.id ? 'var(--glow-primary)' : 'transparent',
                  border: activeSection === item.id ? '1px solid var(--accent-primary)' : '1px solid transparent',
                  borderRadius: 10,
                  padding: '8px 16px',
                  color: activeSection === item.id ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  fontFamily: 'var(--font-body)',
                  fontWeight: 500,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              >
                {item.label}
              </motion.button>
            ))}
          </div>

          {/* Right side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {/* Progress */}
            {percentage > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  padding: '6px 14px', borderRadius: 20,
                  background: 'var(--bg-glass)',
                  border: '1px solid var(--border-glass)',
                  backdropFilter: 'blur(10px)',
                }}
                className="progress-badge"
              >
                <BarChart2 size={14} color="var(--accent-primary)" />
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent-primary)' }}>
                  {percentage}%
                </span>
                <div style={{
                  width: 40, height: 4, borderRadius: 2,
                  background: 'var(--bg-secondary)',
                  overflow: 'hidden',
                }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    style={{
                      height: '100%', borderRadius: 2,
                      background: 'var(--gradient-accent)',
                    }}
                  />
                </div>
              </motion.div>
            )}

            {/* Theme Toggle */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              style={{
                width: 42, height: 42, borderRadius: 12,
                background: 'var(--bg-glass)',
                border: '1px solid var(--border-glass)',
                backdropFilter: 'blur(10px)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', color: 'var(--text-primary)',
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={theme}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                </motion.div>
              </AnimatePresence>
            </motion.button>

            {/* Mobile menu button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{
                width: 42, height: 42, borderRadius: 12,
                background: 'var(--bg-glass)',
                border: '1px solid var(--border-glass)',
                display: 'none',
                alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', color: 'var(--text-primary)',
              }}
              className="mobile-menu-btn"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{
              position: 'fixed',
              top: 0, right: 0, bottom: 0,
              width: '75%', maxWidth: 320,
              background: 'var(--bg-primary)',
              backdropFilter: 'blur(30px)',
              zIndex: 1001,
              padding: '80px 24px 24px',
              display: 'flex', flexDirection: 'column', gap: 8,
              borderLeft: '1px solid var(--border-glass)',
            }}
          >
            {navItems.map((item, i) => (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => handleNav(item.id)}
                style={{
                  background: activeSection === item.id ? 'var(--glow-primary)' : 'transparent',
                  border: '1px solid',
                  borderColor: activeSection === item.id ? 'var(--accent-primary)' : 'var(--border-glass)',
                  borderRadius: 12,
                  padding: '14px 20px',
                  color: activeSection === item.id ? 'var(--accent-primary)' : 'var(--text-primary)',
                  fontFamily: 'var(--font-body)',
                  fontWeight: 600,
                  fontSize: '1rem',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                {item.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .desktop-nav { display: flex !important; }
        .mobile-menu-btn { display: none !important; }
        .progress-badge { display: flex !important; }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          .progress-badge { display: none !important; }
        }
      `}</style>
    </>
  );
}
