import { motion } from 'framer-motion'
import { useState } from 'react'

const UseCases3D = () => {
  const useCases = [
    {
      title: 'Interview Prep',
      description: 'Build mental frameworks for behavioral and technical interviews. Never blank on a question again.',
      icon: '💼',
      gradient: ['#00f5ff', '#0ea5e9'],
      features: ['System Design Maps', 'STAR Stories', 'Algorithm Patterns'],
    },
    {
      title: 'System Design',
      description: 'Architect complex systems in your mind. Visualize trade-offs and dependencies spatially.',
      icon: '🏗️',
      gradient: ['#b347ff', '#8b5cf6'],
      features: ['Component Relationships', 'Scalability Patterns', 'Architecture Diagrams'],
    },
    {
      title: 'AI Learning',
      description: 'Master machine learning concepts from fundamentals to cutting-edge research papers.',
      icon: '🤖',
      gradient: ['#ff47ab', '#ec4899'],
      features: ['Neural Architectures', 'Paper Summaries', 'Implementation Notes'],
    },
    {
      title: 'Life Knowledge',
      description: 'Everything worth remembering. From philosophy to practical skills to personal growth.',
      icon: '🌱',
      gradient: ['#10b981', '#34d399'],
      features: ['Personal Growth', 'Skill Frameworks', 'Wisdom Collection'],
    },
  ]

  return (
    <section
      id="usecases"
      className="relative w-full py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 30% 50%, rgba(255, 71, 171, 0.08) 0%, transparent 50%),
            radial-gradient(ellipse at 70% 50%, rgba(0, 245, 255, 0.08) 0%, transparent 50%),
            #0a0a1a
          `,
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
              background: 'rgba(255, 71, 171, 0.1)',
              border: '1px solid rgba(255, 71, 171, 0.3)',
              color: '#ff47ab',
            }}
          >
            Use Cases
          </motion.span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8">
            <span className="text-white">Built for </span>
            <span
              style={{
                background: 'linear-gradient(135deg, #ff47ab, #b347ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Ambitious Minds
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg lg:text-xl font-body max-w-2xl mx-auto leading-relaxed">
            From career advancement to personal growth. Build palaces for what matters to you.
          </p>
        </motion.div>

        {/* Use case cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
          {useCases.map((useCase, index) => (
            <HolographicCard
              key={useCase.title}
              useCase={useCase}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

const HolographicCard = ({ useCase, index }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group"
    >
      <motion.div
        whileHover={{ y: -5 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="relative p-6 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(20, 20, 50, 0.9), rgba(30, 30, 60, 0.7))',
          border: '1px solid rgba(100, 100, 150, 0.3)',
        }}
      >
        {/* Holographic shine effect */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{
            backgroundPosition: isHovered ? '200% 50%' : '-200% 50%',
          }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
          style={{
            background: `linear-gradient(
              105deg,
              transparent 40%,
              rgba(255, 255, 255, 0.08) 45%,
              rgba(255, 255, 255, 0.15) 50%,
              rgba(255, 255, 255, 0.08) 55%,
              transparent 60%
            )`,
            backgroundSize: '200% 100%',
          }}
        />

        {/* Gradient border glow */}
        <motion.div
          className="absolute inset-0 rounded-2xl sm:rounded-3xl transition-opacity duration-500 pointer-events-none"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `linear-gradient(135deg, ${useCase.gradient[0]}, ${useCase.gradient[1]})`,
            padding: '1px',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />

        {/* Icon */}
        <motion.div
          className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-xl sm:rounded-2xl flex items-center justify-center text-3xl sm:text-4xl lg:text-5xl mb-6 sm:mb-8"
          animate={{
            boxShadow: isHovered
              ? `0 0 20px ${useCase.gradient[0]}40, 0 0 40px ${useCase.gradient[1]}20`
              : '0 0 0px transparent',
          }}
          style={{
            background: `linear-gradient(135deg, ${useCase.gradient[0]}20, ${useCase.gradient[1]}20)`,
            border: `1px solid ${useCase.gradient[0]}40`,
          }}
        >
          {useCase.icon}
        </motion.div>

        {/* Title */}
        <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3 sm:mb-4">
          {useCase.title}
        </h3>

        {/* Description */}
        <p className="text-gray-400 font-body text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 leading-relaxed">
          {useCase.description}
        </p>

        {/* Feature tags */}
        <div className="flex flex-wrap gap-2 sm:gap-3">
          {useCase.features.map((feature) => (
            <span
              key={feature}
              className="px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-body"
              style={{
                background: `${useCase.gradient[0]}15`,
                border: `1px solid ${useCase.gradient[0]}30`,
                color: useCase.gradient[0],
              }}
            >
              {feature}
            </span>
          ))}
        </div>

        {/* Arrow indicator */}
        <motion.div
          className="absolute top-6 right-6 sm:top-8 sm:right-8 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center"
          animate={{
            y: isHovered ? -3 : 0,
            boxShadow: isHovered
              ? `0 8px 16px ${useCase.gradient[0]}25`
              : '0 0 0 transparent',
          }}
          style={{
            background: `linear-gradient(135deg, ${useCase.gradient[0]}, ${useCase.gradient[1]})`,
          }}
        >
          <svg
            className="w-4 h-4 sm:w-5 sm:h-5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </svg>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default UseCases3D
