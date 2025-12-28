import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Phone, MapPin, Send, Github, Linkedin, Youtube, Instagram, Link } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { usePortfolio } from "@/contexts/PortfolioContext";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = { Github, Linkedin, Youtube, Instagram, Mail, Link };

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  const { data } = usePortfolio();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

  const contactInfo = [
    { icon: Mail, label: "Email", value: data.contact.email, href: `mailto:${data.contact.email}` },
    { icon: Phone, label: "Phone", value: data.contact.phone, href: `tel:${data.contact.phone.replace(/\s/g, '')}` },
    { icon: MapPin, label: "Location", value: data.contact.location, href: "#" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    toast({ title: "Message sent successfully!", description: "Thank you for reaching out. I'll get back to you soon." });
    setFormData({ name: "", email: "", subject: "", message: "" });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div ref={ref}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
            <h2 className="section-heading text-gradient-cyber mb-4">Get In Touch</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Have a project in mind or want to collaborate? Let's create something amazing together.</p>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4" />
          </motion.div>
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <motion.div initial={{ opacity: 0, x: -50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }} className="space-y-8">
              <div className="glass-card p-8 rounded-2xl">
                <h3 className="font-display text-2xl font-semibold text-foreground mb-6">Contact Information</h3>
                <div className="space-y-6">
                  {contactInfo.map(({ icon: Icon, label, value, href }) => (
                    <motion.a key={label} href={href} whileHover={{ x: 5 }} className="flex items-center gap-4 group">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors"><Icon className="w-5 h-5 text-primary" /></div>
                      <div><p className="text-sm text-muted-foreground">{label}</p><p className="text-foreground font-medium group-hover:text-primary transition-colors">{value}</p></div>
                    </motion.a>
                  ))}
                </div>
              </div>
              <div className="glass-card p-8 rounded-2xl">
                <h3 className="font-display text-xl font-semibold text-foreground mb-6">Follow Me</h3>
                <div className="flex gap-4">
                  {data.hero.socialLinks.map(({ platform, url, icon }) => {
                    const Icon = iconMap[icon] || Link;
                    return (
                      <motion.a key={platform} href={url} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.95 }} className="w-12 h-12 rounded-xl glass-card-hover flex items-center justify-center text-muted-foreground hover:text-primary">
                        <Icon className="w-5 h-5" />
                      </motion.a>
                    );
                  })}
                </div>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.4 }}>
              <form onSubmit={handleSubmit} className="glass-card p-8 rounded-2xl space-y-6">
                <h3 className="font-display text-2xl font-semibold text-foreground mb-2">Send a Message</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Name</label>
                    <Input name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" required className="bg-muted/50 border-border/50 focus:border-primary rounded-xl h-12" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Email</label>
                    <Input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" required className="bg-muted/50 border-border/50 focus:border-primary rounded-xl h-12" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Subject</label>
                  <Input name="subject" value={formData.subject} onChange={handleChange} placeholder="Project Inquiry" required className="bg-muted/50 border-border/50 focus:border-primary rounded-xl h-12" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Message</label>
                  <Textarea name="message" value={formData.message} onChange={handleChange} placeholder="Tell me about your project..." required rows={5} className="bg-muted/50 border-border/50 focus:border-primary rounded-xl resize-none" />
                </div>
                <Button type="submit" disabled={isSubmitting} className="btn-cyber w-full py-6 rounded-xl text-lg font-display">
                  {isSubmitting ? <span className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />Sending...</span> : <span className="flex items-center gap-2"><Send className="w-5 h-5" />Send Message</span>}
                </Button>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
