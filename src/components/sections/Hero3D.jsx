import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useEffect, useState, useMemo } from 'react'
import GlowButton from '../ui/GlowButton'
import PalaceScene from '../three/PalaceScene'

const Hero3D = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { stiffness: 50, damping: 30 }
  const smoothMouseX = useSpring(mouseX, springConfig)
  const smoothMouseY = useSpring(mouseY, springConfig)

  const bgX = useTransform(smoothMouseX, [-0.5, 0.5], [20, -20])
  const bgY = useTransform(smoothMouseY, [-0.5, 0.5], [20, -20])

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5)
      const y = (e.clientY / window.innerHeight - 0.5)
      mouseX.set(x)
      mouseY.set(y)
      setMousePosition({ x, y })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  const particles = useMemo(() => 
    [...Array(15)].map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 10 + Math.random() * 10,
      size: 2 + Math.random() * 3,
      color: ['#00f5ff', '#b347ff', '#ff47ab'][i % 3],
    })), []
  )

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <motion.div
        className="absolute inset-0"
        style={{
          x: bgX,
          y: bgY,
          background: `
            radial-gradient(ellipse at 30% 20%, rgba(0, 245, 255, 0.12) 0%, transparent 50%),
            radial-gradient(ellipse at 70% 80%, rgba(179, 71, 255, 0.12) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(255, 71, 171, 0.06) 0%, transparent 60%),
            #0a0a1a
          `,
        }}
      />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 245, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 245, 255, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full"
            style={{
              left: `${particle.x}%`,
              bottom: '-20px',
              width: particle.size,
              height: particle.size,
              background: particle.color,
              boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
            }}
            animate={{
              y: [0, -800],
              opacity: [0, 0.8, 0.8, 0],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28">
        <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-12 lg:gap-16 xl:gap-20">
          {/* Text */}
          <div className="flex-1 text-center lg:text-left max-w-2xl lg:max-w-xl xl:max-w-2xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full mb-8 sm:mb-10"
              style={{
                background: 'rgba(0, 245, 255, 0.1)',
                border: '1px solid rgba(0, 245, 255, 0.3)',
              }}
            >
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-cyan-400 text-xs sm:text-sm font-body tracking-wide">
                The Future of Memory
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-bold mb-6 sm:mb-8 leading-[1.1]"
            >
              <span className="block text-white mb-2">Build Knowledge</span>
              <span
                className="block"
                style={{
                  background: 'linear-gradient(135deg, #00f5ff 0%, #b347ff 50%, #ff47ab 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                You Can Actually Recall
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-base sm:text-lg md:text-xl text-gray-400 font-body mb-10 sm:mb-12 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Transform your learning into a spatial experience. 
              Create mental architectures that make knowledge unforgettable.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 justify-center lg:justify-start mb-12 sm:mb-14"
            >
              <GlowButton variant="primary" size="large" className="w-full sm:w-auto min-w-[200px]">
                <span className="text-sm sm:text-base">Start Building</span>
                <svg className="w-4 h-4 sm:w-5 sm:h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </GlowButton>
              <GlowButton variant="ghost" size="large" className="w-full sm:w-auto min-w-[200px]">
                <span className="text-sm sm:text-base">Explore Architecture</span>
              </GlowButton>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="flex items-center gap-8 sm:gap-12 justify-center lg:justify-start"
            >
              {[
                { value: '10x', label: 'Better Retention' },
                { value: '∞', label: 'Palaces' },
                { value: 'AI', label: 'Powered Recall' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div
                    className="font-display text-2xl sm:text-3xl font-bold mb-1"
                    style={{
                      background: 'linear-gradient(135deg, #00f5ff, #b347ff)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-gray-500 text-xs sm:text-sm font-body">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* 3D Palace */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 1, ease: [0.4, 0, 0.2, 1] }}
            className="flex-1 w-full max-w-sm sm:max-w-md lg:max-w-lg xl:max-w-xl aspect-square hidden sm:block"
            style={{ perspective: '2000px' }}
          >
            <PalaceScene mousePosition={mousePosition} />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 hidden sm:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-gray-500 text-xs sm:text-sm font-body">Scroll to explore</span>
          <div
            className="w-6 h-10 rounded-full border-2 flex items-start justify-center pt-2"
            style={{ borderColor: 'rgba(0, 245, 255, 0.3)' }}
          >
            <motion.div
              animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-3 rounded-full"
              style={{ background: '#00f5ff' }}
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero3D
