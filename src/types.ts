export interface BookItem {
  id: string;
  title: string;
  subtitle: string;
  format: string;
  price: string;
  originalPrice?: string;
  badge?: string;
  description: string;
  features: string[];
  coverImage: string;
}

export interface TrailerPackage {
  id: string;
  title: string;
  tier: string;
  duration: string;
  price: string;
  badge?: string;
  description: string;
  deliverables: string[];
  sampleVideoUrl?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  price: string;
  description: string;
  highlights: string[];
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company?: string;
  avatar: string;
  quote: string;
  rating: number;
  highlightText: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Book Cover' | 'Promotional Artwork' | 'Character Illustration' | 'Behind The Scenes';
  imageUrl: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Trailers' | 'Shipping' | 'Services';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}
