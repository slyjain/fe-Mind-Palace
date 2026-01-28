import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import FloatingNode from '../three/FloatingNode'

const KnowledgeHierarchy3D = () => {
  const sectionRef = useRef(null)
  const [isMobile, setIsMobile] = useState(false)
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.98])

  const hierarchyLevels = [
    { label: 'User', icon: '👤', size: 'xl', color: 'cyan', level: 0 },
    { label: 'Palace', icon: '🏛️', size: 'large', color: 'purple', level: 1 },
    { label: 'Wing', icon: '🚪', size: 'medium', color: 'pink', level: 2 },
    { label: 'Room', icon: '📦', size: 'medium', color: 'blue', level: 3 },
    { label: 'Atom', icon: '⚛️', size: 'small', color: 'cyan', level: 4 },
  ]

  return (
    <section
      id="hierarchy"
      ref={sectionRef}
      className="relative w-full py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 50% 30%, rgba(179, 71, 255, 0.1) 0%, transparent 60%),
            radial-gradient(ellipse at 50% 70%, rgba(0, 245, 255, 0.1) 0%, transparent 60%),
            #0a0a1a
          `,
        }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 245, 255, 0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 245, 255, 0.02) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 sm:mb-20 lg:mb-24"
        >
          <motion.span
            className="inline-block px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-body mb-6 sm:mb-8"
            style={{
              background: 'rgba(0, 245, 255, 0.1)',
              border: '1px solid rgba(0, 245, 255, 0.3)',
              color: '#00f5ff',
            }}
          >
            Spatial Architecture
          </motion.span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8">
            <span className="text-white">Knowledge </span>
            <span
              style={{
                background: 'linear-gradient(135deg, #b347ff, #ff47ab)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Hierarchy
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg lg:text-xl font-body max-w-2xl mx-auto leading-relaxed">
            Navigate through layers of understanding. From broad concepts to atomic details.
          </p>
        </motion.div>

        {/* 3D Hierarchy visualization */}
        <motion.div
          className="relative flex items-center justify-center py-12 sm:py-16 lg:py-20"
          style={{ scale }}
        >
          {/* Hierarchy nodes */}
          <div className="relative flex flex-col items-center gap-10 sm:gap-12 lg:gap-14">
            {/* Connection line */}
            <svg
              className="absolute left-1/2 top-0 h-full w-4 -translate-x-1/2 pointer-events-none"
              style={{ zIndex: 0 }}
            >
              <defs>
                <linearGradient id="hierarchyLineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#00f5ff" stopOpacity="0.5" />
                  <stop offset="50%" stopColor="#b347ff" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#ff47ab" stopOpacity="0.5" />
                </linearGradient>
              </defs>
              <motion.line
                x1="50%"
                y1="8%"
                x2="50%"
                y2="92%"
                stroke="url(#hierarchyLineGrad)"
                strokeWidth="2"
                strokeDasharray="6 4"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.3 }}
              />
            </svg>

            {hierarchyLevels.map((item, index) => (
              <motion.div
                key={item.label}
                className="relative z-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12, duration: 0.5 }}
              >
                <FloatingNode
                  label={item.label}
                  icon={item.icon}
                  size={isMobile ? 'small' : item.size}
                  glowColor={item.color}
                  level={item.level}
                  delay={index * 0.08}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Description cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4 lg:gap-6 mt-16 sm:mt-20 lg:mt-24">
          {hierarchyLevels.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="text-center p-4 sm:p-5 lg:p-6 rounded-xl sm:rounded-2xl"
              style={{
                background: 'rgba(20, 20, 40, 0.5)',
                border: '1px solid rgba(100, 100, 150, 0.2)',
              }}
            >
              <div className="text-2xl sm:text-3xl mb-2 sm:mb-3">{item.icon}</div>
              <div className="font-display text-xs sm:text-sm lg:text-base font-medium text-white">
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default KnowledgeHierarchy3D
