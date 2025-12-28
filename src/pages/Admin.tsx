import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Lock, LogOut, Save, RotateCcw, Home, User, Briefcase, Code, FolderOpen, GraduationCap, Mail, Plus, Trash2, X, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PortfolioData, getPortfolioData, savePortfolioData, resetPortfolioData, defaultPortfolioData, Project, Experience, SkillCategory, Skill } from '@/lib/portfolioData';

const ADMIN_PASSWORD = 'REACT@00900090';
const AUTH_KEY = 'admin_authenticated';

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [data, setData] = useState<PortfolioData>(defaultPortfolioData);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const auth = sessionStorage.getItem(AUTH_KEY);
    if (auth === 'true') {
      setIsAuthenticated(true);
      setData(getPortfolioData());
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem(AUTH_KEY, 'true');
      setData(getPortfolioData());
      toast({ title: 'Login successful', description: 'Welcome to the admin panel' });
    } else {
      toast({ title: 'Invalid password', description: 'Please try again', variant: 'destructive' });
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem(AUTH_KEY);
    setPassword('');
  };

  const handleSave = () => {
    savePortfolioData(data);
    toast({ title: 'Changes saved', description: 'Your portfolio has been updated' });
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all data to defaults?')) {
      resetPortfolioData();
      setData(defaultPortfolioData);
      toast({ title: 'Data reset', description: 'Portfolio restored to defaults' });
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-8 rounded-2xl w-full max-w-md"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
              <Lock className="w-8 h-8 text-primary" />
            </div>
            <h1 className="font-display text-2xl font-bold text-foreground">Admin Panel</h1>
            <p className="text-muted-foreground mt-2">Enter password to access</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="bg-muted/50 border-border/50 h-12 rounded-xl"
            />
            <Button type="submit" className="btn-cyber w-full py-6 rounded-xl">
              Login
            </Button>
          </form>
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="w-full mt-4 text-muted-foreground"
          >
            <Home className="w-4 h-4 mr-2" /> Back to Portfolio
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h1 className="font-display text-3xl font-bold text-gradient-cyber">Admin Panel</h1>
          <div className="flex gap-2">
            <Button onClick={() => navigate('/')} variant="outline" className="rounded-xl">
              <Home className="w-4 h-4 mr-2" /> View Site
            </Button>
            <Button onClick={handleReset} variant="outline" className="rounded-xl text-destructive">
              <RotateCcw className="w-4 h-4 mr-2" /> Reset
            </Button>
            <Button onClick={handleSave} className="btn-cyber rounded-xl">
              <Save className="w-4 h-4 mr-2" /> Save
            </Button>
            <Button onClick={handleLogout} variant="destructive" className="rounded-xl">
              <LogOut className="w-4 h-4 mr-2" /> Logout
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="hero" className="space-y-6">
          <TabsList className="grid grid-cols-3 lg:grid-cols-7 gap-2 bg-muted/50 p-2 rounded-xl h-auto">
            <TabsTrigger value="hero" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <User className="w-4 h-4 mr-2" /> Hero
            </TabsTrigger>
            <TabsTrigger value="about" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <User className="w-4 h-4 mr-2" /> About
            </TabsTrigger>
            <TabsTrigger value="skills" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Code className="w-4 h-4 mr-2" /> Skills
            </TabsTrigger>
            <TabsTrigger value="experience" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Briefcase className="w-4 h-4 mr-2" /> Experience
            </TabsTrigger>
            <TabsTrigger value="projects" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <FolderOpen className="w-4 h-4 mr-2" /> Projects
            </TabsTrigger>
            <TabsTrigger value="education" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <GraduationCap className="w-4 h-4 mr-2" /> Education
            </TabsTrigger>
            <TabsTrigger value="contact" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Mail className="w-4 h-4 mr-2" /> Contact
            </TabsTrigger>
          </TabsList>

          {/* Hero Tab */}
          <TabsContent value="hero">
            <Card className="glass-card border-border/50">
              <CardHeader>
                <CardTitle className="text-foreground">Hero Section</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Name</label>
                    <Input
                      value={data.hero.name}
                      onChange={(e) => setData({ ...data, hero: { ...data.hero, name: e.target.value } })}
                      className="bg-muted/50 border-border/50 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Tagline</label>
                    <Input
                      value={data.hero.tagline}
                      onChange={(e) => setData({ ...data, hero: { ...data.hero, tagline: e.target.value } })}
                      className="bg-muted/50 border-border/50 rounded-xl"
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Avatar URL</label>
                    <Input
                      value={data.hero.avatarUrl}
                      onChange={(e) => setData({ ...data, hero: { ...data.hero, avatarUrl: e.target.value } })}
                      placeholder="https://your-image-url.com/avatar.jpg"
                      className="bg-muted/50 border-border/50 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">CV Download URL</label>
                    <Input
                      value={data.hero.cvUrl}
                      onChange={(e) => setData({ ...data, hero: { ...data.hero, cvUrl: e.target.value } })}
                      placeholder="https://your-cv-url.com/cv.pdf"
                      className="bg-muted/50 border-border/50 rounded-xl"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Roles (one per line)</label>
                  <Textarea
                    value={data.hero.roles.join('\n')}
                    onChange={(e) => setData({ ...data, hero: { ...data.hero, roles: e.target.value.split('\n').filter(r => r.trim()) } })}
                    rows={4}
                    className="bg-muted/50 border-border/50 rounded-xl"
                  />
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-muted-foreground">Social Links</label>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setData({
                        ...data,
                        hero: {
                          ...data.hero,
                          socialLinks: [...data.hero.socialLinks, { platform: '', url: '', icon: 'Link' }]
                        }
                      })}
                      className="rounded-lg"
                    >
                      <Plus className="w-4 h-4 mr-1" /> Add
                    </Button>
                  </div>
                  {data.hero.socialLinks.map((link, i) => (
                    <div key={i} className="flex gap-2">
                      <Input
                        value={link.platform}
                        onChange={(e) => {
                          const newLinks = [...data.hero.socialLinks];
                          newLinks[i] = { ...newLinks[i], platform: e.target.value };
                          setData({ ...data, hero: { ...data.hero, socialLinks: newLinks } });
                        }}
                        placeholder="Platform"
                        className="bg-muted/50 border-border/50 rounded-xl"
                      />
                      <Input
                        value={link.url}
                        onChange={(e) => {
                          const newLinks = [...data.hero.socialLinks];
                          newLinks[i] = { ...newLinks[i], url: e.target.value };
                          setData({ ...data, hero: { ...data.hero, socialLinks: newLinks } });
                        }}
                        placeholder="URL"
                        className="bg-muted/50 border-border/50 rounded-xl flex-1"
                      />
                      <Button
                        size="icon"
                        variant="destructive"
                        onClick={() => {
                          const newLinks = data.hero.socialLinks.filter((_, idx) => idx !== i);
                          setData({ ...data, hero: { ...data.hero, socialLinks: newLinks } });
                        }}
                        className="rounded-xl"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* About Tab */}
          <TabsContent value="about">
            <Card className="glass-card border-border/50">
              <CardHeader>
                <CardTitle className="text-foreground">About Section</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Section Heading</label>
                  <Input
                    value={data.about.heading}
                    onChange={(e) => setData({ ...data, about: { ...data.about, heading: e.target.value } })}
                    className="bg-muted/50 border-border/50 rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Bio Paragraphs (separate with double line break)</label>
                  <Textarea
                    value={data.about.bio.join('\n\n')}
                    onChange={(e) => setData({ ...data, about: { ...data.about, bio: e.target.value.split('\n\n').filter(b => b.trim()) } })}
                    rows={6}
                    className="bg-muted/50 border-border/50 rounded-xl"
                  />
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Location</label>
                    <Input
                      value={data.about.location}
                      onChange={(e) => setData({ ...data, about: { ...data.about, location: e.target.value } })}
                      className="bg-muted/50 border-border/50 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Email</label>
                    <Input
                      value={data.about.email}
                      onChange={(e) => setData({ ...data, about: { ...data.about, email: e.target.value } })}
                      className="bg-muted/50 border-border/50 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Phone</label>
                    <Input
                      value={data.about.phone}
                      onChange={(e) => setData({ ...data, about: { ...data.about, phone: e.target.value } })}
                      className="bg-muted/50 border-border/50 rounded-xl"
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="text-sm font-medium text-muted-foreground">Stats</label>
                  {data.about.stats.map((stat, i) => (
                    <div key={i} className="flex gap-2">
                      <Input
                        type="number"
                        value={stat.value}
                        onChange={(e) => {
                          const newStats = [...data.about.stats];
                          newStats[i] = { ...newStats[i], value: parseInt(e.target.value) || 0 };
                          setData({ ...data, about: { ...data.about, stats: newStats } });
                        }}
                        placeholder="Value"
                        className="bg-muted/50 border-border/50 rounded-xl w-24"
                      />
                      <Input
                        value={stat.suffix}
                        onChange={(e) => {
                          const newStats = [...data.about.stats];
                          newStats[i] = { ...newStats[i], suffix: e.target.value };
                          setData({ ...data, about: { ...data.about, stats: newStats } });
                        }}
                        placeholder="Suffix"
                        className="bg-muted/50 border-border/50 rounded-xl w-20"
                      />
                      <Input
                        value={stat.label}
                        onChange={(e) => {
                          const newStats = [...data.about.stats];
                          newStats[i] = { ...newStats[i], label: e.target.value };
                          setData({ ...data, about: { ...data.about, stats: newStats } });
                        }}
                        placeholder="Label"
                        className="bg-muted/50 border-border/50 rounded-xl flex-1"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Skills Tab */}
          <TabsContent value="skills">
            <div className="space-y-4">
              {data.skills.map((category, catIdx) => (
                <Card key={catIdx} className="glass-card border-border/50">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-foreground">{category.title}</CardTitle>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => setData({ ...data, skills: data.skills.filter((_, i) => i !== catIdx) })}
                      className="rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Input
                      value={category.title}
                      onChange={(e) => {
                        const newSkills = [...data.skills];
                        newSkills[catIdx] = { ...newSkills[catIdx], title: e.target.value };
                        setData({ ...data, skills: newSkills });
                      }}
                      placeholder="Category Title"
                      className="bg-muted/50 border-border/50 rounded-xl"
                    />
                    <div className="space-y-2">
                      {category.skills.map((skill, skillIdx) => (
                        <div key={skillIdx} className="flex gap-2">
                          <Input
                            value={skill.name}
                            onChange={(e) => {
                              const newSkills = [...data.skills];
                              newSkills[catIdx].skills[skillIdx] = { ...skill, name: e.target.value };
                              setData({ ...data, skills: newSkills });
                            }}
                            placeholder="Skill name"
                            className="bg-muted/50 border-border/50 rounded-xl"
                          />
                          <Input
                            type="number"
                            min="0"
                            max="100"
                            value={skill.level}
                            onChange={(e) => {
                              const newSkills = [...data.skills];
                              newSkills[catIdx].skills[skillIdx] = { ...skill, level: parseInt(e.target.value) || 0 };
                              setData({ ...data, skills: newSkills });
                            }}
                            placeholder="Level %"
                            className="bg-muted/50 border-border/50 rounded-xl w-24"
                          />
                          <Button
                            size="icon"
                            variant="destructive"
                            onClick={() => {
                              const newSkills = [...data.skills];
                              newSkills[catIdx].skills = newSkills[catIdx].skills.filter((_, i) => i !== skillIdx);
                              setData({ ...data, skills: newSkills });
                            }}
                            className="rounded-xl"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          const newSkills = [...data.skills];
                          newSkills[catIdx].skills.push({ name: '', level: 80 });
                          setData({ ...data, skills: newSkills });
                        }}
                        className="rounded-lg"
                      >
                        <Plus className="w-4 h-4 mr-1" /> Add Skill
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
              <Button
                onClick={() => setData({
                  ...data,
                  skills: [...data.skills, { title: 'New Category', icon: 'Code', color: 'from-primary to-cyan-400', skills: [] }]
                })}
                className="btn-cyber rounded-xl"
              >
                <Plus className="w-4 h-4 mr-2" /> Add Category
              </Button>
            </div>
          </TabsContent>

          {/* Experience Tab */}
          <TabsContent value="experience">
            <div className="space-y-4">
              {data.experiences.map((exp, expIdx) => (
                <Card key={expIdx} className="glass-card border-border/50">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-foreground">{exp.position}</CardTitle>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => setData({ ...data, experiences: data.experiences.filter((_, i) => i !== expIdx) })}
                      className="rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <Input
                        value={exp.position}
                        onChange={(e) => {
                          const newExp = [...data.experiences];
                          newExp[expIdx] = { ...newExp[expIdx], position: e.target.value };
                          setData({ ...data, experiences: newExp });
                        }}
                        placeholder="Position"
                        className="bg-muted/50 border-border/50 rounded-xl"
                      />
                      <Input
                        value={exp.company}
                        onChange={(e) => {
                          const newExp = [...data.experiences];
                          newExp[expIdx] = { ...newExp[expIdx], company: e.target.value };
                          setData({ ...data, experiences: newExp });
                        }}
                        placeholder="Company"
                        className="bg-muted/50 border-border/50 rounded-xl"
                      />
                    </div>
                    <div className="grid md:grid-cols-3 gap-4">
                      <Input
                        value={exp.location}
                        onChange={(e) => {
                          const newExp = [...data.experiences];
                          newExp[expIdx] = { ...newExp[expIdx], location: e.target.value };
                          setData({ ...data, experiences: newExp });
                        }}
                        placeholder="Location"
                        className="bg-muted/50 border-border/50 rounded-xl"
                      />
                      <Input
                        value={exp.duration}
                        onChange={(e) => {
                          const newExp = [...data.experiences];
                          newExp[expIdx] = { ...newExp[expIdx], duration: e.target.value };
                          setData({ ...data, experiences: newExp });
                        }}
                        placeholder="Duration"
                        className="bg-muted/50 border-border/50 rounded-xl"
                      />
                      <Input
                        value={exp.type}
                        onChange={(e) => {
                          const newExp = [...data.experiences];
                          newExp[expIdx] = { ...newExp[expIdx], type: e.target.value };
                          setData({ ...data, experiences: newExp });
                        }}
                        placeholder="Type"
                        className="bg-muted/50 border-border/50 rounded-xl"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">Responsibilities (one per line)</label>
                      <Textarea
                        value={exp.responsibilities.join('\n')}
                        onChange={(e) => {
                          const newExp = [...data.experiences];
                          newExp[expIdx] = { ...newExp[expIdx], responsibilities: e.target.value.split('\n').filter(r => r.trim()) };
                          setData({ ...data, experiences: newExp });
                        }}
                        rows={4}
                        className="bg-muted/50 border-border/50 rounded-xl"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">Tech Stack (comma separated)</label>
                      <Input
                        value={exp.techStack.join(', ')}
                        onChange={(e) => {
                          const newExp = [...data.experiences];
                          newExp[expIdx] = { ...newExp[expIdx], techStack: e.target.value.split(',').map(t => t.trim()).filter(t => t) };
                          setData({ ...data, experiences: newExp });
                        }}
                        className="bg-muted/50 border-border/50 rounded-xl"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={exp.current}
                        onChange={(e) => {
                          const newExp = [...data.experiences];
                          newExp[expIdx] = { ...newExp[expIdx], current: e.target.checked };
                          setData({ ...data, experiences: newExp });
                        }}
                        className="w-4 h-4"
                      />
                      <label className="text-sm text-muted-foreground">Current Position</label>
                    </div>
                  </CardContent>
                </Card>
              ))}
              <Button
                onClick={() => setData({
                  ...data,
                  experiences: [...data.experiences, {
                    position: 'New Position',
                    company: 'Company',
                    location: '',
                    duration: '',
                    type: 'Full-time',
                    current: false,
                    responsibilities: [],
                    techStack: []
                  }]
                })}
                className="btn-cyber rounded-xl"
              >
                <Plus className="w-4 h-4 mr-2" /> Add Experience
              </Button>
            </div>
          </TabsContent>

          {/* Projects Tab */}
          <TabsContent value="projects">
            <div className="space-y-4">
              {data.projects.map((project, projIdx) => (
                <Card key={project.id} className="glass-card border-border/50">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-foreground">{project.title}</CardTitle>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => setData({ ...data, projects: data.projects.filter((_, i) => i !== projIdx) })}
                      className="rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <Input
                        value={project.title}
                        onChange={(e) => {
                          const newProjects = [...data.projects];
                          newProjects[projIdx] = { ...newProjects[projIdx], title: e.target.value };
                          setData({ ...data, projects: newProjects });
                        }}
                        placeholder="Title"
                        className="bg-muted/50 border-border/50 rounded-xl"
                      />
                      <select
                        value={project.category}
                        onChange={(e) => {
                          const newProjects = [...data.projects];
                          newProjects[projIdx] = { ...newProjects[projIdx], category: e.target.value as Project['category'] };
                          setData({ ...data, projects: newProjects });
                        }}
                        className="bg-muted/50 border border-border/50 rounded-xl px-3 py-2 text-foreground"
                      >
                        <option value="frontend">Frontend</option>
                        <option value="automation">Automation</option>
                        <option value="ai-video">AI Video</option>
                      </select>
                    </div>
                    <Textarea
                      value={project.description}
                      onChange={(e) => {
                        const newProjects = [...data.projects];
                        newProjects[projIdx] = { ...newProjects[projIdx], description: e.target.value };
                        setData({ ...data, projects: newProjects });
                      }}
                      placeholder="Description"
                      rows={3}
                      className="bg-muted/50 border-border/50 rounded-xl"
                    />
                    <div className="grid md:grid-cols-2 gap-4">
                      <Input
                        value={project.image}
                        onChange={(e) => {
                          const newProjects = [...data.projects];
                          newProjects[projIdx] = { ...newProjects[projIdx], image: e.target.value };
                          setData({ ...data, projects: newProjects });
                        }}
                        placeholder="Image URL"
                        className="bg-muted/50 border-border/50 rounded-xl"
                      />
                      <Input
                        value={project.stats || ''}
                        onChange={(e) => {
                          const newProjects = [...data.projects];
                          newProjects[projIdx] = { ...newProjects[projIdx], stats: e.target.value };
                          setData({ ...data, projects: newProjects });
                        }}
                        placeholder="Stats (e.g., 180K+ views)"
                        className="bg-muted/50 border-border/50 rounded-xl"
                      />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <Input
                        value={project.liveUrl || ''}
                        onChange={(e) => {
                          const newProjects = [...data.projects];
                          newProjects[projIdx] = { ...newProjects[projIdx], liveUrl: e.target.value };
                          setData({ ...data, projects: newProjects });
                        }}
                        placeholder="Live URL"
                        className="bg-muted/50 border-border/50 rounded-xl"
                      />
                      <Input
                        value={project.githubUrl || ''}
                        onChange={(e) => {
                          const newProjects = [...data.projects];
                          newProjects[projIdx] = { ...newProjects[projIdx], githubUrl: e.target.value };
                          setData({ ...data, projects: newProjects });
                        }}
                        placeholder="GitHub URL"
                        className="bg-muted/50 border-border/50 rounded-xl"
                      />
                    </div>
                    <Input
                      value={project.techStack.join(', ')}
                      onChange={(e) => {
                        const newProjects = [...data.projects];
                        newProjects[projIdx] = { ...newProjects[projIdx], techStack: e.target.value.split(',').map(t => t.trim()).filter(t => t) };
                        setData({ ...data, projects: newProjects });
                      }}
                      placeholder="Tech Stack (comma separated)"
                      className="bg-muted/50 border-border/50 rounded-xl"
                    />
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={project.featured || false}
                        onChange={(e) => {
                          const newProjects = [...data.projects];
                          newProjects[projIdx] = { ...newProjects[projIdx], featured: e.target.checked };
                          setData({ ...data, projects: newProjects });
                        }}
                        className="w-4 h-4"
                      />
                      <label className="text-sm text-muted-foreground">Featured Project</label>
                    </div>
                    {project.image && (
                      <div className="mt-2">
                        <p className="text-sm text-muted-foreground mb-2">Preview:</p>
                        <img src={project.image} alt={project.title} className="h-32 w-auto object-cover rounded-xl" />
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
              <Button
                onClick={() => setData({
                  ...data,
                  projects: [...data.projects, {
                    id: Date.now().toString(),
                    title: 'New Project',
                    description: '',
                    category: 'frontend',
                    techStack: [],
                    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop',
                    featured: false
                  }]
                })}
                className="btn-cyber rounded-xl"
              >
                <Plus className="w-4 h-4 mr-2" /> Add Project
              </Button>
            </div>
          </TabsContent>

          {/* Education Tab */}
          <TabsContent value="education">
            <Card className="glass-card border-border/50">
              <CardHeader>
                <CardTitle className="text-foreground">Education</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    value={data.education.degree}
                    onChange={(e) => setData({ ...data, education: { ...data.education, degree: e.target.value } })}
                    placeholder="Degree"
                    className="bg-muted/50 border-border/50 rounded-xl"
                  />
                  <Input
                    value={data.education.university}
                    onChange={(e) => setData({ ...data, education: { ...data.education, university: e.target.value } })}
                    placeholder="University"
                    className="bg-muted/50 border-border/50 rounded-xl"
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    value={data.education.duration}
                    onChange={(e) => setData({ ...data, education: { ...data.education, duration: e.target.value } })}
                    placeholder="Duration"
                    className="bg-muted/50 border-border/50 rounded-xl"
                  />
                  <Input
                    value={data.education.location}
                    onChange={(e) => setData({ ...data, education: { ...data.education, location: e.target.value } })}
                    placeholder="Location"
                    className="bg-muted/50 border-border/50 rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Highlights (one per line)</label>
                  <Textarea
                    value={data.education.highlights.join('\n')}
                    onChange={(e) => setData({ ...data, education: { ...data.education, highlights: e.target.value.split('\n').filter(h => h.trim()) } })}
                    rows={4}
                    className="bg-muted/50 border-border/50 rounded-xl"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Contact Tab */}
          <TabsContent value="contact">
            <Card className="glass-card border-border/50">
              <CardHeader>
                <CardTitle className="text-foreground">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Email</label>
                    <Input
                      value={data.contact.email}
                      onChange={(e) => setData({ ...data, contact: { ...data.contact, email: e.target.value } })}
                      className="bg-muted/50 border-border/50 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Phone</label>
                    <Input
                      value={data.contact.phone}
                      onChange={(e) => setData({ ...data, contact: { ...data.contact, phone: e.target.value } })}
                      className="bg-muted/50 border-border/50 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Location</label>
                    <Input
                      value={data.contact.location}
                      onChange={(e) => setData({ ...data, contact: { ...data.contact, location: e.target.value } })}
                      className="bg-muted/50 border-border/50 rounded-xl"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Admin;
