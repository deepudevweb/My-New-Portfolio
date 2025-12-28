import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { MapPin, Mail, Phone, Sparkles } from "lucide-react";
import { usePortfolio } from "@/contexts/PortfolioContext";

const AnimatedCounter = ({ value, suffix }: { value: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= value) { setCount(value); clearInterval(timer); } 
        else { setCount(Math.floor(current)); }
      }, duration / steps);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return <span ref={ref} className="font-display text-4xl md:text-5xl font-bold text-gradient-cyber">{count}{suffix}</span>;
};

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { data } = usePortfolio();
  const { about } = data;

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div ref={ref} initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ duration: 0.6 }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
            <h2 className="section-heading text-gradient-cyber mb-4">{about.heading}</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          </motion.div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }} className="space-y-6">
              <div className="glass-card p-8 rounded-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <Sparkles className="w-6 h-6 text-primary" />
                  <h3 className="font-display text-xl font-semibold text-foreground">About Me</h3>
                </div>
                {about.bio.map((paragraph, i) => (
                  <p key={i} className="text-muted-foreground leading-relaxed text-lg mb-4">{paragraph}</p>
                ))}
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { icon: MapPin, text: about.location, label: "Location" },
                  { icon: Mail, text: about.email, label: "Email" },
                  { icon: Phone, text: about.phone, label: "Phone" },
                ].map(({ icon: Icon, text, label }) => (
                  <motion.div key={label} whileHover={{ scale: 1.02 }} className="glass-card p-4 rounded-xl flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center"><Icon className="w-5 h-5 text-primary" /></div>
                    <div><p className="text-xs text-muted-foreground">{label}</p><p className="text-sm text-foreground truncate">{text}</p></div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.4 }} className="grid grid-cols-2 gap-6">
              {about.stats.map((stat, index) => (
                <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }} whileHover={{ scale: 1.05, y: -5 }} className="glass-card-hover p-6 rounded-2xl text-center">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  <p className="text-muted-foreground mt-2 font-medium">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
