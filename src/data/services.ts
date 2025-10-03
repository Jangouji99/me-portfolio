import { Service } from "@/types/service";

export const services: Service[] = [
  {
    id: 1,
    order: "01",
    title: "Full-Stack Developer",
    description:
      "Building scalable and high-performance web applications from front-end to back-end. I integrate APIs, manage databases, and deliver production-ready solutions that align with business needs.",
    tags: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "REST & GraphQL APIs",
    ],
    image: "/images/services/full-stack-developer.jpg",
  },
  {
    id: 2,
    order: "02",
    title: "UX/UI Designer",
    description:
      "Designing intuitive and visually engaging user experiences. From wireframes to high-fidelity prototypes, I ensure every interface is clear, functional, and aligned with user needs.",
    tags: ["Wireframes", "Prototypes", "Figma", "Design Systems", "Animations"],
    image: "/images/services/uiux-designer.jpg",
  },
  {
    id: 3,
    order: "03",
    title: "SEO Specialist",
    description:
      "Optimizing websites for visibility and performance. I apply technical SEO, keyword strategies, and content optimization to improve rankings and drive organic traffic.",
    tags: [
      "On-Page SEO",
      "Technical SEO",
      "Keyword Research",
      "Google Search Console",
      "Analytics",
    ],
    image: "/images/services/seo-specialist.jpg",
  },
];
