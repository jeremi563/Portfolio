// All site content lives here. Edit this file to update the portfolio.
import portraitImg from "@/assets/portrait.jpg";
import alamatrackShot from "@/assets/alamatrack.jpg";
import peyloraShot from "@/assets/peylora.png";
import codealphaSocialShot from "@/assets/codealpha-socialmedia.png";
import codealphaEcommerceShot from "@/assets/codealpha-ecommerce.png";
import dairyHubShot from "@/assets/dairyhub.jpeg";

export const profile = {
  name: "Jeremia Obed",
  brand: "JEREMIA OBED",
  // Add your photo: upload it, then set photo to its URL (e.g. "/jeremia.jpg" in public/).
  photo: portraitImg as string,
  role: "Software Engineer & Full-Stack Developer",
  // Add your address here. The email card stays hidden while this is empty.
  email: "",
  github: "https://github.com/jeremi563",
  linkedin:
    "https://www.linkedin.com/in/dev-obed?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  whatsapp: "https://wa.me/254731242169?text=Hello%20Jeremia",
  // Place the real PDF at public/Jeremia-Obed-CV.pdf, then set this to true.
  cvAvailable: false,
  cvPath: "/Jeremia-Obed-CV.pdf",
};

export const heroStack = [
  "JavaScript",
  "React",
  "Node.js",
  "PostgreSQL",
  "Prisma",
  "Docker",
  "Linux",
];

export const skills = [
  {
    id: "01",
    title: "Frontend",
    items: ["JavaScript (ES6+)", "React", "HTML5", "CSS3", "Responsive design"],
  },
  {
    id: "02",
    title: "Backend",
    items: ["Node.js", "Express", "REST APIs", "PHP", "Payment API integration"],
  },
  {
    id: "03",
    title: "Data",
    items: ["PostgreSQL", "MySQL", "Prisma ORM", "Redis", "Database design"],
  },
  { id: "04", title: "Tooling", items: ["Linux", "Docker", "Git & GitHub", "Vite"] },
  {
    id: "05",
    title: "Systems & Security",
    items: [
      "TCP/IP & networking",
      "Input validation",
      "API security basics",
      "Vulnerability assessment",
    ],
  },
  { id: "06", title: "Foundations", items: ["C", "Java", "Data structures", "Algorithms"] },
];

export type Project = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  detail: string;
  stack: string[];
  live?: string;
  repo: string;
  featured?: boolean;
  /** Shown as a large case study and in the hero. Needs a screenshot. */
  flagship?: boolean;
  /** Optional project screenshot (imported from src/assets). */
  screenshot?: string;
};

/*
 * ADDING A NEW PROJECT
 * Copy this block into the array below. "flagship: true" shows it as a large case
 * study (and in the hero), "featured: true" as a card, otherwise it goes in the list.
 *
 * {
 *   slug: "my-project",
 *   name: "My Project",
 *   kind: "Short category",
 *   summary: "One-line summary.",
 *   detail: "Optional longer description.",
 *   stack: ["React", "Node.js"],
 *   live: "https://...",          // optional
 *   repo: "https://github.com/jeremi563/...",
 *   featured: false,
 * },
 */

export const projects: Project[] = [
  {
    slug: "alamatrack",
    name: "AlamaTrack",
    kind: "Missing marks management, team project",
    summary:
      "A university platform for reporting missing marks and following each case from submission to resolution.",
    detail:
      "Workflows for students, lecturers, administrators and CODs, with role-based access control, GPS-verified attendance and mark corrections.",
    stack: ["React", "Node.js", "Express", "Prisma", "PostgreSQL"],
    live: "https://alamatrack.vercel.app/",
    repo: "https://github.com/jeremi563/missing-marks-management-system",
    flagship: true,
    screenshot: alamatrackShot,
  },
  {
    slug: "peylora",
    name: "Peylora",
    kind: "M-Pesa payments platform",
    summary:
      "Helps Kenyan merchants collect M-Pesa payments and see where their money is, from provider confirmation to bank deposit.",
    detail:
      "STK push through Safaricom's Daraja API, payment callbacks, transaction records and reconciliation, built with React, Node.js, PostgreSQL and Redis.",
    stack: ["Node.js", "React", "PostgreSQL", "Redis", "Daraja API"],
    live: "https://peylora-system.vercel.app",
    repo: "https://github.com/jeremi563/peylora-system",
    flagship: true,
    screenshot: peyloraShot,
  },
  {
    slug: "dairyhub",
    name: "DairyHub",
    kind: "AI-powered livestock management",
    summary:
      "An AI-powered livestock management platform helping farmers monitor animal health, access veterinary services, and make informed farming decisions.",
    detail:
      "Combines AI-powered livestock disease interpretation, animal health monitoring, and multilingual assistance. Farmers can submit text or voice reports in languages such as Kiswahili and Ekegusii, receive AI-generated precautionary recommendations, and discover nearby veterinary services.",
    stack: ["React", "Node.js", "Express", "AI Integration", "PostgreSQL", "JavaScript"],
    repo: "https://github.com/GIW2026Hackathon/DairyHub",
    featured: true,
    screenshot: dairyHubShot,
  },
  {
    slug: "codealpha-social",
    name: "CodeAlpha Social Media Platform",
    kind: "Full-stack social platform",
    summary:
      "A full-stack social media application with feeds, profiles, comments, likes, and a follow system.",
    detail:
      "Express REST API and vanilla JavaScript frontend over MongoDB and GridFS, featuring session authentication, real-time feed updates, notifications, follower networks, and moderation tools.",
    stack: ["Node.js", "Express", "MongoDB", "JavaScript"],
    live: "https://codealpha-socialmediaplatform-5skd.onrender.com",
    repo: "https://github.com/jeremi563/CodeAlpha_SocialMediaPlatform",
    featured: true,
    screenshot: codealphaSocialShot,
  },
  {
    slug: "codealpha",
    name: "CodeAlpha E-commerce",
    kind: "Full-stack store",
    summary: "A full-stack e-commerce platform with products, cart, auth and orders.",
    detail:
      "Express and Prisma over PostgreSQL, with a vanilla JavaScript frontend covering product management, shopping cart, user authentication and order processing.",
    stack: ["Node.js", "Express", "PostgreSQL", "Prisma", "JavaScript"],
    live: "https://codealpha-ecommerce-id4j.onrender.com/",
    repo: "https://github.com/jeremi563/CodeAlpha_Ecommerce",
    featured: true,
    screenshot: codealphaEcommerceShot,
  },
  {
    slug: "cypheron",
    name: "Cypheron",
    kind: "Automation bot",
    summary: "A WhatsApp automation bot with 60+ commands.",
    detail:
      "WhatsApp automation featuring auto bio, media downloading, group management, and other utilities, built with Node.js.",
    stack: ["Node.js", "WhatsApp"],
    live: "https://cypheron-session.onrender.com",
    repo: "https://github.com/jeremi563/cypheron-whatsapp-bot",
  },
  {
    slug: "pos",
    name: "Triple O Supermarket POS",
    kind: "Retail system",
    summary: "Supermarket management with barcode scanning, price display and admin tools.",
    detail: "",
    stack: ["JavaScript"],
    repo: "https://github.com/jeremi563/supermarket-pos",
  },
];

export const repos = [
  {
    name: "nexora-daraja-training",
    lang: "JavaScript",
    desc: "Training material for working with the Daraja (M-Pesa) API.",
  },
  {
    name: "weather-app",
    lang: "JavaScript",
    desc: "Checks current weather using a public API.",
  },
  {
    name: "github-profile--finder",
    lang: "CSS",
    desc: "Search and view GitHub profiles with details.",
  },
  {
    name: "tcp-traffic",
    lang: "—",
    desc: "Networking experiments with TCP traffic.",
  },
];

// Taken from the previous site. Marked for confirmation before publishing.
export const timeline = [
  {
    period: "2024 — Present",
    title: "Full-Stack Developer",
    kind: "Independent work",
    text: "Building web applications and backend systems from idea to deployment.",
  },
  {
    period: "2023 — 2026",
    title: "Security & Linux work",
    kind: "To confirm",
    text: "Vulnerability assessments, Linux environments and security practices.",
  },
  {
    period: "2024 — Present",
    title: "B.Sc. Software Engineering",
    kind: "Education",
    text: "Data structures, algorithms, networking, database design and software life cycles.",
  },
];