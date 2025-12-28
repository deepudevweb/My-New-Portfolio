import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Code, Video, Palette, Bot, Workflow, Cpu } from "lucide-react";
import { usePortfolio } from "@/contexts/PortfolioContext";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = { Code, Video, Palette, Bot, Workflow, Cpu };

const SkillBar = ({ name, level, delay }: { name: string; level: number; delay: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setWidth(level), delay * 100);
      return () => clearTimeout(timer);
    }
  }, [isInView, level, delay]);

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-foreground font-medium">{name}</span>
        <span className="text-primary font-mono">{level}%</span>
      </div>
      <div className="skill-bar h-2">
        <motion.div className="skill-bar-fill" initial={{ width: 0 }} animate={{ width: `${width}%` }} transition={{ duration: 1, ease: "easeOut", delay: delay * 0.1 }} />
      </div>
    </div>
  );
};

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { data } = usePortfolio();

  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div ref={ref}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
            <h2 className="section-heading text-gradient-cyber mb-4">Skills & Expertise</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">A comprehensive toolkit spanning frontend development, AI content creation, and automation</p>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4" />
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.skills.map((category, categoryIndex) => {
              const Icon = iconMap[category.icon] || Code;
              return (
                <motion.div key={category.title} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: categoryIndex * 0.1 }} whileHover={{ y: -5 }} className="glass-card-hover p-6 rounded-2xl">
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} p-0.5`}>
                      <div className="w-full h-full rounded-xl bg-card flex items-center justify-center"><Icon className="w-6 h-6 text-primary" /></div>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-foreground">{category.title}</h3>
                  </div>
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={categoryIndex + skillIndex} />
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
