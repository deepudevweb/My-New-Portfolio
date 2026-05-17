// Portfolio Data Types and Default Values

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface HeroData {
  name: string;
  tagline: string;
  roles: string[];
  avatarUrl: string;
  cvUrl: string;
  socialLinks: SocialLink[];
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface AboutData {
  heading: string;
  bio: string[];
  location: string;
  email: string;
  phone: string;
  stats: StatItem[];
}

export interface Skill {
  name: string;
  level: number;
}

export interface SkillCategory {
  title: string;
  icon: string;
  color: string;
  skills: Skill[];
}

export interface Experience {
  position: string;
  company: string;
  location: string;
  duration: string;
  type: string;
  current: boolean;
  responsibilities: string[];
  techStack: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: "automation" | "frontend" | "ai-video";
  techStack: string[];
  stats?: string;
  liveUrl?: string;
  githubUrl?: string;
  image: string;
  featured?: boolean;
}

export interface Education {
  degree: string;
  university: string;
  duration: string;
  location: string;
  highlights: string[];
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
}

export interface PortfolioData {
  hero: HeroData;
  about: AboutData;
  skills: SkillCategory[];
  experiences: Experience[];
  projects: Project[];
  education: Education;
  contact: ContactInfo;
}

export const defaultPortfolioData: PortfolioData = {
  hero: {
    name: "DEEPU PRAJAPATI",
    tagline: "Crafting Digital Experiences with Code & AI",
    roles: [
      "Frontend Developer",
      "Gen AI Content Creator",
      "N8N Automation Specialist",
      "React.js Expert",
    ],
    avatarUrl: "",
    cvUrl: "https://ik.imagekit.io/spqh165wc/PROJECTS%20UI/Deepu's%20cv%2026-27%20updated.pdf?updatedAt=1779029157428",
    socialLinks: [
      { platform: "GitHub", url: "https://github.com/deepudevweb", icon: "Github" },
      { platform: "LinkedIn", url: "https://www.linkedin.com/in/deepu-49683a23b/", icon: "Linkedin" },
      { platform: "YouTube", url: "https://www.youtube.com/@VedicVault14", icon: "Youtube" },
      { platform: "Instagram", url: "https://www.instagram.com/prajapati0841?igsh=Y2pqeTRubTl6bWgw", icon: "Instagram" },
    ],
  },
  about: {
    heading: "Who Am I?",
    bio: [
      "Enthusiastic and dedicated BBA graduate with a passion for React and Frontend Development combined with cutting-edge Gen AI expertise. Currently working at Socialkyte as a Frontend Developer and Gen AI Content Creator.",
      "I specialize in building responsive web applications, creating AI-powered video content, and developing intelligent automation workflows using N8N. With 30+ AI-generated videos produced monthly and multiple full-stack projects deployed, I bring a unique blend of creative AI skills and technical development expertise to every project.",
    ],
    location: "Ghaziabad, Uttar Pradesh",
    email: "deepuprajapati0846@gmail.com",
    phone: "+91 8810544170",
    stats: [
      { value: 30, suffix: "+", label: "AI Videos Monthly" },
      { value: 250, suffix: "K+", label: "Content Views" },
      { value: 10, suffix: "+", label: "Full-Stack Projects" },
      { value: 20, suffix: "K+", label: "Instagram Followers" },
    ],
  },
  skills: [
    {
      title: "Frontend Development",
      icon: "Code",
      color: "from-primary to-cyan-400",
      skills: [
        { name: "React.js", level: 90 },
        { name: "Next.js", level: 85 },
        { name: "TypeScript", level: 85 },
        { name: "Tailwind CSS", level: 95 },
        { name: "JavaScript ES6+", level: 85 },
        { name: "Material UI", level: 85 },
        { name: "React Router", level: 85 },
        { name: "REST APIs", level: 90 },
        { name: "Figma to Code", level: 80 },
        { name: "Responsive Design", level: 90 },
      ],
    },
    {
      title: "Gen AI Video Creation",
      icon: "Video",
      color: "from-accent to-pink-500",
      skills: [
        { name: "Veo 3.1", level: 95 },
        { name: "Sora 2", level: 90 },
        { name: "Runway ML", level: 90 },
        { name: "Pictory", level: 85 },
        { name: "CapCut", level: 90 },
        { name: "Kling AI", level: 85 },
        { name: "Wan 2.6", level: 85 },
        { name: "Freepik", level: 85 },
        { name: "Synthesia", level: 85 },
        { name: "HeyGen", level: 85 },
        { name: "Invideo", level: 85 },
      ],
    },
    {
      title: "AI Image & Design",
      icon: "Palette",
      color: "from-emerald-400 to-teal-500",
      skills: [
        { name: "MidJourney", level: 95 },
        { name: "Stable Diffusion", level: 90 },
        { name: "Leonardo AI", level: 90 },
        { name: "DALL·E", level: 85 },
        { name: "Canva", level: 95 },
        { name: "Adobe Firefly", level: 80 },
        { name: "Nano Banana Pro", level: 95 },
        { name: "Flux", level: 85 },
        { name: "Krea Ai", level: 85 },
        { name: "ComfyUi", level: 85 },
        { name: "Holo", level: 85 },
      ],
    },
    {
      title: "AI Models & APIs",
      icon: "Cpu",
      color: "from-orange-400 to-amber-500",
      skills: [
        { name: "Google Gemini API", level: 95 },
        { name: "Perplexity Sonar", level: 90 },
        { name: "ChatGPT API", level: 85 },
        { name: "Claude API", level: 85 },
        { name: "Groq", level: 80 },
        { name: "Grok", level: 80 },
        { name: "huggingface API", level: 80 },
        { name: "Claude Opus", level: 80 },
        { name: "Glm 4.6", level: 80 }
      ],
    },
    {
      title: "Automation & Workflows",
      icon: "Workflow",
      color: "from-violet-400 to-purple-500",
      skills: [
        { name: "N8N", level: 95 },
        { name: "Gumloop", level: 85 },
        { name: "API Integration", level: 90 },
        { name: "Workflow Orchestration", level: 90 },
        { name: "Prompt Engineering", level: 95 },
        { name: "AI Agent Development", level: 85 },
      ],
    },
    {
      title: "Dev Tools & Platforms",
      icon: "Bot",
      color: "from-rose-400 to-red-500",
      skills: [
        { name: "Git & GitHub", level: 90 },
        { name: "Vercel", level: 90 },
        { name: "Netlify", level: 85 },
        { name: "Vite", level: 85 },
        { name: "REST APIs", level: 90 },
        { name: "Bitbucket", level: 80 },
        { name: "Supabase", level: 80 },
        { name: "PostgreSQL", level: 80 },
      ],
    },
  ],
  experiences: [
    {
      position: "Gen AI Content Creator & Automation Developer",
      company: "Socialkyte",
      location: "NOIDA, Uttar Pradesh",
      duration: "Sep 2024 – Present",
      type: "Hybrid",
      current: true,
      responsibilities: [
        "Created AI-powered video content for YouTube Shorts and Instagram Reels using Veo 3, Sora 2, Runway ML, and Pictory, producing 30+ horror, mythological, and gaming videos monthly",
        "Designed cinematic AI-generated content and advertisements using MidJourney, Stable Diffusion, and AI video tools",
        "Developed automated workflows using N8N and Gumloop for content publishing, social media scheduling, and data processing",
        "Built custom AI agents with Perplexity Sonar and Google Gemini API for content research and script generation",
        "Integrated AI voiceovers (ElevenLabs), OCR, and document analysis tools into end-to-end content production pipelines",
      ],
      techStack: ["N8N", "Gumloop", "Veo 3", "Sora 2", "Runway ML", "MidJourney", "Google Gemini API", "ElevenLabs"],
    },
    {
      position: "Frontend Developer",
      company: "Socialkyte",
      location: "NOIDA, Uttar Pradesh",
      duration: "Oct 2024 – Present",
      type: "Hybrid",
      current: true,
      responsibilities: [
        "Developed responsive web interfaces using React.js and Next.js with Tailwind CSS and Material UI, improving performance by 30%",
        "Integrated REST APIs and optimized front-end code for faster load times and SEO best practices",
        "Collaborated with teams to deliver pixel-perfect landing pages and dynamic dashboards using Figma prototypes",
        "Built data visualization interfaces with real-time API integration for financial and crypto market tracking",
      ],
      techStack: ["React.js", "Next.js", "Tailwind CSS", "Material UI", "REST API", "Figma", "Vercel"],
    },
  ],
  projects: [
    {
      id: "1",
      title: "YouTube Horror Shorts Automation",
      description: "End-to-end automated N8N workflow combining AI script generation (Gemini API), video generation (Veo 3/Sora), thumbnail creation, and YouTube Shorts publishing with Instagram cross-posting. Generated 30+ horror-themed shorts, reducing production time by 85%.",
      category: "automation",
      liveUrl: "https://www.youtube.com/@epichorror12",
      techStack: ["N8N", "Google Gemini API", "Veo 3", "Sora 2", "YouTube API"],
      stats: "30+ videos automated",
      featured: true,
      image: "https://ik.imagekit.io/spqh165wc/PROJECTS%20UI/Screenshot%202025-12-28%20055115.png?updatedAt=1766930604396",
    },
    {
      id: "2",
      title: "Telegram Job Finder Bot with CV OCR",
      liveUrl: "https://t.me/cvjobhunter_bot",
      description: "Intelligent Telegram bot using N8N with OCR-based CV parsing, AI-powered job matching algorithms, and automated personalized recommendations. Implemented real-time job scraping with personalized notifications and application tracking.",
      category: "automation",
      techStack: ["N8N", "Telegram Bot API", "OCR", "AI Matching"],
      image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&h=400&fit=crop",
    },
    {
      id: "2",
      title: "Ai Telegram Support Bot Using N8N",
      liveUrl: "https://t.me/ai_support_xyz_bot",
      description: "AI-powered Telegram support bot built with N8N, featuring automated responses, user interaction tracking, and seamless integration with backend services.",
      category: "automation",
      techStack: ["N8N", "Telegram Bot API", "Groq Api", "Answers Like GPT"],
      image: "https://png.pngtree.com/thumb_back/fh260/background/20241019/pngtree-abstract-low-poly-style-of-artificial-intelligence-chatbot-robot-with-text-image_16417999.jpg",
    },
    {
      id: "3",
      title: "Ai NewsLetter With Stock Updates Within 24 Hours",
      liveUrl: "https://zealous-aqua-dhk0cazdgv.edgeone.app/",
      description: "Real-time AI-powered newsletter automation using GUMLOOP to aggregate stock market news, generate summaries with GPT-4, and distribute via Telegram and email within 24 hours. Integrated multiple news APIs for comprehensive coverage.",
      category: "automation",
      techStack: ["N8N", "OCR", "Scraping", "AI Summarization", "Perplexity Sonar"],
      image: "https://ik.imagekit.io/spqh165wc/PROJECTS%20UI/Screenshot%202025-12-28%20060935.png?updatedAt=1766930992214",
    },
    {
      id: "4",
      title: "IMDb Website Clone",
      description: "Movie search and details viewing application with dynamic data fetching from IMDb API. Features include movie search, filtering, and detailed movie pages with responsive design.",
      category: "frontend",
      techStack: ["React.js", "IMDb API", "CSS3", "REST API"],
      liveUrl: "https://dpmovies.vercel.app/",
      githubUrl: "#",
      image: "https://dpmovies.vercel.app/",
    },
    {
      id: "5",
      title: "E-Commerce Website",
      description: "Full-featured e-commerce platform with product catalog, shopping cart, checkout process, and user authentication built with React and JavaScript.",
      category: "frontend",
      techStack: ["React.js", "JavaScript", "Tailwind CSS", "REST API"],
      liveUrl: "https://dpshop-online.vercel.app/",
      githubUrl: "#",
      image: "https://ik.imagekit.io/spqh165wc/PROJECTS%20UI/Screenshot%202025-12-28%20055551.png?updatedAt=1766930604156",
    },
    {
      id: "6",
      title: "Wallpapers Download Website",
      description: "Image search and download platform using React.js and Unsplash API with infinite scroll and category filtering for high-quality images.",
      category: "frontend",
      techStack: ["React.js", "Unsplash API", "JavaScript", "CSS3"],
      liveUrl: "https://ik.imagekit.io/spqh165wc/PROJECTS%20UI/Screenshot%202025-12-28%20055753.png?updatedAt=1766930604941",
      githubUrl: "#",
      image: "https://ik.imagekit.io/spqh165wc/PROJECTS%20UI/Screenshot%202025-12-28%20055753.png?updatedAt=1766930604941",
    },
    {
      id: "7",
      title: "Profile ID Card Generator",
      description: "Dynamic ID card generator in React.js that fetches user info via API and generates customizable professional ID cards with export functionality.",
      category: "frontend",
      techStack: ["React.js", "API Integration", "JavaScript"],
      liveUrl: "https://tradingcard.vercel.app/",
      githubUrl: "#",
      image: "https://ik.imagekit.io/spqh165wc/PROJECTS%20UI/Screenshot%202025-12-28%20055614.png?updatedAt=1766930604692",
    },
    {
      id: "8",
      title: "AI Cinematic Trailer - 200K+ Views",
      description: "Cinematic AI-generated mythological trailer using Veo 3, Sora 2, and Runway ML with custom visuals, atmospheric sound design, and professional editing.",
      category: "ai-video",
      techStack: ["Veo 3.1", "Sora 2", "Runway ML", "CapCut"],
      stats: "220K+ views",
      featured: true,
      liveUrl: "https://youtu.be/VFrLAb9N9gs?si=Q0C-3_-zkr8s_QJY",
      image: "https://ik.imagekit.io/spqh165wc/PROJECTS%20UI/WhatsApp%20Image%202025-12-27%20at%2011.30.30%20PM%20(1).jpeg?updatedAt=1766930549269",
    },
    {
      id: "9",
      title: "AI Mythological Trailer - 270K+ Views",
      description: "Epic mythological AI trailer featuring AI-generated characters, environments, and visual effects with cinematic storytelling.",
      category: "ai-video",
      techStack: ["Veo 3.1", "Sora 2", "MidJourney", "Pictory", "Nano Banana Pro"],
      stats: "170K+ views",
      liveUrl: "https://youtu.be/1lGply9lI6c?si=nv_bvetMpG5bhVMI",
      image: "https://ik.imagekit.io/spqh165wc/PROJECTS%20UI/WhatsApp%20Image%202025-12-28%20at%206.01.32%20AM.jpeg?updatedAt=1766930549255",
    },
    {
      id: "10",
      title: "Ai RAMAYAN Trailer With Motion Poster",
      description: "Epic Ai Trailer featuring AI-generated characters, environments, and visual effects with cinematic Motion Poster storytelling.",
      category: "ai-video",
      techStack: ["Veo 3.1", "Sora 2", "MidJourney", "Pictory", "Nano Banana Pro"],
      stats: "270K+ views",
      liveUrl: "https://youtu.be/7GIIs-dKKKI?si=8TetPL_saHLibh-K",
      image: "https://ik.imagekit.io/spqh165wc/PROJECTS%20UI/WhatsApp%20Image%202025-12-28%20at%207.03.14%20AM.jpeg",
    },
    {
      id: "12",
      title: "Real Estate - AI Property Tour Video With Motion Graphics",
      description: "AI-generated property tour video showcasing real estate listings with cinematic visuals and smooth transitions.",
      category: "ai-video",
      techStack: ["AI Video Generation", "Professional Editing"],
      liveUrl: "https://drive.google.com/file/d/1KZOzqvIhybX9OIOr1XKsb9ji1RAVlky6/view?usp=sharing",
      image: "https://ik.imagekit.io/spqh165wc/PROJECTS%20UI/Screenshot%202025-12-28%20060418.png?updatedAt=1766930673370",
    },
    {
      id: "12",
      title: "Cold Love - Brand AI Video",
      description: "Professional AI-generated brand video featuring cinematic visuals, smooth transitions, and product storytelling for Cold Love brand.",
      category: "ai-video",
      techStack: ["AI Video Generation", "Professional Editing"],
      liveUrl: "https://drive.google.com/file/d/18fKd3yN5nTifQs2kS-0aVvrGXcxITNdq/view?pli=1",
      image: "https://ik.imagekit.io/spqh165wc/PROJECTS%20UI/Screenshot%202025-12-28%20063212.png",
    },
    {
      id: "13",
      title: "AI Instagram Model - 20K+ Followers",
      description: "AI-generated influencer profile with consistent character design, lifestyle content, and engagement with audience. Complete AI-powered content creation pipeline.",
      category: "ai-video",
      techStack: ["MidJourney", "Stable Diffusion", "AI Face Consistency"],
      stats: "20K+ followers",
      liveUrl: "https://www.instagram.com/realnatashanovaa/#",
      image: "https://ik.imagekit.io/spqh165wc/PROJECTS%20UI/Screenshot%202025-12-28%20062947.png",
    },
    {
      id: "14",
      title: "Bhuabubali 3 - The Eternal War - 4.8M+ Views",
      description: "Master trailer of Hindu mythology epic featuring Bhuabubali 3 with stunning AI-generated characters, divine environments, and cinematic visual effects. This is the most viewed trailer on the channel with epic battle sequences and mythological storytelling.",
      category: "ai-video",
      techStack: ["Veo 3.1", "Sora 2", "Runway ML", "MidJourney", "CapCut"],
      stats: "4.8M+ views",
      featured: true,
      liveUrl: "https://youtu.be/86jrOj5Nc8M?si=ABVf9L4_nGEGi8wn",
      image: "https://ik.imagekit.io/spqh165wc/PROJECTS%20UI/WhatsApp%20Image%202026-05-17%20at%208.25.48%20PM-Photoroom.png",
    },
    {
      id: "15",
      title: "AI Fashion Clothing Brand Video Collection",
      description: "Professional AI-generated fashion and clothing brand videos showcasing product collections with stunning models, dynamic runway shows, and cinematic transitions. Features AI-generated fashion photography, product demonstrations, and lifestyle content tailored for e-commerce and social media marketing.",
      category: "ai-video",
      techStack: ["AI Video Generation", "HeyGen", "Synthesia", "Professional Editing", "CapCut"],
      liveUrl: "https://drive.google.com/drive/folders/1HQeDpVzTMr--z5WlAAWaQW6hvA6XEE8C",
      image: "https://ik.imagekit.io/spqh165wc/PROJECTS%20UI/Screenshot%202026-05-17%20204120.png",
    },
  ],
  education: {
    degree: "Bachelor of Business Administration (BBA)",
    university: "Chaudhary Charan Singh University, Meerut",
    duration: "2018 - 2021",
    location: "Meerut, Uttar Pradesh",
    highlights: [
      "Strong analytical and problem-solving skills",
      "Business management fundamentals",
      "Self-taught development and AI skills",
    ],
  },
  contact: {
    email: "deepuprajapati0846@gmail.com",
    phone: "+91 8810544170",
    location: "Ghaziabad, Uttar Pradesh, India",
  },
};

const STORAGE_KEY = "portfolio_data";

export const getPortfolioData = (): PortfolioData => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return { ...defaultPortfolioData, ...JSON.parse(stored) };
    }
  } catch (error) {
    console.error("Error reading portfolio data:", error);
  }
  return defaultPortfolioData;
};

export const savePortfolioData = (data: PortfolioData): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Error saving portfolio data:", error);
  }
};

export const resetPortfolioData = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Error resetting portfolio data:", error);
  }
};
