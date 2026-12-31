export interface NavItem {
  label: string;
  href: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  icon: "UserSearch" | "BriefcaseBusiness" | "Handshake" | "TrendingUp";
}

export interface JourneyStep {
  number: string;
  title: string;
  description: string;
}

export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface SocialLink {
  name: string;
  href: string;
  id: "linkedin" | "telegram" | "youtube" | "instagram" | "x" | "facebook" | "tiktok";
}

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/**
 * Verified live URLs on the official Arifget platform (checked HTTP 200).
 * - Freelancers & learners authenticate on arifget.com
 * - Clients & sellers authenticate on seller.arifget.com
 */
export const ARIFGET_URLS = {
  home: "https://arifget.com/",
  freelancerLogin: "https://arifget.com/auth/login",
  freelancerSignup: "https://arifget.com/auth/register",
  clientPortal: "https://seller.arifget.com/",
  clientLogin: "https://seller.arifget.com/auth/signin",
  clientSignup: "https://seller.arifget.com/auth/signup?type=client",
  sellerLogin: "https://seller.arifget.com/auth/signin?type=seller",
  jobs: "https://arifget.com/jobs",
  courses: "https://arifget.com/course",
  blog: "https://arifget.com/blog",
  about: "https://arifget.com/about",
  contact: "https://arifget.com/contact",
  privacy: "https://arifget.com/privacy",
  terms: "https://arifget.com/terms",
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/arifget/", id: "linkedin" },
  { name: "Telegram", href: "https://t.me/Arifget", id: "telegram" },
  { name: "YouTube", href: "https://www.youtube.com/@Arifget", id: "youtube" },
  { name: "Instagram", href: "https://www.instagram.com/arifgetet", id: "instagram" },
  { name: "X", href: "https://x.com/Arifgetet", id: "x" },
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61573072528711", id: "facebook" },
  { name: "TikTok", href: "https://www.tiktok.com/@arifget1", id: "tiktok" },
];

export const SITE_CONFIG = {
  name: "Arifget",
  wordmark: "ARIFGET",
  title: "Arifget | Find Work. Hire Talent. Grow Together.",
  description:
    "Arifget brings talented freelancers and ambitious businesses together. Discover exceptional talent, explore meaningful opportunities, and turn your ideas into successful projects — all in one place.",
  url: "https://arifget.com",
  copyright: "© 2026 Arifget. All rights reserved.",
} as const;

export const NAV_LINKS: NavItem[] = [
  { label: "Home", href: "/#home" },
  { label: "Find Talent", href: "/#find-talent" },
  { label: "Find Work", href: "/#find-work" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "About", href: "/#about" },
];

export const VALUE_PILLARS = [
  {
    id: "opportunities",
    label: "Opportunities Without Limits",
    icon: "Sparkles" as const,
  },
  {
    id: "talent",
    label: "Talent Without Borders",
    icon: "Globe" as const,
  },
  {
    id: "growth",
    label: "Growth Without Boundaries",
    icon: "ArrowUpRight" as const,
  },
];

export const BENEFITS: BenefitItem[] = [
  {
    id: "talent",
    title: "Find Exceptional Talent",
    description:
      "Discover talented professionals with the skills and experience your projects need.",
    icon: "UserSearch",
  },
  {
    id: "opportunities",
    title: "Discover Opportunities",
    description:
      "Explore freelance opportunities and connect with projects that match your professional skills.",
    icon: "BriefcaseBusiness",
  },
  {
    id: "collaboration",
    title: "Simple Collaboration",
    description:
      "Bring clients and freelancers together through a straightforward and professional experience.",
    icon: "Handshake",
  },
  {
    id: "potential",
    title: "Grow Your Potential",
    description:
      "Build experience, strengthen your portfolio, and create valuable professional relationships.",
    icon: "TrendingUp",
  },
];

export const CLIENT_FEATURES = [
  "Discover skilled professionals.",
  "Find talent for different project needs.",
  "Connect with independent experts.",
  "Move your projects forward.",
];

export const FREELANCER_FEATURES = [
  "Explore project opportunities.",
  "Showcase your professional skills.",
  "Connect with potential clients.",
  "Build your career.",
];

export const CLIENT_STEPS: JourneyStep[] = [
  {
    number: "01",
    title: "Create Your Account",
    description: "Join Arifget and get started.",
  },
  {
    number: "02",
    title: "Discover Talent",
    description: "Explore professionals with relevant skills.",
  },
  {
    number: "03",
    title: "Connect",
    description: "Find the right people for your project.",
  },
  {
    number: "04",
    title: "Move Forward",
    description: "Start collaborating and make progress.",
  },
];

export const FREELANCER_STEPS: JourneyStep[] = [
  {
    number: "01",
    title: "Join Arifget",
    description: "Create your professional presence.",
  },
  {
    number: "02",
    title: "Showcase Your Skills",
    description: "Present your expertise and experience.",
  },
  {
    number: "03",
    title: "Explore Opportunities",
    description: "Discover projects that match your interests.",
  },
  {
    number: "04",
    title: "Grow Professionally",
    description: "Build experience and meaningful connections.",
  },
];

export const FOOTER_COLUMNS: { heading: string; links: FooterLink[] }[] = [
  {
    heading: "Explore",
    links: [
      { label: "Home", href: "/#home" },
      { label: "Find Talent", href: ARIFGET_URLS.clientPortal, external: true },
      { label: "Find Work", href: ARIFGET_URLS.jobs, external: true },
      { label: "How It Works", href: "/#how-it-works" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: ARIFGET_URLS.about, external: true },
      { label: "Contact", href: ARIFGET_URLS.contact, external: true },
      { label: "Privacy Policy", href: ARIFGET_URLS.privacy, external: true },
      { label: "Terms of Service", href: ARIFGET_URLS.terms, external: true },
    ],
  },
  {
    heading: "Get Started",
    links: [
      { label: "Join as a Freelancer", href: ARIFGET_URLS.freelancerSignup, external: true },
      { label: "Hire Talent", href: ARIFGET_URLS.clientSignup, external: true },
      { label: "Log In", href: "/login" },
      { label: "Sign Up", href: "/signup" },
    ],
  },
];
