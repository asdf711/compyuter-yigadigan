import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Basic translations for now (will expand later)
const resources = {
    en: {
        translation: {
            "welcome": "Welcome to AI PC Builder",
            "start_building": "Start Building",
            "home": "Home",
            "builder": "Builder",
            "cart": "Cart",
            "login": "Login",
            "ai_welcome": "Hello! I am your AI PC Architect. Tell me your budget (e.g., $1500) and what you plan to use the PC for (Gaming, Editing, etc.), and I will design the perfect build for you.",
            "ai_clarify": "I can help with that. Could you specify your budget?",
            "ai_proposal": "I've analyzed your requirements and current market prices. Here is the optimal configuration for your budget.",
            "proposal_title": "Proposed Configuration",
            "view_full_build": "View Full Build",
            "cart_empty_title": "Your cart is empty",
            "cart_empty_message": "Looks like you haven't added any builds yet.",
            "building_pc": "Building your AI Custom PC...",
            "selecting_cpu": "Selecting optimal CPU...",
            "matching_gpu": "Matching GPU bottlenecks...",
            "verifying_power": "Verifying power constraints...",
            "finalizing": "Finalizing aesthetic touches...",
            "your_build": "Your Custom Build",
            "total_price": "Total Price",
            "add_to_cart": "Add to Cart",
            "component_selection": "Component Selection",
            "selection_subtitle": "Optimized for high performance and compatibility.",
            "ai_check_passed": "AI Compatibility Check Passed",
            "bottleneck_none": "Performance Bottleneck Analysis: None",
            "back_to_builder": "Back to Builder"
        }
    },
    ru: {
        translation: {
            "welcome": "Добро пожаловать в AI PC Builder",
            "start_building": "Начать сборку",
            "home": "Главная",
            "builder": "Конструктор",
            "cart": "Корзина",
            "login": "Войти",
            "ai_welcome": "Привет! Я ваш AI архитектор ПК. Скажите мне ваш бюджет (например, $1500) и для чего вы планируете использовать ПК (игры, редактирование и т.д.), и я спроектирую для вас идеальную сборку.",
            "ai_clarify": "Я могу помочь с этим. Не могли бы вы уточнить ваш бюджет?",
            "ai_proposal": "Я проанализировал ваши требования и текущие рыночные цены. Вот оптимальная конфигурация для вашего бюджета.",
            "proposal_title": "Предлагаемая конфигурация",
            "view_full_build": "Посмотреть полную сборку",
            "cart_empty_title": "Ваша корзина пуста",
            "cart_empty_message": "Похоже, вы еще не добавили ни одной сборки.",
            "building_pc": "Сборка вашего AI ПК...",
            "selecting_cpu": "Выбор оптимального процессора...",
            "matching_gpu": "Проверка совместимости GPU...",
            "verifying_power": "Проверка требований к питанию...",
            "finalizing": "Завершение эстетических штрихов...",
            "your_build": "Ваша индивидуальная сборка",
            "total_price": "Итоговая цена",
            "add_to_cart": "В корзину",
            "component_selection": "Выбор компонентов",
            "selection_subtitle": "Оптимизировано для высокой производительности и совместимости.",
            "ai_check_passed": "Проверка совместимости AI пройдена",
            "bottleneck_none": "Анализ узких мест: Нет",
            "back_to_builder": "Назад к конструктору"
        }
    },
    uz: {
        translation: {
            "welcome": "AI PC Builder ga xush kelibsiz",
            "start_building": "Yig'ishni boshlash",
            "home": "Bosh sahifa",
            "builder": "Konstruktor",
            "cart": "Savatcha",
            "login": "Kirish",
            "ai_welcome": "Salom! Men sizning AI Kompyuter Arxitektoringizman. Menga byudjetingizni (masalan, $1500) va kompyuterdan nima maqsadda foydalanmoqchi ekanligingizni (O'yin, Montaj va h.k.) ayting, men siz uchun mukammal yig'ilmani loyihalashtirib beraman.",
            "ai_clarify": "Men bunga yordam bera olaman. Byudjetingizni aniqlashtirib bera olasizmi?",
            "ai_proposal": "Talablaringiz va joriy bozor narxlarini tahlil qildim. Mana sizning byudjetingiz uchun optimal konfiguratsiya.",
            "proposal_title": "Taklif qilingan konfiguratsiya",
            "view_full_build": "To'liq yig'ilmani ko'rish",
            "cart_empty_title": "Savatchangiz bo'sh",
            "cart_empty_message": "Siz hali hech qanday yig'ilma qo'shmagan ko'rinasiz.",
            "building_pc": "Sizning AI kompyuteringiz yig'ilmoqda...",
            "selecting_cpu": "Optimal protsessor tanlanmoqda...",
            "matching_gpu": "Videokarta mosligi tekshirilmoqda...",
            "verifying_power": "Elektr ta'minoti talablari tekshirilmoqda...",
            "finalizing": "Estetik jihatlar yakunlanmoqda...",
            "your_build": "Sizning maxsus yig'ilmangiz",
            "total_price": "Jami narx",
            "add_to_cart": "Savatchaga qo'shish",
            "component_selection": "Komponentlar tanlovi",
            "selection_subtitle": "Yuqori unumdorlik va moslik uchun optimallashtirilgan.",
            "ai_check_passed": "AI moslik tekshiruvi o'tdi",
            "bottleneck_none": "Unumdorlik tahlili: Muammolar yo'q",
            "back_to_builder": "Konstruktorga qaytish"
        }
    }
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false // react already safes from xss
        }
    });

export default i18n;
