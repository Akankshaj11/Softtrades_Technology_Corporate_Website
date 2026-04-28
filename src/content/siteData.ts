import { Rocket, Zap, Users } from "lucide-react";

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Teams", href: "/teams" },
  { label: "About Us", href: "/about" },
  { label: "Offerings", href: "/offerings" },
  { label: "Projects", href: "/projects" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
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
    name: "Aarav Kulkarni",
    designation: "Founder & Strategy Director",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    summary: "Leads product vision, client consulting, and long-term solution strategy across finance and enterprise software.",
  },
  {
    name: "Neha Sharma",
    designation: "Head of Product Engineering",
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
    title: "Operations Command Center",
    description: "A live delivery dashboard that tracks throughput, blockers, and release readiness in one view.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
    tag: "Dashboard",
    metrics: ["12 modules", "99.9% uptime", "Real-time telemetry"],
  },
  {
    title: "Mobile Experience Suite",
    description: "A responsive mobile-first product interface with secure authentication and fast task flows.",
    image: "https://images.unsplash.com/photo-1512941691920-25bcd09d6d63?w=800&q=80",
    tag: "Mobile app",
    metrics: ["iOS + Android", "Offline mode", "Smart sync"],
  },
  {
    title: "Strategy Demo Reel",
    description: "A short motion walkthrough used for sales conversations, demos, and onboarding previews.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
    tag: "Video",
    metrics: ["2 min reel", "Client-facing", "Interactive demo"],
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
] as const;

export const reviews = [
  {
    name: "Meera Joshi",
    company: "FinEdge Markets",
    rating: 5,
    quote: "The team kept delivery predictable, transparent, and technically sound from the first workshop to launch.",
    contact: "meera.joshi@finedge.example · +91 90000 12001",
    role: "Operations Director",
  },
  {
    name: "Arjun Shah",
    company: "AgroPulse Systems",
    rating: 5,
    quote: "We got a polished product and practical communication. Every milestone was easy to track and approve.",
    contact: "arjun.shah@agropulse.example · +91 90000 12002",
    role: "Founder",
  },
  {
    name: "Kavita Rao",
    company: "TradeCore Studio",
    rating: 5,
    quote: "Softtrades handled both the engineering and the presentation layer like a mature product team.",
    contact: "kavita.rao@tradecore.example · +91 90000 12003",
    role: "Product Lead",
  },
] as const;

export const contactMethods = [
  { label: "Email", value: "soft.trades01@gmail.com", href: "mailto:soft.trades01@gmail.com" },
  { label: "Phone", value: "+91 87888 83025", href: "tel:+918788883025" },
  { label: "WhatsApp", value: "Chat with our team", href: "https://wa.me/918788883025" },
  { label: "Location", value: "Pune, Maharashtra, India", href: "https://maps.google.com/?q=Pune%2C%20Maharashtra%2C%20India" },
] as const;

export const testimonials = [
  {
    name: "Meera Joshi",
    company: "FinEdge Markets",
    rating: 5,
    quote: "Softtrades delivered a trading platform that exceeded our expectations. The team was professional, responsive, and truly understood our business needs.",
    role: "Operations Director",
  },
  {
    name: "Arjun Shah",
    company: "AgroPulse Systems",
    rating: 5,
    quote: "Working with Softtrades was a game-changer for our startup. They took our vision and turned it into a robust, scalable product.",
    role: "Founder",
  },
  {
    name: "Kavita Rao",
    company: "TradeCore Studio",
    rating: 5,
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
  { name: "AWS", icon: "SiAmazon" },
  { name: "Docker", icon: "SiDocker" },
  { name: "Kubernetes", icon: "SiKubernetes" },
  { name: "GraphQL", icon: "SiGraphql" },
  { name: "Tailwind CSS", icon: "SiTailwindcss" },
  { name: "Git", icon: "SiGit" },
] as const;
