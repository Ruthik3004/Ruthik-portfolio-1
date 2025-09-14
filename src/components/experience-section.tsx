import { motion } from "motion/react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Quote, Star, Building2, Calendar } from "lucide-react";

const experiences = [
  {
    company: "Quadrant Technologies",
    role: "Graphic Designer & Video Editor",
    period: "2024 - Present",
    description:
      "Led creative initiatives for multiple client projects, specializing in brand identity development and video content creation. Collaborated with cross-functional teams to deliver impactful visual solutions.",
    achievements: [
      "Increased client engagement by 40% through creative video campaigns",
      "Designed brand identities and established businesses",
      "Streamlined design workflow reducing project turnaround time by 25%",
    ],
    skills: [
      "Brand Identity",
      "Video Production",
      "Team Leadership",
    ],
  },
  {
    company: "Freelance Projects",
    role: "Creative Designer",
    period: "2021 - 2023",
    description:
      "Worked with diverse clients ranging from local businesses to international brands, providing comprehensive creative solutions including graphic design, video editing, and motion graphics.",
    achievements: [
      "Completed 50+ successful projects with 98% client satisfaction rate",
      "Built strong network of repeat clients and referrals",
      "Expanded skillset to include advanced motion graphics and 3D visualization",
    ],
    skills: [
      "Client Management",
      "Multi-disciplinary Design",
      "Project Management",
    ],
  },
];

const testimonials = [
  {
    name: "Dhilip Kumar Sahebjad",
    role: "Senior Project Manager",
    company: "ADP.",
    content:
      "I worked with Ruthik on my personal project, and he delivered exactly what I requested, on time and with excellent quality. His professionalism and attention to detail made the collaboration seamless.",
    rating: 5,
  },
  {
    name: "Vamsi krishna Tadi ",
    role: "Award Winning Author",
    company: "Freelancer",
    content:
      "Ruthik designed my book covers and all the images needed for my books. He is always easy to work with, collaborative, and makes the process enjoyable.",
    rating: 5,
  },
  {
    name: "Rachana",
    role: "DevOps Cloud Engineer",
    company: "ASSA ABLOY Group",
    content:
      "Ruthik created a corporate video for my startup that perfectly captured my vision. The final product was concise, professional, and delivered exactly what I had envisioned.",
    rating: 5,
  },
];

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-24 px-6 bg-background"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Building creative solutions and lasting partnerships
            through professional excellence
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="mb-20">
          <h3 className="text-2xl font-semibold mb-12 text-center">
            Professional Journey
          </h3>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -50 : 50,
                }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.2,
                }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden border-0 bg-card/50 backdrop-blur-sm">
                  <CardContent className="p-8">
                    <div className="flex flex-col md:flex-row md:items-start gap-6">
                      <div className="md:w-1/3">
                        <div className="flex items-center gap-3 mb-3">
                          <Building2 className="w-5 h-5 text-blue-600" />
                          <h4 className="text-xl font-semibold">
                            {exp.company}
                          </h4>
                        </div>
                        <p className="text-lg text-muted-foreground mb-2">
                          {exp.role}
                        </p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          {exp.period}
                        </div>
                      </div>

                      <div className="md:w-2/3">
                        <p className="text-muted-foreground mb-4 leading-relaxed">
                          {exp.description}
                        </p>

                        <div className="mb-4">
                          <h5 className="font-semibold mb-2">
                            Key Achievements:
                          </h5>
                          <ul className="space-y-1">
                            {exp.achievements.map(
                              (achievement, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2 text-sm text-muted-foreground"
                                >
                                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                                  {achievement}
                                </li>
                              ),
                            )}
                          </ul>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {exp.skills.map((skill) => (
                            <Badge
                              key={skill}
                              variant="secondary"
                              className="text-xs"
                            >
                              {skill}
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
        </div>

        {/* Testimonials */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h3 className="text-2xl font-semibold mb-4">
              What Clients Say
            </h3>
            <p className="text-muted-foreground">
              Feedback from amazing people I've had the pleasure
              to work with
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.2,
                }}
                viewport={{ once: true }}
              >
                <Card className="h-full border-0 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <Quote className="w-8 h-8 text-blue-600 opacity-50" />
                      <div className="flex gap-1">
                        {[...Array(testimonial.rating)].map(
                          (_, i) => (
                            <Star
                              key={i}
                              className="w-4 h-4 fill-yellow-400 text-yellow-400"
                            />
                          ),
                        )}
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-6 leading-relaxed italic">
                      "{testimonial.content}"
                    </p>

                    <div className="border-t border-border pt-4">
                      <p className="font-semibold">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role},{" "}
                        {testimonial.company}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}