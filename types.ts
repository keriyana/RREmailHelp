export interface NavItem {
  name: string;
  href: string;
}

export interface PageMetadata {
  title: string;
  description: string;
}

export interface PageContent {
  url: string;
  metadata: PageMetadata;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  component: React.ComponentType<any>; // Component to render for the page
}

export interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  metaDescription: string;
  author: string;
  date: string;
  imageUrl: string;
  content: string; // Markdown content
}

export interface ContactFormData {
  name: string;
  email: string;
  issueType: string;
  message: string;
}
