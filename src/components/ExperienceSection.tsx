import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, MapPin, Calendar } from "lucide-react";
import { usePortfolio } from "@/contexts/PortfolioContext";

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { data } = usePortfolio();

  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div ref={ref}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
            <h2 className="section-heading text-gradient-cyber mb-4">Work Experience</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Building innovative solutions at the intersection of frontend development and AI</p>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4" />
          </motion.div>
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 timeline-line transform md:-translate-x-1/2" />
            {data.experiences.map((exp, index) => (
              <motion.div key={`${exp.position}-${index}`} initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: index * 0.2 }} className={`relative mb-12 md:w-1/2 ${index % 2 === 0 ? "md:pr-12 md:ml-0" : "md:pl-12 md:ml-auto"}`}>
                <div className={`absolute top-6 w-4 h-4 rounded-full timeline-dot ${index % 2 === 0 ? "left-0 md:left-auto md:-right-2" : "left-0 md:-left-2"} transform -translate-x-1/2 md:translate-x-0`} />
                <motion.div whileHover={{ scale: 1.02, y: -5 }} className="glass-card-hover p-6 rounded-2xl ml-6 md:ml-0">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-foreground">{exp.position}</h3>
                      <div className="flex items-center gap-2 mt-1"><Briefcase className="w-4 h-4 text-primary" /><span className="text-primary font-medium">{exp.company}</span></div>
                    </div>
                    {exp.current && <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-display font-semibold animate-glow-pulse">Current</span>}
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1"><Calendar className="w-4 h-4" /><span>{exp.duration}</span></div>
                    <div className="flex items-center gap-1"><MapPin className="w-4 h-4" /><span>{exp.location}</span></div>
                    <span className="px-2 py-0.5 rounded bg-muted text-xs">{exp.type}</span>
                  </div>
                  <ul className="space-y-2 mb-4">
                    {exp.responsibilities.slice(0, 3).map((resp, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" /><span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {exp.techStack.map((tech) => <span key={tech} className="px-2 py-1 rounded-md bg-primary/10 text-primary text-xs font-mono">{tech}</span>)}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
