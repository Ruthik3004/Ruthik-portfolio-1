import { motion } from "motion/react"
import { ChevronDown, Sparkles } from "lucide-react"

// Enhanced Cinematic Background Component
function CinematicBackground() {
  return (
    <div 
      className="fixed inset-0 w-full h-full"
      style={{ zIndex: -10 }}
      aria-hidden
    >
      {/* Deep Dark Base */}
      <div className="absolute inset-0 bg-black" />
      
      {/* Primary Dark Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-slate-900 to-black" />
      
      {/* Secondary Color Gradient */}
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-950/60 via-purple-950/40 to-slate-950/80" />
      
      {/* Radial Dark Gradient for depth */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/20 to-black/60" />
      
      {/* Subtle animated gradient orbs */}
      <div className="absolute inset-0 opacity-25">
        <motion.div 
          className="absolute inset-0"
          style={{
            backgroundSize: '150px 150px, 100px 100px, 250px 250px',
            backgroundImage: `
              radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.15) 0%, transparent 60%),
              radial-gradient(circle at 75% 75%, rgba(147, 51, 234, 0.12) 0%, transparent 60%),
              radial-gradient(circle at 50% 50%, rgba(6, 182, 212, 0.1) 0%, transparent 70%)
            `,
            backgroundPosition: '0 0, 60px 60px, 0 0'
          }}
          animate={{
            backgroundPosition: [
              '0 0, 60px 60px, 0 0',
              '150px 150px, 210px 210px, 125px 125px',
              '300px 300px, 360px 360px, 250px 250px',
              '0 0, 60px 60px, 0 0'
            ]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Subtle moving mesh pattern */}
      <motion.div 
        className="absolute inset-0 opacity-8"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px'
        }}
        animate={{
          backgroundPosition: ['0 0', '80px 80px', '160px 160px', '0 0']
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Subtle floating orbs */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute w-96 h-96 rounded-full blur-3xl opacity-15"
          style={{
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, rgba(147, 51, 234, 0.2) 50%, transparent 100%)',
            top: '20%',
            left: '10%'
          }}
          animate={{
            x: [0, 120, 0],
            y: [0, -60, 0],
            scale: [1, 1.15, 1]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div
          className="absolute w-80 h-80 rounded-full blur-3xl opacity-12"
          style={{
            background: 'radial-gradient(circle, rgba(147, 51, 234, 0.25) 0%, rgba(236, 72, 153, 0.15) 50%, transparent 100%)',
            top: '60%',
            right: '15%'
          }}
          animate={{
            x: [0, -100, 0],
            y: [0, 80, 0],
            scale: [1, 0.85, 1]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.div
          className="absolute w-72 h-72 rounded-full blur-3xl opacity-10"
          style={{
            background: 'radial-gradient(circle, rgba(6, 182, 212, 0.2) 0%, rgba(59, 130, 246, 0.15) 50%, transparent 100%)',
            top: '40%',
            left: '60%'
          }}
          animate={{
            x: [0, -80, 0],
            y: [0, -50, 0],
            scale: [1, 1.25, 1]
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Enhanced dark vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />
      
      {/* Additional edge darkening */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
      
      {/* Center highlight for content */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/30" />
    </div>
  );
}

export function HeroSection() {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Cinematic Background */}
      <CinematicBackground />
      
      {/* Enhanced Floating Particles */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              background: `linear-gradient(45deg, rgba(59, 130, 246, ${0.3 + i * 0.05}), rgba(147, 51, 234, ${0.2 + i * 0.03}))`,
              left: `${5 + i * 8}%`,
              top: `${60 + Math.sin(i) * 25}%`
            }}
            animate={{
              y: [0, -120, 0],
              x: [0, Math.sin(i) * 40, 0],
              opacity: [0, 0.8, 0],
              scale: [0.5, 1.2, 0.5]
            }}
            transition={{
              duration: 5 + i * 0.8,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-20 text-center text-white px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.h1 
            className="text-6xl md:text-8xl font-bold mb-4 tracking-tight cursor-pointer relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
            whileHover={{ 
              scale: 1.02,
              y: -5,
            }}
            onHoverStart={() => {
              // Add sparkle effect on hover
            }}
          >
            {/* Neural-inspired Sparkle Effects */}
            <motion.div
              className="absolute -top-6 -right-6"
              initial={{ opacity: 0, scale: 0 }}
              whileHover={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                animate={{
                  rotate: 360,
                  scale: [1, 1.2, 1]
                }}
                transition={{
                  rotate: { duration: 8, repeat: Infinity, ease: "linear" },
                  scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                }}
              >
                <Sparkles className="w-8 h-8 text-blue-400" />
              </motion.div>
            </motion.div>
            
            <motion.div
              className="absolute -bottom-4 -left-4"
              initial={{ opacity: 0, scale: 0 }}
              whileHover={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <motion.div
                animate={{
                  rotate: -360,
                  scale: [1, 1.1, 1]
                }}
                transition={{
                  rotate: { duration: 6, repeat: Infinity, ease: "linear" },
                  scale: { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
                }}
              >
                <Sparkles className="w-6 h-6 text-purple-400" />
              </motion.div>
            </motion.div>

            <motion.span
              whileHover={{
                textShadow: [
                  "0 0 20px rgba(255,255,255,0.5)",
                  "0 0 40px rgba(59, 130, 246, 0.8)",
                  "0 0 30px rgba(147, 51, 234, 0.6)",
                  "0 0 20px rgba(255,255,255,0.5)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              Ruthik
            </motion.span>
            <br />
            <motion.span 
              className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent"
              whileHover={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
              }}
              style={{
                backgroundSize: "200% 200%"
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              Murarkar
            </motion.span>
          </motion.h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="space-y-4"
        >
          <motion.p 
            className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.span
              whileHover={{ color: "rgb(59, 130, 246)" }}
              transition={{ duration: 0.3 }}
            >
              Graphic Designer
            </motion.span>
            <span className="mx-2">•</span>
            <motion.span
              whileHover={{ color: "rgb(147, 51, 234)" }}
              transition={{ duration: 0.3 }}
            >
              Video Editor
            </motion.span>
          </motion.p>
          <motion.p 
            className="text-lg text-gray-300 max-w-xl mx-auto"
            whileHover={{ 
              scale: 1.02,
              textShadow: "0 0 10px rgba(255,255,255,0.3)"
            }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            Crafting compelling visual narratives through innovative design and cinematic storytelling
          </motion.p>
        </motion.div>

        {/* Interactive Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.2, type: "spring", stiffness: 200 }}
          className="mt-12"
        >
          <motion.div
            className="w-20 h-20 mx-auto rounded-full flex items-center justify-center cursor-pointer relative group"
            style={{
              background: "linear-gradient(45deg, rgba(59, 130, 246, 0.2), rgba(147, 51, 234, 0.2))",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255, 255, 255, 0.1)"
            }}
            whileHover={{ 
              scale: 1.1,
              rotate: 5,
            }}
            whileTap={{ scale: 0.95 }}
            animate={{ 
              boxShadow: [
                "0 0 20px rgba(59, 130, 246, 0.3)",
                "0 0 40px rgba(147, 51, 234, 0.4)",
                "0 0 20px rgba(59, 130, 246, 0.3)"
              ]
            }}
            transition={{ 
              boxShadow: { duration: 3, repeat: Infinity, ease: "easeInOut" },
              scale: { type: "spring", stiffness: 300 },
              rotate: { type: "spring", stiffness: 300 }
            }}
          >
            {/* Inner glow */}
            <div className="absolute inset-1 rounded-full bg-gradient-to-br from-white/10 to-transparent" />
            
            <motion.span
              className="text-2xl font-bold relative z-10"
              animate={{
                textShadow: [
                  "0 0 10px rgba(255,255,255,0.5)",
                  "0 0 20px rgba(59, 130, 246, 0.8)",
                  "0 0 10px rgba(255,255,255,0.5)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              RM
            </motion.span>

            {/* Rotating border */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: "conic-gradient(from 0deg, transparent, rgba(59, 130, 246, 0.5), transparent)"
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <motion.button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/70 hover:text-white transition-colors cursor-pointer group z-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.5 }}
        whileHover={{ 
          scale: 1.1,
          y: -2
        }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center space-y-3 relative"
        >
          {/* Glowing background */}
          <motion.div
            className="absolute inset-0 rounded-full blur-lg opacity-0 group-hover:opacity-30"
            style={{
              background: "radial-gradient(circle, rgba(59, 130, 246, 0.4) 0%, transparent 70%)"
            }}
            whileHover={{ scale: 1.5 }}
            transition={{ duration: 0.3 }}
          />
          
          <motion.span 
            className="text-xs uppercase tracking-[0.2em] font-medium relative z-10"
            whileHover={{
              letterSpacing: "0.25em",
              textShadow: "0 0 10px rgba(255,255,255,0.5)"
            }}
            transition={{ duration: 0.3 }}
          >
            Explore
          </motion.span>
          
          <motion.div
            className="relative"
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <ChevronDown className="w-5 h-5 relative z-10" />
            
            {/* Animated circle */}
            <motion.div
              className="absolute inset-0 border border-white/30 rounded-full"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      </motion.button>
    </section>
  )
}