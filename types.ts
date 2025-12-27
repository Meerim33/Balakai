
export type Language = 'en' | 'ru' | 'es';

export interface Program {
  id: string;
  title: Record<Language, string>;
  age: Record<Language, string>;
  description: Record<Language, string>;
  icon: string;
  color: string;
}

export interface ActivityIdea {
  title: string;
  description: string;
  materials: string[];
  learningOutcome: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: Record<Language, string>;
  content: Record<Language, string>;
  image: string;
}
