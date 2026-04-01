export type Category = 'gastronomia' | 'lancamentos' | 'eventos' | 'estabelecimentos';

export interface Article {
  id: string;
  title: string;
  subtitle: string;
  slug: string;
  category: Category;
  tags: string[];
  author: string;
  publishedAt: string;
  readTime: number;
  imageUrl: string;
  imageCaption: string;
  body: string;
  featured: boolean;
}

export interface Event {
  id: string;
  name: string;
  description: string;
  location: string;
  city: string;
  startDate: string;
  endDate: string;
  imageUrl: string;
  tags: string[];
  url?: string;
}

export type EstablishmentType = 'restaurante' | 'mercado' | 'cafeteria' | 'food-service' | 'adega';

export interface Establishment {
  id: string;
  name: string;
  type: EstablishmentType;
  specialty: string;
  address: string;
  neighborhood: string;
  city: string;
  hours: string;
  lat: number;
  lng: number;
  phone?: string;
  imageUrl: string;
  rating: number;
}
