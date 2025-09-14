import { motion } from "motion/react"
import { Button } from "./ui/button"
import { Download, Palette, Video, Film } from "lucide-react"
import { Card, CardContent } from "./ui/card"
import resumeImage from 'figma:asset/17c9fd6d35705e41267858e2795e0f6faa35cf96.png'
import portraitImage from 'figma:asset/c2d10dd85cc31ef80530cd2faeb9197aed804496.png'

export function AboutSection() {
  const skills = [
    {
      icon: Palette,
      title: "Graphic Design",
      description: "Creating compelling visual identities, posters, branding materials, and print designs that capture attention and communicate effectively."
    },
    {
      icon: Video,
      title: "Video Editing",
      description: "Crafting engaging video content from social media edits to showreels with professional storytelling techniques and motion graphics."
    },
    {
      icon: Film,
      title: "Motion Graphics",
      description: "Designing dynamic animated content and visual effects that bring static designs to life with compelling motion and timing."
    }
  ]

  const handleResumeDownload = () => {
    const link = document.createElement('a')
    link.href = resumeImage
    link.download = 'Ruthik_Murarkar_Resume.png'
    link.target = '_blank'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <section id="about" className="py-24 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold mb-6">Hi, I'm Ruthik</h3>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Hi, I’m Ruthik Murarkar. I’m a Graphic Designer and Video Editor who turns coffee into concepts and pixels into stories.

For me, design is not just about making things look good, it’s about creating visuals that speak, connect, and sometimes even make people smile. I enjoy working on branding, social media designs, motion graphics, and cinematic video edits that blend creativity with purpose.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              My style is minimal, cinematic, and playful. Think of it as your favorite movie trailer in design form. Whether it’s a logo, a poster, or a perfectly timed video cut, I aim to create visuals that stick with people.

In short, I design, I edit, I create… and yes, I probably care way too much about finding the perfect font.
            </p>
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button 
                onClick={handleResumeDownload}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3 rounded-full relative overflow-hidden group"
              >
                {/* Shimmer effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.6 }}
                />
                
                <motion.div
                  className="flex items-center relative z-10"
                  whileHover={{ x: 2 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <motion.div
                    whileHover={{ rotate: -10, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <Download className="w-4 h-4 mr-2" />
                  </motion.div>
                  Download Resume
                </motion.div>
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-center">
              <motion.div
                className="relative"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-cyan-500/20 to-blue-500/20 rounded-full blur-xl animate-pulse"></div>
                <img
                  src={portraitImage}
                  alt="Ruthik Murarkar Portrait"
                  className="relative z-10 w-80 h-80 object-cover rounded-full border-4 border-cyan-500/50"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <motion.div
                whileHover={{ 
                  y: -8,
                  transition: { type: "spring", stiffness: 300 }
                }}
              >
                <Card className="h-full border-0 bg-card/50 backdrop-blur-sm group cursor-pointer relative overflow-hidden">
                  {/* Hover glow effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-600/5 opacity-0 group-hover:opacity-100"
                    transition={{ duration: 0.3 }}
                  />
                  
                  <CardContent className="p-8 text-center relative z-10">
                    <motion.div
                      whileHover={{ 
                        scale: 1.15, 
                        rotate: [0, -10, 10, 0],
                        y: -5
                      }}
                      transition={{ 
                        type: "spring", 
                        stiffness: 300,
                        rotate: { duration: 0.6 }
                      }}
                      className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-6 relative"
                    >
                      {/* Icon glow */}
                      <motion.div
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 blur-md opacity-50"
                        whileHover={{ scale: 1.2, opacity: 0.8 }}
                        transition={{ duration: 0.3 }}
                      />
                      
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 400 }}
                        className="relative z-10"
                      >
                        <skill.icon className="w-8 h-8 text-white" />
                      </motion.div>
                    </motion.div>
                    
                    <motion.h4 
                      className="text-xl font-semibold mb-4"
                      whileHover={{ 
                        color: "rgb(59, 130, 246)",
                        scale: 1.05
                      }}
                      transition={{ duration: 0.2 }}
                    >
                      {skill.title}
                    </motion.h4>
                    
                    <motion.p 
                      className="text-muted-foreground leading-relaxed"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      {skill.description}
                    </motion.p>
                  </CardContent>
                  
                  {/* Animated border */}
                  <motion.div
                    className="absolute inset-0 rounded-lg"
                    style={{
                      background: "linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.2), transparent)"
                    }}
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.6 }}
                  />
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}