import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Calendar, MapPin } from "lucide-react";
import { usePortfolio } from "@/contexts/PortfolioContext";

const EducationSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { data } = usePortfolio();
  const { education } = data;

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div ref={ref}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
            <h2 className="section-heading text-gradient-cyber mb-4">Education</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }} className="max-w-2xl mx-auto">
            <motion.div whileHover={{ scale: 1.02, y: -5 }} className="glass-card-hover p-8 rounded-2xl">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent p-0.5 flex-shrink-0">
                  <div className="w-full h-full rounded-2xl bg-card flex items-center justify-center"><GraduationCap className="w-8 h-8 text-primary" /></div>
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-2xl font-semibold text-foreground mb-2">{education.degree}</h3>
                  <p className="text-lg text-primary font-medium mb-4">{education.university}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /><span>{education.duration}</span></div>
                    <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /><span>{education.location}</span></div>
                  </div>
                  <ul className="space-y-2">
                    {education.highlights.map((highlight, index) => (
                      <li key={index} className="flex items-start gap-2 text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" /><span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default EducationSection;
