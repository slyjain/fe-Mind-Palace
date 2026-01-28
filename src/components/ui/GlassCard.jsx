import { motion } from 'framer-motion'

const GlassCard = ({ 
  children, 
  className = '', 
  glowColor = 'cyan',
  delay = 0,
  ...props 
}) => {
  const glowColors = {
    cyan: 'rgba(0, 245, 255, 0.3)',
    purple: 'rgba(179, 71, 255, 0.3)',
    pink: 'rgba(255, 71, 171, 0.3)',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ 
        y: -8,
        boxShadow: `0 20px 40px rgba(0, 0, 0, 0.4), 0 0 30px ${glowColors[glowColor]}`,
      }}
      className={`
        relative p-6 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl
        transition-all duration-300
        ${className}
      `}
      style={{
        background: 'linear-gradient(135deg, rgba(20, 20, 50, 0.9), rgba(30, 30, 60, 0.7))',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(100, 100, 150, 0.3)',
      }}
      {...props}
    >
      {/* Subtle corner glow */}
      <div 
        className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 opacity-20 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 100% 0%, ${glowColors[glowColor]}, transparent 70%)`,
        }}
      />
      
      {children}
    </motion.div>
  )
}

export default GlassCard
