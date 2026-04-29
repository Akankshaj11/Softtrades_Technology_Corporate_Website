// import { Rocket, Zap, Users } from "lucide-react";
// import softtrading_mobile from "@/assets/softtrading_mobile.png";
// import softysms_mobile from "@/assets/softysms_mobile.png";
// import matoshri_mobile from "@/assets/matoshri_mobile.png";
// // import laptopTradingImg from "@/assets/laptop_trading.png";
// import incomaxImg from "@/assets/incomax.png";

// export const navigation = [
//   { label: "Home", href: "/" },
//   { label: "Teams", href: "/teams" },
//   { label: "About Us", href: "/about" },
//   { label: "Offerings", href: "/offerings" },
//   { label: "Projects", href: "/projects" },
//   { label: "Reviews", href: "/reviews" },
// ] as const;

// export const homeCards = [
//   {
//     title: "Teams",
//     description: "Meet the named leaders, specialists, and delivery squads behind every project.",
//     href: "/teams",
//     image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
//     accent: "Leadership and delivery",
//   },
//   {
//     title: "Offerings",
//     description: "Explore trading, web, mobile, and automation solutions tailored to business goals.",
//     href: "/offerings",
//     image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
//     accent: "Solutions and services",
//   },
//   {
//     title: "Projects",
//     description: "Review polished dashboards, product reels, and delivery snapshots from our work.",
//     href: "/projects",
//     image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
//     accent: "Case studies and media",
//   },
//   {
//     title: "Reviews",
//     description: "Read client ratings, outcomes, and contact references from supported teams.",
//     href: "/reviews",
//     image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
//     accent: "Proof and feedback",
//   },
//   {
//     title: "About",
//     description: "Understand our process, delivery culture, and long-term partnership style.",
//     href: "/about",
//     image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
//     accent: "Process and culture",
//   },
//   {
//     title: "Contact",
//     description: "Reach the team with your scope, timeline, or support request.",
//     href: "/contact",
//     image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
//     accent: "Next step",
//   },
// ] as const;

// export const whyChooseUs = [
//   {
//     icon: Rocket,
//     title: "High-Performance Solutions",
//     description: "We build software that is fast, reliable, and scalable, ensuring your business runs smoothly under any load.",
//   },
//   {
//     icon: Zap,
//     title: "Precision & Automation",
//     description: "Our expertise in automation and algorithmic precision helps you reduce errors and increase efficiency.",
//   },
//   {
//     icon: Users,
//     title: "Dedicated Expert Support",
//     description: "We provide long-term support and partnership to ensure your software evolves with your business needs.",
//   },
// ] as const;

// export const teamMembers = [
//   {
//     name: "Atul Nagane",
//     designation: "Founder & Strategy Director",
//     photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
//     summary: "Leads product vision, client consulting, and long-term solution strategy across finance and enterprise software.",
//   },
//   {
//     name: "Akanksha Jedhe",
//     designation: "Full Stack Developer",
//     photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
//     summary: "Drives architecture, delivery systems, and engineering quality across web platforms and custom software builds.",
//   },
//   {
//     name: "Rohan Deshmukh",
//     designation: "Lead Quant & Automation Architect",
//     photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
//     summary: "Designs algo trading, forex automation, and real-time data workflows with a focus on reliability and speed.",
//   },
//   {
//     name: "Priya Mehta",
//     designation: "Mobile & Experience Design Lead",
//     photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
//     summary: "Owns user journeys, mobile application design, and polished interfaces for business-focused digital products.",
//   },
// ] as const;

// export const projectCards = [
//   {
//     title: "Softtrades - Automated Trading Platform",
//     description: "A fully automated trading ecosystem designed for precision, consistency, and real-time execution.",
//     image: softtrading_mobile,
//     tag: "Website",
//     metrics: ["25+ active traders", "99.9% uptime", "80% win ratio"],
//     details: "Built with a clean, high-performance architecture and intelligent automation, delivering a seamless and professional trading experience.",
//   },
//   {
//     title: "Softysms - Auto Promotion Service for Indian Businesses",
//     description: "An intelligent automation system that converts every incoming call into a potential lead instantly.",
//     image: softysms_mobile,
//     tag: "Mobile app",
//     metrics: ["1K+ users", "1L+ SMS sent", "4.8★ rating"],
//     details: "Built for Indian businesses, this system delivers instant SMS + WhatsApp responses with zero manual effort—ensuring no lead is ever missed.",
//   },
//   {
//     title: "Matoshri - Agro Consultancy Platform for Modern Farming",
//     description: "Expert-driven agricultural guidance designed to improve yield, quality, and farm efficiency.",
//     image: matoshri_mobile,
//     tag: "Web Application",
//     metrics: ["2k+ farmers supported", "95% farm success rate", "28% average yield growth"],
//     details: "Built on practical field experience, delivering step-by-step guidance from soil preparation to harvest for consistent farm success.",
//   },
//   {
//     title: "Incomax-Trader - Advanced Algo Trading Control Platform",
//     description: "A professional-grade algorithmic trading control system for precision execution and real-time monitoring.",
//     image: incomaxImg,
//     tag: "Web Dashboard",
//     metrics: ["Multi-leg strategies", "Real-time execution", "99.9% reliability"],
//     details: "Engineered for institutional traders, featuring live market indices, strategy management, execution logs, and performance analytics—enabling seamless algo control and precision trading.",
//   },
// ] as const;

// export const reviews = [
//   {
//     name: "Kaushal Tolani",
//     // company: "FinEdge Markets",
//     rating: 5,
//     quote: "The team kept delivery predictable, transparent, and technically sound from the first workshop to launch.",
//   },
//   {
//     name: "Mahesh Tad",
//     // company: "AgroPulse Systems",
//     rating: 5,
//     quote: "We got a polished product and practical communication. Every milestone was easy to track and approve.",
//   },
//   {
//     name: "Kavita Rao",
//     // company: "TradeCore Studio",
//     rating: 4,
//     quote: "Softtrades handled both the engineering and the presentation layer like a mature product team.",
//   },
// ] as const;

// export const contactMethods = [
//   { label: "Email", value: "support@softtrades.in", href: "mailto:support@softtrades.in" },
//   { label: "Phone", value: "+91 87888 83025", href: "tel:+918788883025" },
//   { label: "WhatsApp", value: "Chat with our team", href: "https://wa.me/918788883025" },
//   { label: "Location", value: "Pune, Maharashtra, India", href: "https://maps.google.com/?q=Pune%2C%20Maharashtra%2C%20India" },
// ] as const;

// export const testimonials = [
//   {
//     name: "Kaushal Tolani",
//     company: "FinEdge Markets",
//     rating: 5,
//     quote: "Softtrades delivered a trading platform that exceeded our expectations. The team was professional, responsive, and truly understood our business needs.",
//     role: "Operations Director",
//   },
//   {
//     name: "Mahesh Tad",
//     company: "AgroPulse Systems",
//     rating: 5,
//     quote: "Working with Softtrades was a game-changer for our startup. They took our vision and turned it into a robust, scalable product.",
//     role: "Founder",
//   },
//   {
//     name: "Kavita Rao",
//     company: "TradeCore Studio",
//     rating: 4,
//     quote: "The technical expertise and attention to detail they bring to every project is remarkable. Highly recommended for any serious software initiative.",
//     role: "Product Lead",
//   },
// ] as const;

// export const processSteps = [
//   {
//     number: "01",
//     title: "Discovery & Strategy",
//     description: "We begin with in-depth discovery to understand your business goals, technical requirements, and market positioning.",
//   },
//   {
//     number: "02",
//     title: "Design & Architecture",
//     description: "Our team designs the complete solution architecture, user experience, and technical framework for scalability.",
//   },
//   {
//     number: "03",
//     title: "Development & Testing",
//     description: "We build and rigorously test your solution using modern practices and industry-leading technologies.",
//   },
//   {
//     number: "04",
//     title: "Launch & Deployment",
//     description: "We deploy your solution to production with comprehensive monitoring and support to ensure a smooth transition.",
//   },
//   {
//     number: "05",
//     title: "Support & Optimization",
//     description: "Ongoing support, monitoring, and optimization to ensure your software continues to perform at peak efficiency.",
//   },
//   {
//     number: "06",
//     title: "Scaling & Growth",
//     description: "As your business grows, we scale your solution with new features, integrations, and infrastructure enhancements.",
//   },
// ] as const;

// export const technologyStack = [
//   { name: "Python", icon: "SiPython" },
//   { name: "React", icon: "SiReact" },
//   { name: "TypeScript", icon: "SiTypescript" },
//   { name: "Node.js", icon: "SiNodedotjs" },
//   { name: "PostgreSQL", icon: "SiPostgresql" },
//   { name: "Redis", icon: "SiRedis" },
//   { name: "AWS", icon: "FaAws" },
//   { name: "Docker", icon: "SiDocker" },
//   { name: "Kubernetes", icon: "SiKubernetes" },
//   { name: "GraphQL", icon: "SiGraphql" },
//   { name: "Tailwind CSS", icon: "SiTailwindcss" },
//   { name: "Git", icon: "SiGit" },
// ] as const;

















import { Rocket, Zap, Users } from "lucide-react";
import softtrading_mobile from "@/assets/softtrading_mobile.png";
import softysms_mobile from "@/assets/softysms_mobile.png";
import matoshri_mobile from "@/assets/matoshri_mobile.png";
// import laptopTradingImg from "@/assets/laptop_trading.png";
import incomaxImg from "@/assets/incomax.png";
import softtrades1 from "@/assets/softtrades1.jpeg";
import softtrades2 from "@/assets/softtrades2.jpeg";
import softtrades3 from "@/assets/softtrades3.jpeg";
import softtrades4 from "@/assets/softtrades4.jpeg";
import softtrades5 from "@/assets/softtrades5.jpeg";
import softtrades6 from "@/assets/softtrades6.jpeg";
import softtrades7 from "@/assets/softtrades7.jpeg";
import softtrades8 from "@/assets/softtrades8.jpeg";
import softtrades9 from "@/assets/softtrades9.jpeg";
import softtrades10 from "@/assets/softtrades10.jpeg";
import softysms1 from "@/assets/softysms1.jpeg";
import softysms2 from "@/assets/softysms2.jpeg";
import softysms3 from "@/assets/softysms3.jpeg";
import softysms4 from "@/assets/softysms4.jpeg";
import softysms5 from "@/assets/softysms5.jpeg";
import matoshri1 from "@/assets/matoshri1.jpeg";
import matoshri2 from "@/assets/matoshri2.jpeg";
import matoshri3 from "@/assets/matoshri3.jpeg";
import matoshri4 from "@/assets/matoshri4.jpeg";
import matoshri5 from "@/assets/matoshri5.jpeg";
import incomax1 from "@/assets/incomax1.jpeg";
import incomax2 from "@/assets/incomax2.jpeg";
import incomax3 from "@/assets/incomax3.jpeg";

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Teams", href: "/teams" },
  { label: "About Us", href: "/about" },
  { label: "Offerings", href: "/offerings" },
  { label: "Projects", href: "/projects" },
  { label: "Reviews", href: "/reviews" },
] as const;

export const homeCards = [
  {
    title: "Teams",
    description: "Meet the named leaders, specialists, and delivery squads behind every project.",
    href: "/teams",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
    accent: "Leadership and delivery",
  },
  {
    title: "Offerings",
    description: "Explore trading, web, mobile, and automation solutions tailored to business goals.",
    href: "/offerings",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
    accent: "Solutions and services",
  },
  {
    title: "Projects",
    description: "Review polished dashboards, product reels, and delivery snapshots from our work.",
    href: "/projects",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
    accent: "Case studies and media",
  },
  {
    title: "Reviews",
    description: "Read client ratings, outcomes, and contact references from supported teams.",
    href: "/reviews",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    accent: "Proof and feedback",
  },
  {
    title: "About",
    description: "Understand our process, delivery culture, and long-term partnership style.",
    href: "/about",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
    accent: "Process and culture",
  },
  {
    title: "Contact",
    description: "Reach the team with your scope, timeline, or support request.",
    href: "/contact",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
    accent: "Next step",
  },
] as const;

export const whyChooseUs = [
  {
    icon: Rocket,
    title: "High-Performance Solutions",
    description: "We build software that is fast, reliable, and scalable, ensuring your business runs smoothly under any load.",
  },
  {
    icon: Zap,
    title: "Precision & Automation",
    description: "Our expertise in automation and algorithmic precision helps you reduce errors and increase efficiency.",
  },
  {
    icon: Users,
    title: "Dedicated Expert Support",
    description: "We provide long-term support and partnership to ensure your software evolves with your business needs.",
  },
] as const;

export const teamMembers = [
  {
    name: "Atul Nagane",
    designation: "Founder & Strategy Director",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    summary: "Leads product vision, client consulting, and long-term solution strategy across finance and enterprise software.",
  },
  {
    name: "Akanksha Jedhe",
    designation: "Full Stack Developer",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    summary: "Drives architecture, delivery systems, and engineering quality across web platforms and custom software builds.",
  },
  {
    name: "Rohan Deshmukh",
    designation: "Lead Quant & Automation Architect",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    summary: "Designs algo trading, forex automation, and real-time data workflows with a focus on reliability and speed.",
  },
  {
    name: "Priya Mehta",
    designation: "Mobile & Experience Design Lead",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    summary: "Owns user journeys, mobile application design, and polished interfaces for business-focused digital products.",
  },
] as const;

export const projectCards = [
  {
    title: "Softtrades - Automated Trading Platform",
    description: "A fully automated trading ecosystem designed for precision, consistency, and real-time execution.",
    images: [softtrades1, softtrades2, softtrades3, softtrades4, softtrades5, softtrades6, softtrades7, softtrades8, softtrades9, softtrades10],
    initialIndex: 7,
    tag: "Website",
    metrics: ["25+ active traders", "99.9% uptime", "80% win ratio"],
    details: "Built with a clean, high-performance architecture and intelligent automation, delivering a seamless and professional trading experience.",
  },
  {
    title: "Softysms - Auto Promotion Service for Indian Businesses",
    description: "An intelligent automation system that converts every incoming call into a potential lead instantly.",
    images: [softysms1, softysms2, softysms3, softysms4, softysms5],
    initialIndex: 1,
    tag: "Mobile app",
    metrics: ["1K+ users", "1L+ SMS sent", "4.8★ rating"],
    details: "Built for Indian businesses, this system delivers instant SMS + WhatsApp responses with zero manual effort—ensuring no lead is ever missed.",
  },
  {
    title: "Matoshri - Agro Consultancy Platform for Modern Farming",
    description: "Expert-driven agricultural guidance designed to improve yield, quality, and farm efficiency.",
    images: [matoshri1, matoshri2, matoshri3, matoshri4, matoshri5],
    initialIndex: 2,
    tag: "Web Application",
    metrics: ["2k+ farmers supported", "95% farm success rate", "28% average yield growth"],
    details: "Built on practical field experience, delivering step-by-step guidance from soil preparation to harvest for consistent farm success.",
  },
  {
    title: "Incomax-Trader - Algo Trading Control Platform",
    description: "A professional-grade algorithmic trading control system for precision execution and real-time monitoring.",
    images: [incomax1, incomax2, incomax3],
    initialIndex: 0,
    tag: "Web Application",
    metrics: ["Multi-leg strategies", "Real-time execution", "99.9% reliability"],
    details: "Engineered for traders, featuring live market indices, execution logs and performance analytics—enabling precision trading.",
  },
] as const;

export const reviews = [
  {
    name: "Kaushal Tolani",
    // company: "FinEdge Markets",
    rating: 5,
    quote: "The team kept delivery predictable, transparent, and technically sound from the first workshop to launch.",
  },
  {
    name: "Mahesh Tad",
    // company: "AgroPulse Systems",
    rating: 5,
    quote: "We got a polished product and practical communication. Every milestone was easy to track and approve.",
  },
  {
    name: "Kavita Rao",
    // company: "TradeCore Studio",
    rating: 4,
    quote: "Softtrades handled both the engineering and the presentation layer like a mature product team.",
  },
] as const;

export const contactMethods = [
  { label: "Email", value: "support@softtrades.in", href: "mailto:support@softtrades.in" },
  { label: "Phone", value: "+91 87888 83025", href: "tel:+918788883025" },
  { label: "WhatsApp", value: "Chat with our team", href: "https://wa.me/918788883025" },
  { label: "Location", value: "Pune, Maharashtra, India", href: "https://maps.google.com/?q=Pune%2C%20Maharashtra%2C%20India" },
] as const;

export const testimonials = [
  {
    name: "Kaushal Tolani",
    company: "FinEdge Markets",
    rating: 5,
    quote: "Softtrades delivered a trading platform that exceeded our expectations. The team was professional, responsive, and truly understood our business needs.",
    role: "Operations Director",
  },
  {
    name: "Mahesh Tad",
    company: "AgroPulse Systems",
    rating: 5,
    quote: "Working with Softtrades was a game-changer for our startup. They took our vision and turned it into a robust, scalable product.",
    role: "Founder",
  },
  {
    name: "Kavita Rao",
    company: "TradeCore Studio",
    rating: 4,
    quote: "The technical expertise and attention to detail they bring to every project is remarkable. Highly recommended for any serious software initiative.",
    role: "Product Lead",
  },
] as const;

export const processSteps = [
  {
    number: "01",
    title: "Discovery & Strategy",
    description: "We begin with in-depth discovery to understand your business goals, technical requirements, and market positioning.",
  },
  {
    number: "02",
    title: "Design & Architecture",
    description: "Our team designs the complete solution architecture, user experience, and technical framework for scalability.",
  },
  {
    number: "03",
    title: "Development & Testing",
    description: "We build and rigorously test your solution using modern practices and industry-leading technologies.",
  },
  {
    number: "04",
    title: "Launch & Deployment",
    description: "We deploy your solution to production with comprehensive monitoring and support to ensure a smooth transition.",
  },
  {
    number: "05",
    title: "Support & Optimization",
    description: "Ongoing support, monitoring, and optimization to ensure your software continues to perform at peak efficiency.",
  },
  {
    number: "06",
    title: "Scaling & Growth",
    description: "As your business grows, we scale your solution with new features, integrations, and infrastructure enhancements.",
  },
] as const;

export const technologyStack = [
  { name: "Python", icon: "SiPython" },
  { name: "React", icon: "SiReact" },
  { name: "TypeScript", icon: "SiTypescript" },
  { name: "Node.js", icon: "SiNodedotjs" },
  { name: "PostgreSQL", icon: "SiPostgresql" },
  { name: "Redis", icon: "SiRedis" },
  { name: "AWS", icon: "FaAws" },
  { name: "Docker", icon: "SiDocker" },
  { name: "Kubernetes", icon: "SiKubernetes" },
  { name: "GraphQL", icon: "SiGraphql" },
  { name: "Tailwind CSS", icon: "SiTailwindcss" },
  { name: "Git", icon: "SiGit" },
] as const;
