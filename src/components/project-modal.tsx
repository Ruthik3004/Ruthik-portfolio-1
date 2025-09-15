import { X } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ProjectModalProps {
  project: {
    title: string;
    description: string;
    image: string;
    tags: string[];
    fullDescription: string;
    tools: string[];
    category: "graphic" | "video"; // Added category
    videoUrl?: string; // Added optional videoUrl
  } | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  if (!isOpen || !project) return null;

  const isVideoProject = project.category === "video";
  const buttonText = isVideoProject ? "Play Video" : "View full size";
  const buttonAction = () => {
    if (isVideoProject && project.videoUrl) {
      window.open(project.videoUrl, "_blank");
    } else {
      window.open(project.image, "_blank");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-background border border-border rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <ImageWithFallback
            src={project.image}
            alt={project.title}
            className="w-full h-64 object-cover"
          />
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm rounded-full hover:bg-destructive/20"
            onClick={onClose}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="p-8">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            {project.title}
          </h2>
          
          <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
            {project.fullDescription}
          </p>

          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-3">Tools Used</h3>
            <div className="flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <Badge 
                  key={tool} 
                  variant="secondary" 
                  className="px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white border-0 font-medium"
                >
                  {tool}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag) => (
              <Badge 
                key={tag} 
                variant="outline" 
                className="px-3 py-1 border-blue-500/50 text-blue-600"
              >
                {tag}
              </Badge>
            ))}
          </div>

          <div className="flex gap-4">
            <Button
              variant="default"
              className="bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-blue-600 hover:to-purple-600"
              onClick={buttonAction} // Updated to use buttonAction
            >
             {buttonText} {/* Updated to use buttonText */}
            </Button>
            <Button
              variant="outline"
              className="border-2 border-foreground text-foreground hover:bg-foreground hover:text-background"
              onClick={onClose}
            >
              Close Project
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}