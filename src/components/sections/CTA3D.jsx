import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useMemo } from 'react'
import GlowButton from '../ui/GlowButton'

const CTA3D = () => {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.02, 1])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0.9])

  const particles = useMemo(() => 
    [...Array(12)].map((_, i) => ({
      id: i,
      size: 2 + Math.random() * 3,
      color: ['#00f5ff', '#b347ff', '#ff47ab'][i % 3],
      left: Math.random() * 100,
      top: Math.random() * 100,
      duration: 4 + Math.random() * 3,
      delay: Math.random() * 2,
    })), []
  )

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* Background */}
      <motion.div
        className="absolute inset-0"
        style={{
          scale,
          background: `
            radial-gradient(circle at 50% 50%, rgba(0, 245, 255, 0.12) 0%, transparent 40%),
            radial-gradient(circle at 30% 70%, rgba(179, 71, 255, 0.08) 0%, transparent 40%),
            radial-gradient(circle at 70% 30%, rgba(255, 71, 171, 0.08) 0%, transparent 40%),
            #0a0a1a
          `,
        }}
      />

      {/* Animated rings */}
      <div className="absolute inset-0 hidden sm:flex items-center justify-center pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 200 + i * 120,
              height: 200 + i * 120,
              border: `1px solid rgba(0, 245, 255, ${0.12 - i * 0.03})`,
            }}
            animate={{
              scale: [1, 1.08, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 0.4,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 245, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 245, 255, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full"
            style={{
              width: particle.size,
              height: particle.size,
              background: particle.color,
              boxShadow: `0 0 8px ${particle.color}`,
              left: `${particle.left}%`,
              top: `${particle.top}%`,
            }}
            animate={{
              y: [0, -25, 0],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 w-full max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center"
      >
        {/* Icon */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 mx-auto mb-8 sm:mb-10 lg:mb-12 rounded-2xl sm:rounded-3xl flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, rgba(0, 245, 255, 0.2), rgba(179, 71, 255, 0.2))',
            border: '1px solid rgba(0, 245, 255, 0.4)',
            boxShadow: '0 0 30px rgba(0, 245, 255, 0.25)',
          }}
        >
          <motion.span
            className="text-3xl sm:text-4xl lg:text-5xl"
            animate={{ rotateY: [0, 360] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          >
            🏛️
          </motion.span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 sm:mb-8 lg:mb-10"
        >
          <span className="text-white">Stop Forgetting.</span>
          <br />
          <span
            style={{
              background: 'linear-gradient(135deg, #00f5ff 0%, #b347ff 50%, #ff47ab 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Start Building Memory.
          </span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg lg:text-xl xl:text-2xl text-gray-400 font-body mb-10 sm:mb-12 lg:mb-14 max-w-2xl mx-auto leading-relaxed"
        >
          Join thousands who have transformed how they learn, remember, and grow.
          Your mind palace awaits.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative inline-block mb-10 sm:mb-12 lg:mb-14"
        >
          <motion.div
            className="absolute inset-0 rounded-lg blur-xl"
            animate={{
              opacity: [0.4, 0.6, 0.4],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 2.5, repeat: Infinity }}
            style={{
              background: 'linear-gradient(135deg, #00f5ff, #b347ff)',
            }}
          />

          <GlowButton variant="primary" size="xl" className="relative min-w-[220px] sm:min-w-[260px]">
            <span className="text-sm sm:text-base lg:text-lg">Begin Your Journey</span>
            <motion.svg
              className="w-5 h-5 sm:w-6 sm:h-6 ml-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </motion.svg>
          </GlowButton>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 lg:gap-12 text-gray-500 text-sm sm:text-base font-body"
        >
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="text-green-400 text-lg">✓</span>
            <span>Free to start</span>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="text-green-400 text-lg">✓</span>
            <span>No credit card</span>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="text-green-400 text-lg">✓</span>
            <span>Cancel anytime</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default CTA3D
