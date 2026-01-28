import { motion } from 'framer-motion'

const FloatingNode = ({ 
  label, 
  icon, 
  size = 'medium',
  glowColor = 'cyan',
  level = 0,
  delay = 0,
}) => {
  const sizes = {
    small: 'w-14 h-14 sm:w-16 sm:h-16 text-xl sm:text-2xl',
    medium: 'w-16 h-16 sm:w-20 sm:h-20 text-2xl sm:text-3xl',
    large: 'w-20 h-20 sm:w-24 sm:h-24 text-3xl sm:text-4xl',
    xl: 'w-24 h-24 sm:w-28 sm:h-28 text-4xl sm:text-5xl',
  }

  const glowColors = {
    cyan: {
      primary: '#00f5ff',
      shadow: 'rgba(0, 245, 255, 0.5)',
      bg: 'rgba(0, 245, 255, 0.15)',
    },
    purple: {
      primary: '#b347ff',
      shadow: 'rgba(179, 71, 255, 0.5)',
      bg: 'rgba(179, 71, 255, 0.15)',
    },
    pink: {
      primary: '#ff47ab',
      shadow: 'rgba(255, 71, 171, 0.5)',
      bg: 'rgba(255, 71, 171, 0.15)',
    },
    blue: {
      primary: '#4361ee',
      shadow: 'rgba(67, 97, 238, 0.5)',
      bg: 'rgba(67, 97, 238, 0.15)',
    },
  }

  const colors = glowColors[glowColor]

  return (
    <motion.div
      className="relative flex flex-col items-center gap-3 sm:gap-4"
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
    >
      {/* Node */}
      <motion.div
        className={`
          relative rounded-xl sm:rounded-2xl flex items-center justify-center
          ${sizes[size]}
        `}
        style={{
          background: `linear-gradient(135deg, ${colors.bg}, rgba(20, 20, 40, 0.9))`,
          border: `1px solid ${colors.primary}50`,
          boxShadow: `0 0 20px ${colors.shadow}, inset 0 0 20px ${colors.bg}`,
        }}
        whileHover={{ 
          scale: 1.08,
          boxShadow: `0 0 35px ${colors.shadow}, inset 0 0 25px ${colors.bg}`,
        }}
        animate={{
          y: [0, -6, 0],
        }}
        transition={{
          y: { duration: 3 + level * 0.5, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        {/* Inner glow */}
        <div 
          className="absolute inset-0 rounded-xl sm:rounded-2xl opacity-40"
          style={{
            background: `radial-gradient(circle at 30% 30%, ${colors.primary}40, transparent 60%)`,
          }}
        />
        
        <span className="relative z-10">{icon}</span>
        
        {/* Pulse ring */}
        <motion.div
          className="absolute inset-0 rounded-xl sm:rounded-2xl"
          style={{ border: `1px solid ${colors.primary}` }}
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.5, 0, 0.5],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            delay: delay + 0.5,
          }}
        />
      </motion.div>
      
      {/* Label */}
      <motion.span
        className="font-display text-xs sm:text-sm font-medium px-3 sm:px-4 py-1.5 sm:py-2 rounded-full"
        style={{
          background: 'rgba(20, 20, 40, 0.8)',
          border: `1px solid ${colors.primary}30`,
          color: colors.primary,
        }}
      >
        {label}
      </motion.span>
    </motion.div>
  )
}

export default FloatingNode
