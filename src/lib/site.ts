export const SITE = {
  name: "Michael Oderinde",
  url: "https://micksportfolio.vercel.app",
  role: "Backend software engineer",
  description:
    "Michael Oderinde is a backend software engineer in Lagos, building identity, payments and content platforms with NestJS, PostgreSQL and Next.js.",
  email: "olubiyioderinde7@gmail.com",
  phone: { label: "+234 916 199 2657", href: "tel:+2349161992657" },
  github: "https://github.com/Timonics",
  linkedin: "https://www.linkedin.com/in/michael-oderinde-3a02691b7",
  resume: "/resume.pdf",
} as const;

export const NAV = [
  { name: "Work", href: "/projects" },
  { name: "About", href: "/about-me" },
  { name: "Resume", href: "/resume" },
  { name: "Contact", href: "/contact-me" },
] as const;
