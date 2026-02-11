export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  tags: string[];
  links?: {
    github?: string;
    demo?: string;
    documentation?: string;
  };
  featured?: boolean;
  date: string;
}
