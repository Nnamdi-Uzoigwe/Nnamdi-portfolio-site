export const personal = {
  name: "Nnamdi Uzoigwe",
  title: "Mobile & Web Developer",
  tagline: "I build apps people actually use.",
  bio: `I'm a Computer Science graduate who started writing HTML in 2020 during my first year of college and never looked back. 
Since then I've shipped production web and mobile apps used by real universities, worked with startups across Nigeria, 
and kept pushing toward becoming a well-rounded software engineer.

When I'm not coding, you'll find me watching football or listening to old school music.`,
  location: "Abuja, Nigeria",
  available: true,
  email: "uzonnamdi31@gmail.com",
  github: "https://github.com/nnamdiuzoigwe",
  twitter: "https://twitter.com/nnamdiuzoigwe",
  linkedin: "https://linkedin.com/in/nnamdiuzoigwe",
};

export const stack = [
  { name: "JavaScript",   icon: "SiJavascript",    color: "#F7DF1E", category: "Language" },
  { name: "TypeScript",   icon: "SiTypescript",    color: "#3178C6", category: "Language" },
  { name: "HTML5",        icon: "SiHtml5",         color: "#E34F26", category: "Language" },
  { name: "CSS3",         icon: "SiCss3",          color: "#1572B6", category: "Language" },
  { name: "React Native", icon: "SiReact",         color: "#61DAFB", category: "Mobile" },
  { name: "Next.js",      icon: "SiNextdotjs",     color: "#ffffff", category: "Framework" },
  { name: "Vue.js",       icon: "SiVuedotjs",      color: "#4FC08D", category: "Framework" },
  { name: "Node.js",      icon: "SiNodedotjs",     color: "#339933", category: "Runtime" },
  { name: "Express.js",   icon: "SiExpress",       color: "#ffffff", category: "Framework" },
  { name: "MongoDB",      icon: "SiMongodb",       color: "#47A248", category: "Database" },
  { name: "Tailwind CSS", icon: "SiTailwindcss",   color: "#06B6D4", category: "Styling" },
  { name: "Bootstrap",    icon: "SiBootstrap",     color: "#7952B3", category: "Styling" },
  { name: "shadcn/ui",    icon: "SiShadcnui",      color: "#ffffff", category: "UI" },
];

export const experience = [
  {
    role: "Software Developer",
    company: "Novtryx",
    type: "Remote · Full-time",
    period: "2024 — Present",
    desc: "Building and maintaining software products remotely. Contributing to full-stack features across web and mobile platforms.",
    logo: "N",
    color: "#3b82f6",
  },
  {
    role: "Software Developer Intern (IT)",
    company: "Firsta Technologies",
    type: "Calabar · On-site",
    period: "2023 · 4 months",
    desc: "Built the Dropoud web app and mobile app for the University of Calabar — a platform now actively used by the institution.",
    logo: "F",
    color: "#a855f7",
  },
  {
    role: "Freelance Developer",
    company: "Self-employed",
    type: "Remote",
    period: "2021 — Present",
    desc: "Delivering custom websites and mobile apps for clients. Handling everything from design to deployment.",
    logo: "★",
    color: "#f59e0b",
  },
];

export const projects = [
  {
    title: "Norwyn Solution Website",
    desc: "Designed and developed a professional website for Norwyn Solution, a London-based investment fraud recovery firm. The site presents complex forensic and legal services in a clear, trust-building layout with strong calls-to-action.",
    tags: ["Next.js", "Tailwind", "Resend"],
    image: "/norwyn.png",
    github: "https://github.com/nnamdiuzoigwe",
    live: "https://www.norwynsolution.com",
    featured: true,
  },
  {
    title: "DeCave Management Site",
    desc: "deCave is a premium event management platform centered around Afro-centric culture, nightlife, and community — designing immersive experiences that go beyond just events. Built with Next.js, it showcases upcoming events, a gallery of past editions, and partnership opportunities for brands looking to connect with a culture-driven audience.",
    tags: ["Next.js", "Tailwind", "TypeScript"],
    image: "/decave.png",
    github: "https://github.com/nnamdiuzoigwe",
    live: "https://decavemgt.com",
    featured: false,
  },
  {
    title: "Novtryx Official Website",
    desc: "Novtryx is a software development company website designed to showcase modern web and mobile solutions. The site focuses on clean UI, clear service presentation, and smooth user experience, reflecting the company's commitment to building reliable, scalable digital products.",
    tags: ["Next.js", "Tailwind"],
    image: "/novtryx.png",
    github: "https://github.com/nnamdiuzoigwe",
    live: "https://novtryx.com",
    featured: false,
  },
  {
    title: "Lilies Food App",
    desc: "A fast, responsive business website for a local client. Built with Next.js, fully optimised for SEO and performance.",
    tags: ["Next.js", "Tailwind", "shadcn/ui"],
    image: "/lilies.png",
    github: "https://github.com/nnamdiuzoigwe",
    live: "#",
    featured: false,
  },
  {
    title: "Stain Landing Page",
    desc: "Stain is a modern SaaS website design that I implemented using Vue 3 with the Composition API and Tailwind CSS. The project showcases my ability to translate a professional Figma concept into a fully responsive, production-ready front-end.",
    tags: ["Vue.js", "Composition API", "Tailwind"],
    image: "/stain.png",
    github: "https://github.com/nnamdiuzoigwe",
    live: "https://stain-website.vercel.app/",
    featured: false,
  },
  {
    title: "Celestia App",
    desc: "Celestia is a mini period tracker web application designed to help users monitor their menstrual cycles with ease and accuracy. The platform predicts the next period date, ovulation day, and fertile window, giving users valuable insights into their reproductive health.",
    tags: ["Next.js", "NextAuth", "MongoDB", "Paystack", "Tailwind"],
    image: "/celestia.png",
    github: "https://github.com/nnamdiuzoigwe",
    live: "https://celestia-web-app.vercel.app/",
    featured: false,
  }
];
