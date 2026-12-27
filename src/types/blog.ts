export interface BlogAuthor {
  name: string;
  role: string;
  image?: string;
  bio?: string;
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  subtitle?: string;
  excerpt: string;
  keyTakeaways?: string[];
  sections?: BlogSection[];
  content?: string[];
  date: string;
  publishedIso?: string;
  author: BlogAuthor;
  category: string;
  readTime: string;
  image: string;
  imageAlt: string;
  tags: string[];
  featured?: boolean;
}
