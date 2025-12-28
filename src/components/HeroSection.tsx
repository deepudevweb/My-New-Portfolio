import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, Youtube, Instagram, Link } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { usePortfolio } from "@/contexts/PortfolioContext";
import heroImage from "@/assets/hero-bg.jpg";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Github, Linkedin, Youtube, Instagram, Mail, Link
};

const HeroSection = () => {
  const { data } = usePortfolio();
  const { hero } = data;
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!hero.roles.length) return;
    const currentText = hero.roles[currentRole] || "";
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentText.length) {
          setDisplayText(currentText.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentRole((prev) => (prev + 1) % hero.roles.length);
        }
      }
    }, isDeleting ? 50 : 100);
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRole, hero.roles]);

  const scrollToProjects = () => {
    const element = document.querySelector("#projects");
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-20">
      <div className="absolute inset-0 z-0">
        <img src={heroImage} alt="Cyberpunk background" className="w-full h-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center text-center">
          <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8, type: "spring" }} className="relative mb-8">
            <div className="w-40 h-40 md:w-48 md:h-48 rounded-full bg-gradient-to-br from-primary via-accent to-primary p-1 animate-glow-pulse">
              <div className="w-full h-full rounded-full bg-card flex items-center justify-center overflow-hidden">
                {hero.avatarUrl ? (
                  <img src={hero.avatarUrl} alt={hero.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="font-display text-6xl md:text-7xl font-bold text-gradient-cyber">{hero.name.charAt(0)}</span>
                )}
              </div>
            </div>
            <div className="absolute -inset-4 rounded-full bg-primary/20 blur-xl -z-10" />
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }} className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-wider mb-4">
            <span className="text-glow">{hero.name}</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }} className="text-xl md:text-2xl text-muted-foreground mb-6 font-medium">
            {hero.tagline}
          </motion.p>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="h-10 mb-8">
            <span className="font-display text-lg md:text-xl text-primary tracking-wider">
              {displayText}<span className="inline-block w-0.5 h-6 bg-primary ml-1 animate-pulse" />
            </span>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.6 }} className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button size="lg" className="btn-cyber px-8 py-6 rounded-xl text-lg" onClick={scrollToProjects}>View My Work</Button>
            {hero.cvUrl && (
              <Button size="lg" variant="outline" className="btn-cyber-outline px-8 py-6 rounded-xl text-lg" asChild>
                <a href={hero.cvUrl} target="_blank" rel="noopener noreferrer">Download CV</a>
              </Button>
            )}
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="flex gap-4">
            {hero.socialLinks.map(({ platform, url, icon }) => {
              const Icon = iconMap[icon] || Link;
              return (
                <motion.a key={platform} href={url} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full glass-card-hover flex items-center justify-center text-muted-foreground hover:text-primary" whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.95 }}>
                  <Icon className="w-5 h-5" />
                </motion.a>
              );
            })}
          </motion.div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }} className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="flex flex-col items-center gap-2 text-muted-foreground">
          <span className="text-sm font-display tracking-wider">SCROLL</span>
          <ArrowDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
