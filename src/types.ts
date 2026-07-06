export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badge?: string;
  details: string[];
}

export interface Project {
  id: string;
  title: string;
  category: "Android App" | "AI App" | "Website" | "All";
  description: string;
  image: string;
  techStack: string[];
  features: string[];
  liveUrl?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period?: string;
  deliveryTime: string;
  tagline: string;
  features: string[];
  popular: boolean;
  colorClass: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface AgencyStat {
  id: string;
  value: string;
  numericValue: number;
  label: string;
  iconName: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  description: string;
  createdAt: string;
  status: "unread" | "read";
}
