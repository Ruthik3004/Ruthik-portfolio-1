import { Moon, Sun } from "lucide-react"
import { Button } from "./ui/button"
import { useTheme } from "./theme-provider"
import { motion } from "motion/react"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0, rotate: -180 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ 
        duration: 0.6, 
        delay: 2,
        type: "spring", 
        stiffness: 200 
      }}
      className="fixed top-6 right-6 z-50"
    >
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        className="size-12 rounded-full bg-background/80 backdrop-blur-sm border relative overflow-hidden group"
      >
        {/* Hover glow effect */}
        <motion.div
          className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-600/20 opacity-0 group-hover:opacity-100"
          transition={{ duration: 0.3 }}
        />
        
        {/* Rotating border on hover */}
        <motion.div
          className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100"
          style={{
            background: "conic-gradient(from 0deg, transparent, rgba(59, 130, 246, 0.3), transparent)"
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />

        <motion.div
          initial={false}
          animate={{ 
            rotate: theme === "dark" ? 360 : 0,
          }}
          transition={{ 
            duration: 0.5, 
            ease: "easeInOut",
            type: "spring",
            stiffness: 200
          }}
          whileHover={{ 
            scale: 1.1,
            y: -1
          }}
          whileTap={{ scale: 0.9 }}
          className="relative z-10"
        >
          <motion.div
            animate={{
              opacity: theme === "dark" ? 0 : 1,
              rotate: theme === "dark" ? -90 : 0,
              scale: theme === "dark" ? 0.5 : 1
            }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <Sun className="h-5 w-5" />
          </motion.div>
          
          <motion.div
            animate={{
              opacity: theme === "dark" ? 1 : 0,
              rotate: theme === "dark" ? 0 : 90,
              scale: theme === "dark" ? 1 : 0.5
            }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <Moon className="h-5 w-5" />
          </motion.div>
        </motion.div>
        
        <span className="sr-only">Toggle theme</span>
      </Button>
    </motion.div>
  )
}