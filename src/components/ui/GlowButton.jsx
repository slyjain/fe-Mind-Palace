import { motion } from 'framer-motion'

const GlowButton = ({ 
  children, 
  variant = 'primary', 
  size = 'medium',
  className = '',
  ...props 
}) => {
  const sizes = {
    small: 'px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm gap-1.5 sm:gap-2',
    medium: 'px-5 py-2.5 sm:px-6 sm:py-3 text-sm sm:text-base gap-2',
    large: 'px-6 py-3 sm:px-8 sm:py-4 text-sm sm:text-base gap-2 sm:gap-3',
    xl: 'px-8 py-4 sm:px-10 sm:py-5 text-base sm:text-lg gap-2 sm:gap-3',
  }

  const variants = {
    primary: {
      background: 'linear-gradient(135deg, rgba(0, 245, 255, 0.2), rgba(179, 71, 255, 0.2))',
      border: '1px solid rgba(0, 245, 255, 0.5)',
      color: 'white',
      hoverShadow: '0 0 25px rgba(0, 245, 255, 0.4), 0 0 50px rgba(179, 71, 255, 0.2)',
    },
    ghost: {
      background: 'transparent',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      color: 'rgba(255, 255, 255, 0.8)',
      hoverShadow: '0 0 20px rgba(255, 255, 255, 0.1)',
    },
    secondary: {
      background: 'rgba(255, 255, 255, 0.05)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      color: 'rgba(255, 255, 255, 0.9)',
      hoverShadow: '0 0 20px rgba(255, 255, 255, 0.1)',
    },
  }

  const style = variants[variant]

  return (
    <motion.button
      whileHover={{ 
        y: -2, 
        boxShadow: style.hoverShadow,
        borderColor: variant === 'primary' ? '#00f5ff' : 'rgba(255, 255, 255, 0.3)',
      }}
      whileTap={{ y: 0, scale: 0.98 }}
      className={`
        relative font-display font-semibold tracking-wide
        rounded-lg sm:rounded-xl
        flex items-center justify-center
        transition-all duration-300
        ${sizes[size]}
        ${className}
      `}
      style={{
        background: style.background,
        border: style.border,
        color: style.color,
      }}
      {...props}
    >
      {/* Shine effect on hover */}
      <motion.div
        className="absolute inset-0 rounded-lg sm:rounded-xl pointer-events-none overflow-hidden"
        initial={false}
      >
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.1) 50%, transparent 60%)',
            backgroundSize: '200% 100%',
          }}
          whileHover={{
            backgroundPosition: ['200% 50%', '-200% 50%'],
            transition: { duration: 0.8 },
          }}
        />
      </motion.div>
      
      {children}
    </motion.button>
  )
}

export default GlowButton
