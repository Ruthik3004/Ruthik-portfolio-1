import { useState } from "react"
import { ThemeProvider } from "./components/theme-provider"
import { LoadingScreen } from "./components/loading-screen"
import { ThemeToggle } from "./components/theme-toggle"
import { HeroSection } from "./components/hero-section"
import { AboutSection } from "./components/about-section"
import { PortfolioSection } from "./components/portfolio-section"
import { ExperienceSection } from "./components/experience-section"
import { ContactSection } from "./components/contact-section"
import { AllWorksView } from "./components/all-works-view"
import { Footer } from "./components/footer"
import { Toaster } from "./components/ui/sonner"
import { motion, AnimatePresence } from "motion/react"

type ViewMode = "portfolio" | "allworks"

export default function App() {
  const [isLoadingComplete, setIsLoadingComplete] = useState(false)
  const [currentView, setCurrentView] = useState<ViewMode>("portfolio")

  const handleViewAllWorks = () => {
    setCurrentView("allworks")
  }

  const handleBackToPortfolio = () => {
    setCurrentView("portfolio")
  }

  return (
    <ThemeProvider defaultTheme="dark" storageKey="ruthik-portfolio-theme">
      <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        {!isLoadingComplete && (
          <LoadingScreen onLoadingComplete={() => setIsLoadingComplete(true)} />
        )}
        
        {isLoadingComplete && (
          <>
            {currentView === "portfolio" && <ThemeToggle />}
            
            <AnimatePresence mode="wait">
              {currentView === "portfolio" ? (
                <motion.div
                  key="portfolio"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                >
                  <motion.main
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  >
                    <HeroSection />
                    <AboutSection />
                    <PortfolioSection onViewAllWorks={handleViewAllWorks} />
                    <ExperienceSection />
                    <ContactSection />
                  </motion.main>
                  
                  <Footer />
                </motion.div>
              ) : (
                <motion.div
                  key="allworks"
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 100 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                >
                  <AllWorksView onBack={handleBackToPortfolio} />
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
        
        <Toaster />
      </div>
    </ThemeProvider>
  )
}