import { useState } from "react"
import { motion } from "motion/react"
import { Card, CardContent } from "./ui/card"
import { Badge } from "./ui/badge"
import { Button } from "./ui/button"
import { ImageWithFallback } from "./figma/ImageWithFallback"
import { ProjectModal } from "./project-modal"
import { ArrowLeft, Grid3X3, List, Search, Filter } from "lucide-react"
import { Input } from "./ui/input"

import nexaTechImage from 'figma:asset/365008c4d44ee1bc83205cb536564f877f1e4fec.png'
import soulSyncImage from 'figma:asset/89f8278c2581ec9383bb1b5baac1099bb7cad226.png'
import craveCoImage from 'figma:asset/919e82fb489495d75646ffa710c0ff468f9ced91.png'
import quadrant100kImage from '../assets/100k.jpg'
import awsEventVideoImage from '../assets/aws-event-video.png' 
import quadrantOverviewVideo from '../assets/quadrant_overview_video.png' // New import
import bhaskarBirthdayVideo from '../assets/bhaskar_birthday_video.png' // New import
import quadrantTechOverview from '../assets/quadrant_tech_overview.png' // New import

type Project = {
  id: string
  title: string
  category: "graphic" | "video"
  description: string
  image: string
  tags: string[]
  fullDescription: string
  tools: string[]
  videoUrl?: string // Added optional videoUrl
}

const projects: Project[] = [
  {
    id: "1",
    title: "NexaTech Solutions - NexaFlow",
    category: "graphic",
    description: "Productivity app promotional design",
    image: nexaTechImage,
    tags: ["App Design", "Product Marketing", "Tech Branding"],
    fullDescription: "Created a compelling promotional design for NexaFlow, a productivity application by NexaTech Solutions. The design emphasizes the AI-powered features and modern workflow automation capabilities through dynamic visuals and clean typography.",
    tools: ["Adobe Illustrator", "Photoshop", "Figma"]
  },
  {
    id: "2",
    title: "SoulSync - Fitness App Campaign",
    category: "graphic",
    description: "Wellness app promotional material",
    image: soulSyncImage,
    tags: ["Fitness", "App Marketing", "Lifestyle Design"],
    fullDescription: "Designed promotional material for SoulSync, a comprehensive fitness and wellness application. The design captures the energy and motivation of active lifestyle while highlighting key features like personalized routines and sleep tracking.",
    tools: ["Adobe Illustrator", "Photoshop", "InDesign"]
  },
  {
    id: "3",
    title: "Crave & Co. - Biryani Special",
    category: "graphic",
    description: "Restaurant food promotion design",
    image: craveCoImage,
    tags: ["Food Design", "Restaurant Marketing", "Social Media"],
    fullDescription: "Created an appetizing promotional design for Crave & Co.'s special biryani menu. The design emphasizes the authentic taste and quality ingredients while incorporating warm colors and textures that enhance the food's appeal.",
    tools: ["Adobe Photoshop", "Illustrator", "After Effects"]
  },
  {
    id: "7", 
    title: "Quadrant Technologies - 100K+ LinkedIn Followers",
    category: "video", 
    description: "Professional corporate showreel",
    image: quadrant100kImage, 
    tags: ["Video Editing", "Motion Graphics", "Corporate"],
    fullDescription: "Produced and edited a dynamic corporate showreel showcasing company achievements and culture. Incorporated motion graphics, professional color grading, and engaging transitions to create a compelling narrative.",
    tools: ["Adobe Premier Pro", "After Effects"], 
    videoUrl: "https://drive.google.com/file/d/1G_0quzdet9OM6KhCmeugyF76vhhZZSND/view?usp=sharing" 
  },
  {
    id: "16", 
    title: "AWS Event Video",
    category: "video",
    description: "Highlight reel for an AWS summit event.",
    image: awsEventVideoImage, 
    tags: ["Event Video", "Corporate", "Highlights"],
    fullDescription: "Created a dynamic highlight video for a major AWS event, capturing keynotes, attendee interactions, and product demonstrations. The video was designed to be fast-paced and engaging, suitable for post-event promotion and internal communication.",
    tools: ["Adobe Premier Pro", "After Effects"],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Placeholder video URL
  },
  {
    id: "8",
    title: "Social Media Campaign",
    category: "video",
    description: "Instagram video content series",
    image: quadrantOverviewVideo, // Updated to use new image
    tags: ["Social Media", "Short Form", "Content Creation"],
    fullDescription: "Created a series of engaging short-form video content for Instagram, focusing on brand storytelling and audience engagement. Optimized for mobile viewing with dynamic transitions and compelling narratives.",
    tools: ["Adobe Premier Pro", "After Effects", "Canva"],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Placeholder video URL
  },
  {
    id: "9",
    title: "Documentary Showreel",
    category: "video",
    description: "Travel documentary highlights reel",
    image: bhaskarBirthdayVideo, // Updated to use new image
    tags: ["Documentary", "Travel", "Cinematic"],
    fullDescription: "Edited and color graded a compelling documentary showreel featuring travel footage from various locations. Focused on storytelling through visual narrative and emotional pacing.",
    tools: ["Adobe Premier Pro", "After Effects", "DaVinci Resolve"],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Placeholder video URL
  },
  {
    id: "10",
    title: "Music Video Edit",
    category: "video",
    description: "Indie artist music video production",
    image: "https://images.unsplash.com/photo-1674319836004-f9cb376147c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxtdXNpYyUyMHN0dWRpbyUyMHJlY29yZGluZ3xlbnwxfHx8fDE3NTc4MzQ2OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", // Keeping placeholder for now
    tags: ["Music Video", "Creative Editing", "Visual Effects"],
    fullDescription: "Edited and produced a music video for an indie artist, incorporating creative visual effects, synchronized editing, and artistic color grading to complement the musical narrative.",
    tools: ["Adobe Premier Pro", "After Effects", "DaVinci Resolve"],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Placeholder video URL
  },
  {
    id: "11",
    title: "Wedding Highlight Reel",
    category: "video",
    description: "Cinematic wedding videography",
    image: quadrantTechOverview, // Updated to use new image
    tags: ["Wedding", "Cinematic", "Emotional"],
    fullDescription: "Crafted an emotional wedding highlight reel that captures the essence of the couple's special day through thoughtful editing, beautiful color grading, and synchronized music selection.",
    tools: ["Adobe Premier Pro", "After Effects", "DaVinci Resolve"],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Placeholder video URL
  }
]

const categories = [
  { id: "all", label: "All Work" },
  { id: "graphic", label: "Graphic Design" },
  { id: "video", label: "Video Editing" }
]

const viewModes = [
  { id: "grid", label: "Grid View", icon: Grid3X3 },
  { id: "list", label: "List View", icon: List }
]

interface AllWorksViewProps {
  onBack: () => void
}

export function AllWorksView({ onBack }: AllWorksViewProps) {
  const [activeCategory, setActiveCategory] = useState("all")
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [viewMode, setViewMode] = useState("grid")
  const [showFilters, setShowFilters] = useState(false)

  // Explicitly limit to 6 projects only (3 graphic + 3 video)
  const limitedProjects = projects.slice(0, 6)
  
  const filteredProjects = limitedProjects.filter(project => {
    const matchesCategory = activeCategory === "all" || project.category === activeCategory
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <motion.div 
        className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center gap-4"
              whileHover={{ x: -2 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <motion.button
                onClick={onBack}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.div
                  whileHover={{ x: -3 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <ArrowLeft className="w-5 h-5" />
                </motion.div>
                <span>Back to Portfolio</span>
              </motion.button>
              <div className="w-px h-6 bg-border" />
              <h1 className="text-2xl font-bold">All Works</h1>
              <Badge variant="outline" className="ml-2">
                {filteredProjects.length} of 6 projects
              </Badge>
            </motion.div>

            <div className="flex items-center gap-4">
              {/* Search */}
              <motion.div 
                className="relative"
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: "auto", opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </motion.div>

              {/* View Mode Toggle */}
              <motion.div 
                className="flex items-center border border-border rounded-lg overflow-hidden"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.3 }}
              >
                {viewModes.map((mode) => (
                  <motion.button
                    key={mode.id}
                    onClick={() => setViewMode(mode.id)}
                    className={`p-2 transition-colors ${
                      viewMode === mode.id
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-muted"
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <mode.icon className="w-4 h-4" />
                  </motion.button>
                ))}
              </motion.div>

              {/* Filter Toggle */}
              <motion.button
                onClick={() => setShowFilters(!showFilters)}
                className={`p-2 rounded-lg border border-border transition-colors ${
                  showFilters ? "bg-primary text-primary-foreground" : "hover:bg-muted"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.4 }}
              >
                <Filter className="w-4 h-4" />
              </motion.button>
            </div>
          </div>

          {/* Filters */}
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ 
              height: showFilters ? "auto" : 0, 
              opacity: showFilters ? 1 : 0 
            }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pt-4 border-t border-border mt-4">
              <div className="flex flex-wrap gap-3">
                {categories.map((category) => (
                  <motion.button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`px-4 py-2 rounded-full transition-all duration-300 ${
                      activeCategory === category.id
                        ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                        : "border border-border hover:bg-muted"
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {category.label}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <motion.div
                  whileHover={{ 
                    y: -8,
                    rotateY: 2,
                    rotateX: 2,
                  }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 300,
                    damping: 20
                  }}
                  style={{ perspective: 1000 }}
                >
                  <Card 
                    className="group cursor-pointer overflow-hidden border-0 bg-card/50 backdrop-blur-sm relative h-[400px] flex flex-col"
                    onClick={() => setSelectedProject(project)}
                  >
                    {/* Hover effects */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 rounded-lg"
                      transition={{ duration: 0.3 }}
                    />
                    
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full"
                      transition={{ duration: 0.8, ease: "easeInOut" }}
                    />

                    <div className="relative overflow-hidden">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                      >
                        <ImageWithFallback
                          src={project.image}
                          alt={project.title}
                          className="w-full h-48 object-cover"
                        />
                      </motion.div>
                      
                      <motion.div 
                        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                      
                      <motion.div 
                        className="absolute bottom-4 left-4 right-4"
                        initial={{ y: 20, opacity: 0 }}
                        whileHover={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                      >
                        <Badge variant="secondary" className="mb-2 bg-white/90 text-black">
                          {categories.find(cat => cat.id === project.category)?.label}
                        </Badge>
                        <p className="text-white text-sm font-medium">
                          ✨ Click to view details
                        </p>
                      </motion.div>
                    </div>
                    
                    <CardContent className="p-6 relative z-10 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-lg font-semibold mb-2 line-clamp-2">
                          {project.title}
                        </h3>
                        
                        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                          {project.description}
                        </p>
                      </div>
                      
                      <div className="flex flex-wrap gap-1">
                        {project.tags.slice(0, 2).map((tag, tagIndex) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        {project.tags.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{project.tags.length - 2}
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
              >
                <Card 
                  className="group cursor-pointer overflow-hidden border-0 bg-card/50 backdrop-blur-sm relative"
                  onClick={() => setSelectedProject(project)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center gap-6">
                      <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                        <ImageWithFallback
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="text-xl font-semibold truncate">
                            {project.title}
                          </h3>
                          <Badge variant="outline" className="ml-4 flex-shrink-0">
                            {categories.find(cat => cat.id === project.category)?.label}
                          </Badge>
                        </div>
                        
                        <p className="text-muted-foreground mb-3 line-clamp-2">
                          {project.fullDescription}
                        </p>
                        
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold mb-2">No projects found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search terms or filters
            </p>
          </motion.div>
        )}
      </div>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  )
}