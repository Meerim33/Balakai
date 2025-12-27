
import { Program, Testimonial, Language } from './types';

export interface TeacherHighlight {
  id: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  icon: string;
  color: string;
}

export const TEACHER_HIGHLIGHTS: TeacherHighlight[] = [
  {
    id: 'expertise',
    title: {
      en: 'Expert Educators',
      ru: 'Экспертные педагоги',
      es: 'Educadores Expertos'
    },
    description: {
      en: 'Our team consists of "good teachers" who are passionate about early childhood education.',
      ru: 'Наша команда состоит из профессионалов, увлеченных ранним развитием детей.',
      es: 'Nuestro equipo está formado por "buenos maestros" apasionados por la educación infantil.'
    },
    icon: '👩‍🏫',
    color: 'bg-blue-50 border-blue-100'
  },
  {
    id: 'experience',
    title: {
      en: 'Good Experience',
      ru: 'Богатый опыт',
      es: 'Gran Experiencia'
    },
    description: {
      en: 'With over 15 years of "good experience", our lead teachers provide a stable learning environment.',
      ru: 'Более 15 лет опыта наших ведущих учителей обеспечивают стабильную среду обучения.',
      es: 'Con más de 15 años de experiencia, nuestros maestros brindan un entorno estable.'
    },
    icon: '📅',
    color: 'bg-pink-50 border-pink-100'
  },
  {
    id: 'multilingual',
    title: {
      en: 'Native Russian & Spanish',
      ru: 'Русский и Испанский',
      es: 'Ruso y Español nativos'
    },
    description: {
      en: 'We take pride in our multilingual staff who are fluent in English, Russian, and Spanish.',
      ru: 'Мы гордимся нашим многоязычным персоналом, владеющим английским, русским и испанским.',
      es: 'Nos enorgullece nuestro personal multilingüe que domina inglés, ruso y español.'
    },
    icon: '🗣️',
    color: 'bg-yellow-50 border-yellow-100'
  },
  {
    id: 'safety',
    title: {
      en: 'Safety Certified',
      ru: 'Сертификация безопасности',
      es: 'Certificados en Seguridad'
    },
    description: {
      en: 'All staff hold active certifications in pediatric CPR, First Aid, and safety protocols.',
      ru: 'Весь персонал имеет действующие сертификаты по оказанию первой помощи детям.',
      es: 'Todo el personal cuenta con certificaciones activas en RCP pediátrica y primeros auxilios.'
    },
    icon: '🛡️',
    color: 'bg-green-50 border-green-100'
  }
];

export const PROGRAMS: Program[] = [
  {
    id: 'infants',
    title: { en: 'Infant Care', ru: 'Уход за младенцами', es: 'Cuidado de Bebés' },
    age: { en: '0 - 18 Months', ru: '0 - 18 Месяцев', es: '0 - 18 Meses' },
    description: { 
      en: 'A gentle, safe environment focused on sensory development.', 
      ru: 'Бережная и безопасная среда, ориентированная на сенсорное развитие.', 
      es: 'Un entorno suave y seguro centrado en el desarrollo sensorial.' 
    },
    icon: '🍼',
    color: 'bg-pink-100 border-pink-200'
  },
  {
    id: 'toddlers',
    title: { en: 'Toddler Play', ru: 'Игры для малышей', es: 'Juego para Niños Pequeños' },
    age: { en: '18 Months - 3 Years', ru: '18 Месяцев - 3 Года', es: '18 Meses - 3 Años' },
    description: { 
      en: 'Exploration-based learning focusing on motor skills and social interaction.', 
      ru: 'Обучение через исследование, упор на моторику и общение.', 
      es: 'Aprendizaje basado en la exploración centrado en habilidades motoras.' 
    },
    icon: '🧸',
    color: 'bg-yellow-100 border-yellow-200'
  },
  {
    id: 'preschool',
    title: { en: 'Preschool Prep', ru: 'Подготовка к школе', es: 'Preparación Preescolar' },
    age: { en: '3 - 5 Years', ru: '3 - 5 Лет', es: '3 - 5 Años' },
    description: { 
      en: 'Structured play and learning designed to build foundational literacy.', 
      ru: 'Структурированные игры и обучение для развития грамотности.', 
      es: 'Juego estructurado y aprendizaje diseñado para fomentar la alfabetización.' 
    },
    icon: '🎨',
    color: 'bg-green-100 border-green-200'
  },
  {
    id: 'afterschool',
    title: { en: 'After School', ru: 'После школы', es: 'Después de la Escuela' },
    age: { en: '5 - 10 Years', ru: '5 - 10 Лет', es: '5 - 10 Años' },
    description: { 
      en: 'Creative workshops, homework support, and physical activities.', 
      ru: 'Творческие мастерские, помощь с домашним заданием и спорт.', 
      es: 'Talleres creativos, apoyo con la tarea y actividades físicas.' 
    },
    icon: '⚽',
    color: 'bg-purple-100 border-purple-200'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    role: { en: 'Mother of 2', ru: 'Мама двоих детей', es: 'Madre de 2' },
    content: { 
      en: 'Balakai has been a second home for my kids. Top-notch staff!', 
      ru: 'Balakai стал вторым домом для моих детей. Превосходный персонал!', 
      es: 'Balakai ha sido un segundo hogar para mis hijos. ¡Personal de primera!' 
    },
    image: 'https://picsum.photos/seed/sarah/100/100'
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: { en: 'Father of Toddler', ru: 'Отец малыша', es: 'Padre de un niño' },
    content: { 
      en: 'Safe, modern, and clean. I love seeing my son thrive socially.', 
      ru: 'Безопасно, современно и чисто. Рад видеть социальный рост сына.', 
      es: 'Seguro, moderno y limpio. Me encanta ver a mi hijo prosperar socialmente.' 
    },
    image: 'https://picsum.photos/seed/mike/100/100'
  }
];
