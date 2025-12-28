import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, Play, Eye, Bot, Code, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePortfolio } from "@/contexts/PortfolioContext";
import { Project } from "@/lib/portfolioData";

type ProjectCategory = "all" | "automation" | "frontend" | "ai-video";

const categories = [
  { id: "all" as ProjectCategory, label: "All Projects", icon: Eye },
  { id: "automation" as ProjectCategory, label: "N8N Automation", icon: Bot },
  { id: "frontend" as ProjectCategory, label: "Frontend", icon: Code },
  { id: "ai-video" as ProjectCategory, label: "AI Video", icon: Video },
];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: index * 0.1 }} className={`project-card group ${project.featured ? "md:col-span-2" : ""}`}>
      <div className="relative h-48 overflow-hidden">
        <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
        {project.featured && <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-display font-semibold">Featured</div>}
        {project.stats && <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-card/90 backdrop-blur-sm text-primary text-xs font-mono">{project.stats}</div>}
        <div className="absolute inset-0 bg-card/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          {project.liveUrl && (
            <motion.a href={project.liveUrl} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
              <ExternalLink className="w-5 h-5" />
            </motion.a>
          )}
          {/* {project.githubUrl && (
            <motion.a href={project.githubUrl} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-foreground">
              <Github className="w-5 h-5" />
            </motion.a>
          )} */}
          {project.category === "ai-video" && (
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-accent-foreground">
              <Play className="w-5 h-5" />
            </motion.button>
          )}
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.techStack.slice(0, 4).map((tech) => (
            <span key={tech} className="px-2 py-1 rounded-md bg-primary/10 text-primary text-xs font-mono">{tech}</span>
          ))}
          {project.techStack.length > 4 && <span className="px-2 py-1 rounded-md bg-muted text-muted-foreground text-xs font-mono">+{project.techStack.length - 4}</span>}
        </div>
      </div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const { data } = usePortfolio();

  const filteredProjects = activeCategory === "all" ? data.projects : data.projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div ref={ref}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-12">
            <h2 className="section-heading text-gradient-cyber mb-4">Featured Projects</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">A showcase of my work in frontend development, N8N automation, and AI content creation</p>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4" />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 }} className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map(({ id, label, icon: Icon }) => (
              <Button key={id} variant={activeCategory === id ? "default" : "outline"} onClick={() => setActiveCategory(id)} className={`font-display tracking-wider ${activeCategory === id ? "btn-cyber" : "btn-cyber-outline"} rounded-xl px-6`}>
                <Icon className="w-4 h-4 mr-2" />{label}
              </Button>
            ))}
          </motion.div>
          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
