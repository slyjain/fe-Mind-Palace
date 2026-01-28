import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

const Navbar = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: 'Features', href: '#features' },
    { label: 'Architecture', href: '#hierarchy' },
    { label: 'Use Cases', href: '#usecases' },
  ]

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div
        className={`w-full transition-all duration-300 ${
          isScrolled 
            ? 'py-3 sm:py-4 bg-palace-dark/95 shadow-lg shadow-black/20' 
            : 'py-4 sm:py-5 lg:py-6 bg-palace-dark/80'
        }`}
        style={{
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            className="flex items-center gap-2.5 sm:gap-3"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #0a0a1a 0%, #1a1a3a 100%)',
                border: '1px solid rgba(0, 245, 255, 0.3)',
              }}
            >
              <div
                className="absolute inset-0 opacity-50"
                style={{
                  background: 'radial-gradient(circle at 30% 30%, rgba(0, 245, 255, 0.35) 0%, transparent 60%)',
                }}
              />
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 relative z-10"
                fill="none"
                stroke="url(#logoGrad)"
                strokeWidth="1.5"
              >
                <defs>
                  <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00f5ff" />
                    <stop offset="100%" stopColor="#b347ff" />
                  </linearGradient>
                </defs>
                <path d="M3 21V8l9-5 9 5v13" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M9 21V12h6v9" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 3v4" strokeLinecap="round" />
              </svg>
            </div>

            <div className="flex flex-col">
              <span
                className="font-display font-bold text-lg sm:text-xl leading-tight"
                style={{
                  background: 'linear-gradient(135deg, #ffffff 0%, #e0e0ff 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Mind Palace
              </span>
              <span className="hidden sm:block text-[10px] text-gray-500 font-body tracking-widest uppercase">
                Memory Architecture
              </span>
            </div>
          </motion.a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-2 lg:gap-3">
            {navItems.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i + 0.2 }}
                whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                className="px-4 lg:px-5 py-2.5 rounded-lg font-body text-sm font-medium text-gray-400 hover:text-white transition-colors"
              >
                {item.label}
              </motion.a>
            ))}
          </div>

          {/* Right section */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* CTA */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="hidden sm:flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg font-body text-sm font-medium transition-all"
              style={{
                background: 'linear-gradient(135deg, rgba(0, 245, 255, 0.15) 0%, rgba(179, 71, 255, 0.15) 100%)',
                border: '1px solid rgba(0, 245, 255, 0.3)',
                color: '#00f5ff',
              }}
            >
              <span>Get Started</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </motion.button>

            {/* Profile */}
            <div className="relative">
              <motion.button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, rgba(20, 20, 50, 0.8), rgba(30, 30, 60, 0.8))',
                  border: '1px solid rgba(100, 100, 150, 0.3)',
                }}
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <div
                  className="absolute bottom-0.5 right-0.5 w-2.5 h-2.5 rounded-full"
                  style={{
                    background: '#00f5ff',
                    boxShadow: '0 0 6px rgba(0, 245, 255, 0.6)',
                  }}
                />
              </motion.button>

              <AnimatePresence>
                {isProfileOpen && (
                  <>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="fixed inset-0 z-40"
                      onClick={() => setIsProfileOpen(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-14 w-56 rounded-xl overflow-hidden z-50"
                      style={{
                        background: 'rgba(12, 12, 32, 0.98)',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(100, 100, 150, 0.2)',
                        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)',
                      }}
                    >
                      <div className="p-4 border-b border-white/5">
                        <p className="font-body text-sm text-white font-medium">Welcome</p>
                        <p className="font-body text-xs text-gray-500 mt-0.5">Sign in to access your palaces</p>
                      </div>
                      <div className="p-2">
                        <DropdownItem icon="login" label="Sign In" />
                        <DropdownItem icon="user" label="Create Account" />
                      </div>
                      <div className="p-2 border-t border-white/5">
                        <DropdownItem icon="settings" label="Settings" subtle />
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile menu button */}
            <motion.button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileTap={{ scale: 0.9 }}
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg"
              style={{
                background: 'rgba(20, 20, 50, 0.5)',
                border: '1px solid rgba(100, 100, 150, 0.2)',
              }}
            >
              <div className="flex flex-col gap-1">
                <motion.span
                  animate={{ rotate: isMobileMenuOpen ? 45 : 0, y: isMobileMenuOpen ? 5 : 0 }}
                  className="w-4 h-0.5 bg-gray-400 rounded-full origin-center"
                />
                <motion.span
                  animate={{ opacity: isMobileMenuOpen ? 0 : 1 }}
                  className="w-4 h-0.5 bg-gray-400 rounded-full"
                />
                <motion.span
                  animate={{ rotate: isMobileMenuOpen ? -45 : 0, y: isMobileMenuOpen ? -5 : 0 }}
                  className="w-4 h-0.5 bg-gray-400 rounded-full origin-center"
                />
              </div>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden mx-4 sm:mx-6 mt-2 rounded-xl"
            style={{
              background: 'rgba(10, 10, 30, 0.98)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.06)',
            }}
          >
            <div className="p-5 space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3.5 rounded-lg font-body text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4 mt-4 border-t border-white/5">
                <button
                  className="w-full px-4 py-3.5 rounded-lg font-body text-sm font-medium text-center"
                  style={{
                    background: 'linear-gradient(135deg, rgba(0, 245, 255, 0.15) 0%, rgba(179, 71, 255, 0.15) 100%)',
                    border: '1px solid rgba(0, 245, 255, 0.3)',
                    color: '#00f5ff',
                  }}
                >
                  Get Started
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

const DropdownItem = ({ icon, label, subtle }) => (
  <motion.button
    whileHover={{ backgroundColor: 'rgba(0, 245, 255, 0.06)' }}
    className={`w-full px-4 py-3 flex items-center gap-3 rounded-lg transition-colors text-left ${
      subtle ? 'text-gray-500 hover:text-gray-300' : 'text-gray-300 hover:text-white'
    }`}
  >
    <span className="text-gray-500">
      {icon === 'login' && (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
        </svg>
      )}
      {icon === 'user' && (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
        </svg>
      )}
      {icon === 'settings' && (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )}
    </span>
    <span className="font-body text-sm">{label}</span>
  </motion.button>
)

export default Navbar
