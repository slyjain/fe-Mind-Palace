import { motion } from 'framer-motion'
import { useEffect, useState, useMemo } from 'react'

const PalaceScene = ({ mousePosition = { x: 0, y: 0 } }) => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const targetX = mousePosition.y * 8
    const targetY = mousePosition.x * 8
    setRotation({ x: targetX, y: targetY })
  }, [mousePosition])

  // Memoize particles
  const particles = useMemo(() => 
    [...Array(10)].map((_, i) => {
      const angle = (i / 10) * Math.PI * 2
      const radius = 150 + Math.random() * 40
      return {
        id: i,
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
        size: 3 + Math.random() * 3,
        color: ['#00f5ff', '#b347ff', '#ff47ab'][i % 3],
        duration: 4 + Math.random() * 2,
        delay: i * 0.15,
      }
    }), []
  )

  return (
    <div
      className="relative w-full h-full flex items-center justify-center"
      style={{ perspective: '1200px' }}
    >
      {/* Main Palace Structure */}
      <motion.div
        className="relative"
        animate={{
          rotateX: -12 + rotation.x,
          rotateY: rotation.y,
        }}
        transition={{ type: 'spring', stiffness: 60, damping: 25 }}
        style={{
          transformStyle: 'preserve-3d',
          width: '220px',
          height: '220px',
        }}
      >
        {/* Rotating inner cube */}
        <motion.div
          className="absolute inset-0"
          animate={{ rotateY: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Cube faces */}
          {['front', 'back', 'right', 'left', 'top', 'bottom'].map((face, i) => (
            <CubeFace key={face} face={face} index={i} />
          ))}
        </motion.div>

        {/* Inner glowing orb */}
        <motion.div
          className="absolute top-1/2 left-1/2 w-12 h-12 sm:w-14 sm:h-14 rounded-full"
          style={{
            transform: 'translate(-50%, -50%) translateZ(0)',
            background: 'radial-gradient(circle, #00f5ff 0%, transparent 70%)',
            boxShadow: '0 0 50px rgba(0, 245, 255, 0.7), 0 0 80px rgba(0, 245, 255, 0.4)',
          }}
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.8, 1, 0.8],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Orbiting rings */}
        <OrbitRing delay={0} size={160} color="cyan" />
        <OrbitRing delay={0.4} size={190} color="purple" reverse />
        <OrbitRing delay={0.8} size={220} color="pink" />
      </motion.div>

      {/* Floating particles around palace */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            width: particle.size,
            height: particle.size,
            background: particle.color,
            boxShadow: `0 0 8px ${particle.color}`,
            left: '50%',
            top: '50%',
          }}
          initial={{ x: particle.x, y: particle.y, opacity: 0 }}
          animate={{
            x: [particle.x, particle.x + 15, particle.x],
            y: [particle.y, particle.y - 20, particle.y],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: particle.delay,
          }}
        />
      ))}
    </div>
  )
}

const CubeFace = ({ face, index }) => {
  const transforms = {
    front: 'translateZ(80px)',
    back: 'rotateY(180deg) translateZ(80px)',
    right: 'rotateY(90deg) translateZ(80px)',
    left: 'rotateY(-90deg) translateZ(80px)',
    top: 'rotateX(90deg) translateZ(80px)',
    bottom: 'rotateX(-90deg) translateZ(80px)',
  }

  const colors = [
    'rgba(0, 245, 255, 0.12)',
    'rgba(179, 71, 255, 0.12)',
    'rgba(255, 71, 171, 0.12)',
    'rgba(0, 245, 255, 0.10)',
    'rgba(179, 71, 255, 0.10)',
    'rgba(255, 71, 171, 0.10)',
  ]

  return (
    <div
      className="absolute w-[160px] h-[160px] backdrop-blur-sm"
      style={{
        transform: transforms[face],
        background: `linear-gradient(135deg, ${colors[index]}, transparent)`,
        border: '1px solid rgba(0, 245, 255, 0.25)',
        boxShadow: 'inset 0 0 25px rgba(0, 245, 255, 0.08)',
        left: '30px',
        top: '30px',
      }}
    >
      {/* Grid pattern on face */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 245, 255, 0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 245, 255, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px',
        }}
      />

      {/* Corner accents */}
      <div
        className="absolute top-1.5 left-1.5 w-3 h-3 border-l border-t"
        style={{ borderColor: 'rgba(0, 245, 255, 0.4)' }}
      />
      <div
        className="absolute top-1.5 right-1.5 w-3 h-3 border-r border-t"
        style={{ borderColor: 'rgba(0, 245, 255, 0.4)' }}
      />
      <div
        className="absolute bottom-1.5 left-1.5 w-3 h-3 border-l border-b"
        style={{ borderColor: 'rgba(0, 245, 255, 0.4)' }}
      />
      <div
        className="absolute bottom-1.5 right-1.5 w-3 h-3 border-r border-b"
        style={{ borderColor: 'rgba(0, 245, 255, 0.4)' }}
      />
    </div>
  )
}

const OrbitRing = ({ delay, size, color, reverse = false }) => {
  const colors = {
    cyan: 'rgba(0, 245, 255, 0.35)',
    purple: 'rgba(179, 71, 255, 0.35)',
    pink: 'rgba(255, 71, 171, 0.35)',
  }

  return (
    <motion.div
      className="absolute top-1/2 left-1/2 rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
        border: `1px solid ${colors[color]}`,
        boxShadow: `0 0 15px ${colors[color]}`,
        transformStyle: 'preserve-3d',
      }}
      animate={{
        rotateX: [55, 55],
        rotateY: reverse ? [0, -360] : [0, 360],
      }}
      transition={{
        duration: reverse ? 22 : 18,
        repeat: Infinity,
        ease: 'linear',
        delay,
      }}
    >
      {/* Orbiting dot */}
      <motion.div
        className="absolute w-2.5 h-2.5 rounded-full"
        style={{
          background: colors[color],
          boxShadow: `0 0 12px ${colors[color]}`,
          top: -5,
          left: '50%',
          marginLeft: -5,
        }}
      />
    </motion.div>
  )
}

export default PalaceScene
