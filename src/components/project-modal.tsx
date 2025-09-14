import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { X, ExternalLink, ZoomIn, Download } from "lucide-react"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import { ImageWithFallback } from "./figma/ImageWithFallback"

type Project = {
  id: string
  title: string
  category: "graphic" | "video" | "uiux"
  description: string
  image: string
  tags: string[]
  fullDescription: string
  tools: string[]
}

interface ProjectModalProps {
  project: Project | null
  isOpen: boolean
  onClose: () => void
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  const [showFullImage, setShowFullImage] = useState(false)
  
  if (!project) return null

  const handleImageClick = () => {
    setShowFullImage(true)
  }

  const handleDownloadImage = () => {
    // Create a link element and trigger download
    const link = document.createElement('a')
    link.href = project.image
    link.download = `${project.title.replace(/\s+/g, '-').toLowerCase()}.jpg`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-background rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
              {/* Header */}
              <div className="relative group">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="cursor-pointer"
                  onClick={handleImageClick}
                >
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 md:h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  
                  {/* Zoom Overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-black/20 flex items-center justify-center"
                  >
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="bg-white/20 backdrop-blur-sm rounded-full p-4"
                    >
                      <ZoomIn className="w-8 h-8 text-white" />
                    </motion.div>
                  </motion.div>
                </motion.div>
                
                {/* Close Button */}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="absolute top-4 right-4 bg-black/20 hover:bg-black/40 text-white border-0 backdrop-blur-sm"
                >
                  <X className="h-5 w-5" />
                </Button>

                {/* Title Overlay */}
                <div className="absolute bottom-6 left-6 right-6">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {project.title}
                  </h2>
                  <p className="text-gray-200 text-lg">{project.description}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8 overflow-y-auto max-h-96">
                <div className="grid md:grid-cols-3 gap-8">
                  {/* Description */}
                  <div className="md:col-span-2">
                    <h3 className="text-xl font-semibold mb-4">Project Overview</h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {project.fullDescription}
                    </p>

                    {/* Tags */}
                    <div className="mb-6">
                      <h4 className="font-semibold mb-3">Tags</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="px-3 py-1">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Sidebar */}
                  <div>
                    <div className="bg-muted/50 rounded-lg p-6">
                      <h4 className="font-semibold mb-4">Tools Used</h4>
                      <div className="space-y-2">
                        {project.tools.map((tool) => (
                          <div 
                            key={tool}
                            className="flex items-center space-x-2"
                          >
                            <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full" />
                            <span className="text-sm text-muted-foreground">{tool}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-6 pt-6 border-t border-border space-y-3">
                        <Button 
                          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
                          onClick={handleImageClick}
                        >
                          {project?.category === "video" ? (
                            <>
                              <ExternalLink className="w-4 h-4 mr-2" />
                              View Video
                            </>
                          ) : (
                            <>
                              <ZoomIn className="w-4 h-4 mr-2" />
                              View Full Size
                            </>
                          )}
                        </Button>
                        
                        <Button 
                          variant="outline"
                          className="w-full"
                          onClick={handleDownloadImage}
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Download Image
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Full Size Image Modal */}
          <AnimatePresence>
            {showFullImage && (
              <>
                {/* Full Image Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setShowFullImage(false)}
                  className="fixed inset-0 bg-black/95 backdrop-blur-md z-[60] flex items-center justify-center p-4"
                />
                
                {/* Full Size Image */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ type: "spring", damping: 25, stiffness: 300 }}
                  className="fixed inset-0 z-[60] flex items-center justify-center p-4"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="relative max-w-7xl max-h-[95vh] w-full h-full flex items-center justify-center">
                    {/* Close Button */}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setShowFullImage(false)}
                      className="absolute top-4 right-4 bg-black/20 hover:bg-black/40 text-white border-0 backdrop-blur-sm z-10"
                    >
                      <X className="h-6 w-6" />
                    </Button>

                    {/* Download Button */}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleDownloadImage}
                      className="absolute top-4 right-16 bg-black/20 hover:bg-black/40 text-white border-0 backdrop-blur-sm z-10"
                    >
                      <Download className="h-5 w-5" />
                    </Button>

                    {/* Full Size Image */}
                    <motion.div
                      initial={{ scale: 0.9 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3 }}
                      className="relative rounded-lg overflow-hidden shadow-2xl max-w-full max-h-full"
                    >
                      <ImageWithFallback
                        src={project.image}
                        alt={`${project.title} - Full Size`}
                        className="max-w-full max-h-[95vh] object-contain"
                      />
                    </motion.div>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </>
      )}
    </AnimatePresence>
  )
}