import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from '../lib/i18n'; // Import i18n instance
import { Send, Bot, User, Loader2, ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Card } from '../components/Card';
import { useNavigate } from 'react-router-dom';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    type?: 'text' | 'build-proposal';
    buildData?: any;
}

export default function Builder() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            role: 'assistant',
            content: 'Hello! I am your AI PC Architect. Tell me your budget (e.g., $1500) and what you plan to use the PC for (Gaming, Editing, etc.), and I will design the perfect build for you.',
        }
    ]);

    // Update welcome message when language changes
    useEffect(() => {
        setMessages(prev => prev.map(msg =>
            msg.id === '1' ? { ...msg, content: t('ai_welcome') } : msg
        ));
    }, [t]);

    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: input,
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        // AI Response Logic
        setTimeout(async () => {
            try {
                // Import dynamically or assume it's available. 
                // Better to import at top level but for minimal changes:
                const { generateAIResponse } = await import('../lib/aiChat');

                const response = await generateAIResponse(userMessage.content, i18n.language); // Pass current language context

                const aiMessage: Message = {
                    id: (Date.now() + 1).toString(),
                    role: 'assistant',
                    content: response.content,
                    type: response.type,
                    buildData: response.buildData
                };

                setMessages(prev => [...prev, aiMessage]);
            } catch (error) {
                console.error("AI Error:", error);
                // Fallback if import fails
                const aiMessage: Message = {
                    id: (Date.now() + 1).toString(),
                    role: 'assistant',
                    content: t('ai_clarify'), // Fallback
                    type: 'text'
                };
                setMessages(prev => [...prev, aiMessage]);
            } finally {
                setIsTyping(false);
            }
        }, 1500);


    };

    return (
        <div className="max-w-4xl mx-auto h-[calc(100vh-140px)] flex flex-col">
            <Card className="flex-grow flex flex-col overflow-hidden shadow-lg border-0 dark:bg-gray-800/50">
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-100 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 backdrop-blur-md flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                        <Bot className="w-6 h-6" />
                    </div>
                    <div>
                        <h2 className="font-semibold">AI Architect</h2>
                        <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            <span className="text-xs text-gray-500 font-medium">Online</span>
                        </div>
                    </div>
                </div>

                {/* Messages Area */}
                <div className="flex-grow overflow-y-auto p-4 space-y-6">
                    {messages.map((msg) => (
                        <div
                            key={msg.id}
                            className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                        >
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user'
                                ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400'
                                : 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
                                }`}>
                                {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                            </div>

                            <div className={`max-w-[80%] space-y-2`}>
                                <div className={`p-4 rounded-2xl ${msg.role === 'user'
                                    ? 'bg-blue-600 text-white rounded-tr-none'
                                    : 'bg-gray-100 dark:bg-gray-700/50 text-gray-800 dark:text-gray-100 rounded-tl-none'
                                    }`}>
                                    <p className="leading-relaxed">{msg.content}</p>
                                </div>

                                {msg.type === 'build-proposal' && msg.buildData && (
                                    <div className="mt-2 p-4 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
                                        <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                                            <span className="text-green-500">●</span> {t('proposal_title')}
                                        </h3>
                                        <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300 mb-4">
                                            <div className="flex justify-between py-1 border-b border-gray-100 dark:border-gray-700">
                                                <span>CPU</span>
                                                <span className="font-medium text-gray-900 dark:text-white">{msg.buildData.cpu}</span>
                                            </div>
                                            <div className="flex justify-between py-1 border-b border-gray-100 dark:border-gray-700">
                                                <span>GPU</span>
                                                <span className="font-medium text-gray-900 dark:text-white">{msg.buildData.gpu}</span>
                                            </div>
                                            <div className="flex justify-between py-1 border-b border-gray-100 dark:border-gray-700">
                                                <span>RAM</span>
                                                <span className="font-medium text-gray-900 dark:text-white">{msg.buildData.ram}</span>
                                            </div>
                                        </div>
                                        <Button onClick={() => navigate('/result', { state: { buildData: msg.buildData } })} className="w-full gap-2">
                                            {t('view_full_build')} <ArrowRight className="w-4 h-4" />
                                        </Button>
                                    </div>
                                )}

                            </div>
                        </div>
                    ))}

                    {isTyping && (
                        <div className="flex gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                <Bot className="w-5 h-5" />
                            </div>
                            <div className="bg-gray-100 dark:bg-gray-700/50 p-4 rounded-2xl rounded-tl-none flex items-center gap-1">
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
                    <form
                        onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                        className="flex gap-2 relative"
                    >
                        <Input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Describe your needs (e.g. 'Gaming PC for $1200' or 'Video Editing Workstation')..."
                            className="pr-12 py-6 text-base shadow-sm"
                            disabled={isTyping}
                        />
                        <div className="absolute right-2 top-1/2 -translate-y-1/2">
                            <Button
                                type="submit"
                                size="icon"
                                disabled={!input.trim() || isTyping}
                                className="h-9 w-9 rounded-md"
                            >
                                {isTyping ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                            </Button>
                        </div>
                    </form>
                </div>
            </Card>
        </div>
    );
}
