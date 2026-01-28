import { motion } from 'framer-motion'
import GlassCard from '../ui/GlassCard'

const Features3D = () => {
  const features = [
    {
      icon: '🏛️',
      title: 'Structured Palaces',
      description: 'Organize knowledge into hierarchical memory palaces with wings, rooms, and atoms.',
      color: 'cyan',
    },
    {
      icon: '🧠',
      title: 'AI Recall Engine',
      description: 'Intelligent retrieval system that finds connections you never knew existed.',
      color: 'purple',
    },
    {
      icon: '⏱️',
      title: 'Spaced Repetition',
      description: 'Scientifically-proven intervals to cement knowledge into long-term memory.',
      color: 'pink',
    },
    {
      icon: '🔗',
      title: 'Concept Dependencies',
      description: 'Map relationships between ideas to build comprehensive understanding.',
      color: 'cyan',
    },
    {
      icon: '🔍',
      title: 'Semantic Search',
      description: 'Find anything by meaning, not just keywords. Your palace understands context.',
      color: 'purple',
    },
    {
      icon: '📊',
      title: 'Mastery Visualization',
      description: 'Track your learning journey with beautiful, intuitive progress maps.',
      color: 'pink',
    },
  ]

  return (
    <section id="features" className="relative w-full py-24 sm:py-32 lg:py-40 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 sm:w-96 h-64 sm:h-96 rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(0, 245, 255, 0.3) 0%, transparent 70%)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-56 sm:w-80 h-56 sm:h-80 rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(179, 71, 255, 0.3) 0%, transparent 70%)',
          }}
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -30, 0],
            y: [0, 20, 0],
          }}
          transition={{ duration: 12, repeat: Infinity }}
        />
      </div>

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
              background: 'rgba(179, 71, 255, 0.1)',
              border: '1px solid rgba(179, 71, 255, 0.3)',
              color: '#b347ff',
            }}
          >
            Powerful Features
          </motion.span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8">
            <span className="text-white">Everything You Need to </span>
            <span
              style={{
                background: 'linear-gradient(135deg, #00f5ff, #b347ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Master Knowledge
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg lg:text-xl font-body max-w-2xl mx-auto leading-relaxed">
            Built for serious learners who refuse to forget what matters most.
          </p>
        </motion.div>

        {/* Feature cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {features.map((feature, index) => (
            <GlassCard
              key={feature.title}
              glowColor={feature.color}
              delay={index * 0.1}
              className="group"
            >
              {/* Icon */}
              <motion.div
                className="w-14 h-14 sm:w-16 sm:h-16 lg:w-18 lg:h-18 rounded-xl sm:rounded-2xl flex items-center justify-center text-2xl sm:text-3xl lg:text-4xl mb-6 sm:mb-8"
                style={{
                  background: `linear-gradient(135deg, rgba(0, 245, 255, 0.2), rgba(179, 71, 255, 0.2))`,
                  border: '1px solid rgba(100, 100, 150, 0.3)',
                }}
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                {feature.icon}
              </motion.div>

              {/* Title */}
              <h3 className="font-display text-lg sm:text-xl lg:text-2xl font-semibold text-white mb-3 sm:mb-4">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 font-body text-sm sm:text-base leading-relaxed">
                {feature.description}
              </p>

              {/* Hover arrow */}
              <motion.div
                className="mt-6 sm:mt-8 hidden sm:flex items-center gap-2 text-sm font-body opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: feature.color === 'cyan' ? '#00f5ff' : feature.color === 'purple' ? '#b347ff' : '#ff47ab' }}
              >
                <span>Learn more</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features3D
