export const profile = {
  name: "Sheikh Naazir U",
  title: "MERN Stack Developer",
  tagline:
    "I build full-stack web applications with the MERN stack — from database schema to deployed product.",
  github: "https://github.com/Naaziiirr14",
  linkedin: "https://www.linkedin.com/in/sheikh-naazir-42a0523ab",
  email: "sheikhnaaziirr14@gmail.com",
};

export const skills = [
  { name: "MongoDB", group: "database" },
  { name: "Express.js", group: "backend" },
  { name: "React", group: "frontend" },
  { name: "Node.js", group: "backend" },
  { name: "Redux", group: "frontend" },
  { name: "Tailwind CSS", group: "frontend" },
  { name: "JavaScript", group: "language" },
  { name: "REST APIs", group: "backend" },
  { name: "Razorpay Integration", group: "tools" },
  { name: "Git & GitHub", group: "tools" },
  { name: "Vercel", group: "deploy" },
  { name: "Render", group: "deploy" },
];

export const featured = {
  name: "Pizza Palace",
  file: "pizza-palace.js",
  description:
    "A full end-to-end e-commerce platform for ordering pizza online, built solo across the entire stack — schema design, REST APIs, cart and checkout flow, auth, and live payments.",
  highlights: [
    "Integrated Razorpay for real payments and fixed a Node.js v24 compatibility crash using lazy-loading",
    "Deployed across three platforms: MongoDB Atlas, Render (API), and Vercel (client)",
    "Built auth flows, protected admin routes, and a client-side routing setup that survives page refresh on Vercel",
  ],
  tech: ["MongoDB", "Express", "React", "Node.js", "Razorpay"],
  live: "https://pizza-palace-phi.vercel.app/",
  github: "https://github.com/Naaziiirr14",
  status: "deployed",
};

// Add more projects here anytime — just copy an object and fill it in.
export const projects = [
  {
    name: "Bulkmail App",
    description: "Send mail campaigns to multiple recipients at once, with a MongoDB-backed contact list and an Express API handling delivery.",
    tech: ["React", "Express", "Node.js", "MongoDB"],
    github: "https://bulkmail-hazel.vercel.app/",
  },
  {
    name: "Weather Report App",
    description: "Looks up live weather for any city by calling a public weather API and rendering the response as a clean forecast card.",
    tech: ["React", "API"],
    github: "https://weather-app-lqaz.vercel.app/",
  },
  {
    name: "Netflix Login Page",
    description: "A pixel-close clone of Netflix's login screen, wired up with a working frontend-to-backend auth flow instead of static markup.",
    tech: ["Frontend", "Backend"],
    github: "https://netflix-login-page-vial.vercel.app/login",
  },
  {
    name: "Actodo",
    description: "A to-do list app built to practice component structure and state management patterns in React.",
    tech: ["React"],
    github: "https://actodoo-one.vercel.app/",
  },
  {
    name: "Redux Mini Project",
    description: "A small app built specifically to get hands-on with the Redux store, actions, and reducers outside of a tutorial.",
    tech: ["React", "Redux"],
    github: "https://github.com/Naaziiirr14",
  },
  {
    name: "Dynamic Image Gallery",
    description: "A gallery that fetches and renders images dynamically, with filtering and a responsive grid layout.",
    tech: ["React"],
    github: "https://github.com/Naaziiirr14",
  },
  {
    name: "Nostra Shopping Web",
    description: "A shopping site front end built from scratch with vanilla JavaScript — product listing, cart logic, and DOM manipulation, no framework.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://naaziiirr14.github.io/Nostra-Clone/",
  },
  {
    name: "Greenden",
    description: "A plant/garden-themed landing page used to practice utility-first styling and responsive layout with Tailwind.",
    tech: ["Tailwind CSS"],
    github: "https://naaziiirr14.github.io/Greenden-Tailwind/",
  },
  {
    name: "Favourite Students List",
    description: "A CRUD-style list app for adding, viewing, and removing student entries — built to practice props and state lifting in React.",
    tech: ["React"],
    github: "https://fav-student-list-jade.vercel.app/",
  },
  {
    name: "Counter Application",
    description: "A classic counter app used to get comfortable with useState and re-render behavior in React.",
    tech: ["React"],
    github: "https://counter-react-bice-iota.vercel.app/",
  },
  {
    name: "Random Number Generator",
    description: "Generates random numbers within a user-defined range, built to practice event handling and controlled inputs.",
    tech: ["React"],
    github: "https://random-react-gilt.vercel.app/",
  },
  {
    name: "Tripadvisor Clone",
    description: "A static clone of Tripadvisor's homepage layout, focused on replicating a complex real-world grid and card design.",
    tech: ["HTML", "CSS"],
    github: "https://naaziiirr14.github.io/Trip-Advisor-clone/",
  },
  {
    name: "Udemy Clone",
    description: "A static clone of Udemy's homepage, built to practice translating a real, content-dense design into markup and CSS.",
    tech: ["HTML", "CSS"],
    github: "https://naaziiirr14.github.io/udemy-clone/",
  },
];
