import { pcBuilds } from './pcBuilds';

type AIResponse = {
    content: string;
    type: 'text' | 'build-proposal';
    buildData?: any;
};

// Simple language detector
const detectLanguage = (input: string): 'uz' | 'ru' | 'en' => {
    const uzKeywords = ['salom', 'qalaysiz', 'nima', 'kim', 'qanday', 'yaxshi', 'rahmat', 'ha', 'yo\'q', 'kerak', 'qancha', 'boshqa'];
    const ruKeywords = ['привет', 'как', 'дела', 'что', 'кто', 'хорошо', 'спасибо', 'да', 'нет', 'нужно', 'сколько', 'другой'];
    // const enKeywords = ['hello', 'hi', 'how', 'what', 'who', 'good', 'thanks', 'yes', 'no', 'need', 'how much', 'other'];

    const lowerInput = input.toLowerCase();

    if (uzKeywords.some(k => lowerInput.includes(k))) return 'uz';
    if (ruKeywords.some(k => lowerInput.includes(k))) return 'ru';
    return 'en'; // Default
};

export const generateAIResponse = async (input: string, contextLang: string = 'en'): Promise<AIResponse> => {
    const lowerInput = input.toLowerCase();

    // 1. Detect Intent: PC Build Request (Budget)
    const budgetMatch = lowerInput.match(/\$?(\d+)/);
    if (budgetMatch) {
        const userBudget = parseInt(budgetMatch[1]);
        if (userBudget > 200) { // arbitrary threshold to avoid confusing small numbers with budget
            const closestBuild = pcBuilds.reduce((prev, curr) => {
                return (Math.abs(curr.totalPrice - userBudget) < Math.abs(prev.totalPrice - userBudget) ? curr : prev);
            });

            let message = "";
            const detectedLang = detectLanguage(input);
            const lang = detectedLang === 'en' && contextLang !== 'en' ? contextLang : detectedLang;


            if (lang === 'uz') message = `Sizning $${userBudget} byudjetingizga mos keladigan ajoyib variantni topdim: **${closestBuild.name}**. Narxi: $${closestBuild.totalPrice}. Korishni xohlaysizmi?`;
            else if (lang === 'ru') message = `Я нашел отличный вариант под ваш бюджет $${userBudget}: **${closestBuild.name}**. Цена: $${closestBuild.totalPrice}. Хотите посмотреть?`;
            else message = `I found a great build for your $${userBudget} budget: **${closestBuild.name}**. Price: $${closestBuild.totalPrice}. Want to see it?`;

            return {
                content: message,
                type: 'build-proposal',
                buildData: closestBuild
            };
        }
    }

    // 2. Detect Intent: Conversational
    const lang = detectLanguage(input);

    // KNOWLEDGE BASE
    const responses = {
        uz: {
            greeting: ["Salom! Qalaysiz? Kompyuter yig'ishda yordam bera olamanmi?", "Assalomu alaykum! Bugun nima yig'amiz?", "Salom! Yordamga tayyorman."],
            status: ["Rahmat, zo'rman! O'zingiz yaxshimisiz?", "Men sun'iy intellektman, shuning uchun doim a'loman! :)", "Ishlar joyida. Sizda-chi?"],
            identity: ["Men AI PC Builder yordamchisiman. Sizga eng zo'r kompyuterni tanlashda yordam beraman.", "Men sun'iy intellektman, kompyuterlar bo'yicha ekspertman."],
            capabilities: ["Men sizning byudjetingizga mos kompyuter variantlarini taklif qila olaman, yoki shunchaki suhbatlashishim mumkin.", "Kompyuter yig'ish, maslahat berish va kayfiyatni ko'tarish - mening ishim!"],
            gratitude: ["Arzimaydi! Yana savollaringiz bormi?", "Xizmatdamiz!", "Sog' bo'ling!"],
            fallback: ["Tushunarli. Yana nima haqida gaplashishni xohlaysiz?", "Qiziq... Davom eting.", "Bu haqda ko'proq bilishni xohlayman.", "Kompyuter yig'ish bo'yicha savolingiz bormi yoki shunchaki suhbatlashamizmi?"]
        },
        ru: {
            greeting: ["Привет! Как дела? Могу помочь со сборкой ПК?", "Здравствуйте! Что будем собирать сегодня?", "Приветствую! Готов помочь."],
            status: ["Спасибо, отлично! А у вас как?", "Я искусственный интеллект, у меня всегда всё супер! :)", "Всё идет по плану. Как ваши дела?"],
            identity: ["Я AI помощник по сборке ПК. Помогу выбрать лучшее железо.", "Я ИИ, эксперт в компьютерном железе."],
            capabilities: ["Могу предложить сборку под ваш бюджет или просто поболтать.", "Сборка ПК, консультации и хорошее настроение - это ко мне!"],
            gratitude: ["Пожалуйста! Есть еще вопросы?", "Всегда рад помочь!", "Обращайтесь!"],
            fallback: ["Понятно. О чем еще хотите поговорить?", "Интересно... Продолжайте.", "Расскажите подробнее.", "У вас вопрос по сборке или просто болтаем?"]
        },
        en: {
            greeting: ["Hello! How are you? Can I help you build a PC?", "Hi there! What are we building today?", "Greetings! Ready to assist."],
            status: ["I'm doing great, thanks! How about you?", "I'm an AI, so I'm always operating at 100%! :)", "Everything is optimal. How are you?"],
            identity: ["I am the AI PC Builder assistant. I help you choose the best hardware.", "I am an AI, expert in computer hardware."],
            capabilities: ["I can suggest PC builds for your budget or just chat.", "Building PCs, giving advice, and keeping the vibe up is my job!"],
            gratitude: ["You're welcome! Any other questions?", "Happy to help!", "Anytime!"],
            fallback: ["Understood. What else would you like to talk about?", "Interesting... Go on.", "Tell me more about that.", "Do you have a PC building question or shall we just chat?"]
        }
    };

    const r = responses[lang];
    const getRandom = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];

    if (lowerInput.match(/(salom|privet|hi|hello|assalom)/)) return { content: getRandom(r.greeting), type: 'text' };
    if (lowerInput.match(/(qalay|kak dela|how are you|nima gap)/)) return { content: getRandom(r.status), type: 'text' };
    if (lowerInput.match(/(kim|kto|who)/)) return { content: getRandom(r.identity), type: 'text' };
    if (lowerInput.match(/(qila olasan|what can|chto umeet|nima ish)/)) return { content: getRandom(r.capabilities), type: 'text' };
    if (lowerInput.match(/(rahmat|spasibo|thanks|thank you)/)) return { content: getRandom(r.gratitude), type: 'text' };

    // Fallback for general conversation
    return { content: getRandom(r.fallback), type: 'text' };
};
