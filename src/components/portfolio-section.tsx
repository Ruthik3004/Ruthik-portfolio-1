import { useState } from "react"
import { motion } from "motion/react"
import { Card, CardContent } from "./ui/card"
import { Badge } from "./ui/badge"
import { Button } from "./ui/button"
import { ImageWithFallback } from "./figma/ImageWithFallback"
import { ProjectModal } from "./project-modal"
import holiDesign from 'figma:asset/8db1a737ae5d9914a8bd2104b65a22a9fc45e6e9.png'
import shivaratriDesign from 'figma:asset/dd868d455ac01e09154a2f2e891b1ab14cd3f2dc.png'
import janmashtamiDesign from 'figma:asset/2ff121a3ed8f16b771a6d3df6fe2137f4c06324c.png'
import nexaTechImage from 'figma:asset/365008c4d44ee1bc83205cb536564f877f1e4fec.png'
import soulSyncImage from 'figma:asset/89f8278c2581ec9383bb1b5baac1099bb7cad226.png'
import craveCoImage from 'figma:asset/919e82fb489495d75646ffa710c0ff468f9ced91.png'
import chiranjeeviFlyer from 'figma:asset/28e742897efcf48a8f738df995718f40b4a1e579.png'
import pawanKalyanFlyer1 from 'figma:asset/a19019561b2ffe62da27c35004f8014d92aad699.png'
import pawanKalyanFlyer2 from 'figma:asset/3422f4b42369a40ac648f1a904e2b24f34075d32.png'
import quadrant100kImage from '../assets/100k.jpg' // Import the new image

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
    tags: ["Social Media", "Product Marketing", "Tech Branding"],
    fullDescription: "Created a compelling promotional design for NexaFlow, a productivity application by NexaTech Solutions. The design emphasizes the AI-powered features and modern workflow automation capabilities through dynamic visuals and clean typography.",
    tools: ["Adobe Illustrator", "Photoshop"]
  },
  {
    id: "2",
    title: "SoulSync - Fitness App Campaign",
    category: "graphic",
    description: "Wellness app promotional material",
    image: soulSyncImage,
    tags: ["Fitness", "App Marketing", "Lifestyle Design"],
    fullDescription: "Designed promotional material for SoulSync, a comprehensive fitness and wellness application. The design captures the energy and motivation of active lifestyle while highlighting key features like personalized routines and sleep tracking.",
    tools: ["Adobe Photosho"]
  },
  {
    id: "3",
    title: "Crave & Co. - Biryani Special",
    category: "graphic",
    description: "Restaurant food promotion design",
    image: craveCoImage,
    tags: ["Food Design", "Restaurant Marketing", "Social Media"],
    fullDescription: "Created an appetizing promotional design for Crave & Co.'s special biryani menu. The design emphasizes the authentic taste and quality ingredients while incorporating warm colors and textures that enhance the food's appeal.",
    tools: ["Adobe Photoshop"]
  },
  {
    id: "4",
    title: "Quadrant Technologies - Happy Holi",
    category: "graphic",
    description: "Festival celebration social media design",
    image: holiDesign,
    tags: ["Festival Design", "Social Media", "Corporate Branding"],
    fullDescription: "Created a vibrant and colorful Happy Holi celebration design for Quadrant Technologies. The design captures the joyful spirit of the festival with dynamic color splashes, traditional elements, and festive imagery while maintaining the company's professional brand identity.",
    tools: ["Adobe Illustrator", "Photoshop"]
  },
  {
    id: "5",
    title: "Quadrant Technologies - Maha Shivaratri",
    category: "graphic",
    description: "Religious festival celebration design",
    image: shivaratriDesign,
    tags: ["Festival Design", "Religious", "Corporate Communication"],
    fullDescription: "Designed a spiritual and elegant Maha Shivaratri greeting for Quadrant Technologies. The design features Lord Shiva's serene illustration with modern typography and a harmonious color palette that conveys reverence while maintaining contemporary appeal.",
    tools: ["Adobe Illustrator", "Photoshop"]
  },
  {
    id: "6",
    title: "Quadrant Technologies - Krishna Janmashtami",
    category: "graphic",
    description: "Traditional festival celebration design",
    image: janmashtamiDesign,
    tags: ["Festival Design", "Traditional", "Illustration"],
    fullDescription: "Created a charming Krishna Janmashtami celebration design featuring Lord Krishna in a modern work environment. The design beautifully blends traditional festival elements with contemporary workspace imagery, creating a unique and engaging visual narrative.",
    tools: ["Adobe Illustrator", "Photoshop"]
  },
  {
    id: "12",
    title: "Megastar Chiranjeevi Birthday Celebration",
    category: "graphic",
    description: "Celebrity birthday celebration flyer",
    image: chiranjeeviFlyer,
    tags: ["Celebrity Design", "Birthday Flyer", "Fan Art"],
    fullDescription: "Designed a vibrant birthday celebration flyer for Megastar Chiranjeevi featuring multiple iconic looks and poses. The design captures the superstar's legendary screen presence with dynamic golden typography and cinematic lighting effects.",
    tools: ["Adobe Photoshop", "Illustrator"]
  },
  {
    id: "13",
    title: "Pawan Kalyan Birthday & OG Movie Celebration",
    category: "graphic",
    description: "Celebrity birthday and movie promotion flyer",
    image: pawanKalyanFlyer1,
    tags: ["Movie Promotion", "Celebrity Design", "Power Star"],
    fullDescription: "Created a powerful promotional flyer celebrating Pawan Kalyan's birthday and the grand release of OG movie. The design features dramatic red tones, intense character portrayal, and bold typography that reflects the action-packed nature of the film.",
    tools: ["Adobe Photoshop", "AI"]
  },
  {
    id: "14",
    title: "Pawan Kalyan Birthday Tribute",
    category: "graphic",
    description: "Deputy CM birthday celebration design",
    image: pawanKalyanFlyer2,
    tags: ["Political Design", "Birthday Tribute", "Leadership"],
    fullDescription: "Designed an elegant birthday tribute flyer for Pawan Kalyan highlighting his role as Deputy CM of Andhra Pradesh. The design combines political leadership imagery with celebratory elements, featuring dynamic red geometric patterns and professional typography.",
    tools: ["Adobe Photoshop", "Illustrator"]
  },
  {
    id: "15", // New project ID
    title: "Quadrant Technologies - 100K+ LinkedIn Followers",
    category: "graphic",
    description: "Social media graphic celebrating 100K+ LinkedIn followers.",
    image: quadrant100kImage, // Using the newly uploaded image
    tags: ["Social Media", "Milestone", "Corporate Branding", "LinkedIn"],
    fullDescription: "Designed a celebratory graphic for Quadrant Technologies to announce and commemorate reaching over 100,000 followers on LinkedIn. The design uses vibrant colors and clear messaging to highlight this significant corporate milestone.",
    tools: ["Adobe Illustrator", "Photoshop"]
  },
  {
    id: "7",
    title: "Corporate Video Edit",
    category: "video",
    description: "Professional corporate showreel",
    image: "https://images.unsplash.com/photo-1502209877429-d7c6df9eb3f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx2aWRlbyUyMGVkaXRpbmclMjB0aW1lbGluZXxlbnwxfHx8fDE3NTc3NjQ3Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", // Changed from 100k.jpg
    tags: ["Video Editing", "Motion Graphics", "Corporate"],
    fullDescription: "Produced and edited a dynamic corporate showreel showcasing company achievements and culture. Incorporated motion graphics, professional color grading, and engaging transitions to create a compelling narrative.",
    tools: ["Adobe Premier Pro", "After Effects", "DaVinci Resolve"],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Placeholder video URL
  },
  {
    id: "8",
    title: "Social Media Campaign",
    category: "video",
    description: "Instagram video content series",
    image: "https://images.unsplash.com/photo-1575320854760-bfffc3550640?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx2aWRlbyUyMGVkaXRpbmclMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzU3NzU3ODA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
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
    image: "https://images.unsplash.com/photo-1693645325820-03c4be5b7031?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxjaW5lbWElMjBjYW1lcmElMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzU3ODQyNzA3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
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
    image: "https://images.unsplash.com/photo-1674319836004-f9cb376147c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxtdXNpYyUyMHN0dWRpbyUyMHJlY29yZGluZ3xlbnwxfHx8fDE3NTc4MzQ2OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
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
    image: "https://images.unsplash.com/photo-1575320854760-bfffc3550640?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx2aWRlbyUyMGVkaXRpbmclMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzU3NzU3ODA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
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

interface PortfolioSectionProps {
  onViewAllWorks?: () => void
}

export function PortfolioSection({ onViewAllWorks }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState("all")
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const filteredProjects = activeCategory === "all" 
    ? (() => {
        // For "All Work", show only 3 graphic design + 3 video editing projects
        const graphicProjects = projects.filter(p => p.category === "graphic").slice(0, 3)
        const videoProjects = projects.filter(p => p.category === "video").slice(0, 3)
        return [...graphicProjects, ...videoProjects]
      })()
    : projects.filter(project => project.category === activeCategory)

  return (
    <section id="portfolio" className="py-24 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Portfolio</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Explore my creative journey through diverse projects spanning graphic design and video editing
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? "default" : "outline"}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2 rounded-full transition-all duration-300 ${
                activeCategory === category.id
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white border-0"
                  : "hover:scale-105"
              }`}
            >
              {category.label}
            </Button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <motion.div
                whileHover={{ 
                  y: -12,
                  rotateY: 5,
                  rotateX: 5,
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
                  className="group cursor-pointer overflow-hidden border-0 bg-card/50 backdrop-blur-sm relative"
                  onClick={() => setSelectedProject(project)}
                >
                  {/* Hover glow effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 rounded-lg"
                    transition={{ duration: 0.3 }}
                  />
                  
                  {/* Shimmer effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full"
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                  />

                  <div className="relative overflow-hidden">
                    <motion.div
                      whileHover={{ scale: 1.15 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                      <ImageWithFallback
                        src={project.image}
                        alt={project.title}
                        className="w-full h-48 object-cover"
                      />
                    </motion.div>
                    
                    {/* Enhanced overlay */}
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
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        <Badge variant="secondary" className="mb-2 bg-white/90 text-black">
                          {categories.find(cat => cat.id === project.category)?.label}
                        </Badge>
                      </motion.div>
                      <motion.p 
                        className="text-white text-sm font-medium"
                        whileHover={{ x: 2 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        ✨ Click to view details
                      </motion.p>
                    </motion.div>
                  </div>
                  
                  <CardContent className="p-6 relative z-10 min-h-[200px] flex flex-col justify-between">
                    <motion.h3 
                      className="text-xl font-semibold mb-2 transition-colors"
                      whileHover={{ 
                        color: "rgb(59, 130, 246)",
                        x: 4
                      }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      {project.title}
                    </motion.h3>
                    
                    <motion.p 
                      className="text-muted-foreground mb-4"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      {project.description}
                    </motion.p>
                    
                    <motion.div 
                      className="flex flex-wrap gap-2"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      {project.tags.slice(0, 2).map((tag, tagIndex) => (
                        <motion.div
                          key={tag}
                          whileHover={{ 
                            scale: 1.1,
                            rotate: 2
                          }}
                          transition={{ 
                            type: "spring", 
                            stiffness: 400,
                            delay: tagIndex * 0.1 
                          }}
                        >
                          <Badge variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        </motion.div>
                      ))}
                      {project.tags.length > 2 && (
                        <motion.div
                          whileHover={{ 
                            scale: 1.1,
                            backgroundColor: "rgba(59, 130, 246, 0.1)"
                          }}
                          transition={{ type: "spring", stiffness: 400 }}
                        >
                          <Badge variant="outline" className="text-xs">
                            +{project.tags.length - 2}
                          </Badge>
                        </motion.div>
                      )}
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Project Modal */}
        <ProjectModal
          project={selectedProject}
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  )
}