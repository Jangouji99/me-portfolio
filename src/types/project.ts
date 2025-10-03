export interface Project {
  id: number;
  title: string;
  description: string;
  slug: string;
  image: string;
  technologies: string[];
  link?: string;
  github?: string;
  date: string;
}
