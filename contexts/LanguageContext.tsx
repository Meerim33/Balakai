
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Language } from '../types';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const translations: Record<Language, Record<string, string>> = {
  en: {
    hero_badge: "Enrollment Open for 2024",
    hero_title_1: "Nurturing Little",
    hero_title_hearts: "Hearts",
    hero_title_2: "& Bright Minds",
    hero_subtitle: "Balakai Daycare offers a modern, safe, and tech-forward environment where your child can play, learn, and grow through discovery.",
    hero_cta_1: "Book a Virtual Tour",
    hero_cta_2: "View Our Programs",
    hero_joined: "Joined by 200+ happy parents",
    nav_home: "Home",
    nav_programs: "Programs",
    nav_teachers: "Our Teachers",
    nav_ai_hub: "Parent AI Hub",
    nav_location: "Location",
    nav_contact: "Contact Us",
    programs_title: "Our Learning Pathways",
    programs_subtitle: "Each program is carefully designed to meet the unique developmental milestones of your child's age group.",
    teachers_badge: "Expert Staff",
    teachers_title: "Our Dedicated Teachers",
    teachers_subtitle: "We believe that high-quality childcare starts with exceptional people. Our teachers combine good experience with a nurturing heart.",
    teachers_multilingual_title: "A Truly International Environment",
    teachers_multilingual_desc: "At Balakai, we celebrate diversity through language. Our good teachers are fluent in Russian and Spanish, giving children a global head start.",
    location_title: "Visit Us in Hoffman Estates",
    location_hours: "Operating Hours",
    ai_hub_title: "Balakai Parent AI Hub",
    ai_hub_desc: "Need weekend ideas? Ask our AI for activities based on our curriculum!",
    ai_hub_age_label: "Child's Age Group",
    ai_hub_interest_label: "Primary Interest",
    ai_hub_btn: "Generate Activity",
    ai_hub_loading: "Brainstorming...",
    footer_desc: "Nurturing bright futures in the heart of Hoffman Estates since 2018.",
    contact_us: "Contact"
  },
  ru: {
    hero_badge: "Запись на 2024 год открыта",
    hero_title_1: "Забота о маленьких",
    hero_title_hearts: "сердцах",
    hero_title_2: "и светлых умах",
    hero_subtitle: "Детский сад Balakai предлагает современную, безопасную и технологичную среду, где ваш ребенок может играть, учиться и расти.",
    hero_cta_1: "Забронировать тур",
    hero_cta_2: "Наши программы",
    hero_joined: "К нам присоединились 200+ родителей",
    nav_home: "Главная",
    nav_programs: "Программы",
    nav_teachers: "Учителя",
    nav_ai_hub: "ИИ для родителей",
    nav_location: "Локация",
    nav_contact: "Контакты",
    programs_title: "Наши учебные направления",
    programs_subtitle: "Каждая программа разработана с учетом уникальных этапов развития вашего ребенка.",
    teachers_badge: "Экспертный состав",
    teachers_title: "Наши преданные учителя",
    teachers_subtitle: "Мы верим, что качественный уход за детьми начинается с исключительных людей. Наши учителя сочетают богатый опыт и любящее сердце.",
    teachers_multilingual_title: "Истинно международная среда",
    teachers_multilingual_desc: "В Balakai мы приветствуем разнообразие. Наши учителя свободно говорят на русском и испанском языках, давая детям глобальный старт.",
    location_title: "Посетите нас в Хоффман-Эстейтс",
    location_hours: "Часы работы",
    ai_hub_title: "ИИ-хаб Balakai для родителей",
    ai_hub_desc: "Нужны идеи на выходные? Спросите наш ИИ о занятиях на основе нашей программы!",
    ai_hub_age_label: "Возрастная группа",
    ai_hub_interest_label: "Интересы ребенка",
    ai_hub_btn: "Создать занятие",
    ai_hub_loading: "Думаем...",
    footer_desc: "Заботимся о светлом будущем в самом сердце Хоффман-Эстейтс с 2018 года.",
    contact_us: "Контакты"
  },
  es: {
    hero_badge: "Inscripciones abiertas para 2024",
    hero_title_1: "Nutriendo pequeños",
    hero_title_hearts: "corazones",
    hero_title_2: "y mentes brillantes",
    hero_subtitle: "Balakai Daycare ofrece un entorno moderno, seguro y tecnológico donde su hijo puede jugar, aprender y crecer a través del descubrimiento.",
    hero_cta_1: "Reservar un tour virtual",
    hero_cta_2: "Ver programas",
    hero_joined: "Más de 200 padres felices se han unido",
    nav_home: "Inicio",
    nav_programs: "Programas",
    nav_teachers: "Maestros",
    nav_ai_hub: "Centro de IA",
    nav_location: "Ubicación",
    nav_contact: "Contacto",
    programs_title: "Nuestros Caminos de Aprendizaje",
    programs_subtitle: "Cada programa está diseñado para cumplir con los hitos de desarrollo únicos de cada grupo de edad.",
    teachers_badge: "Personal Experto",
    teachers_title: "Nuestros Maestros Dedicados",
    teachers_subtitle: "Creemos que el cuidado infantil de alta calidad comienza con personas excepcionales. Nuestros maestros combinan buena experiencia con un corazón enriquecedor.",
    teachers_multilingual_title: "Un Entorno Verdaderamente Internacional",
    teachers_multilingual_desc: "En Balakai, celebramos la diversidad a través del lenguaje. Nuestros buenos maestros hablan ruso y español con fluidez.",
    location_title: "Visítenos en Hoffman Estates",
    location_hours: "Horario de atención",
    ai_hub_title: "Centro de IA de Balakai para Padres",
    ai_hub_desc: "¿Necesita ideas para el fin de semana? ¡Pídale a nuestra IA actividades basadas en nuestro currículo!",
    ai_hub_age_label: "Grupo de edad",
    ai_hub_interest_label: "Interés principal",
    ai_hub_btn: "Generar actividad",
    ai_hub_loading: "Pensando...",
    footer_desc: "Nutriendo futuros brillantes en el corazón de Hoffman Estates desde 2018.",
    contact_us: "Contacto"
  }
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
