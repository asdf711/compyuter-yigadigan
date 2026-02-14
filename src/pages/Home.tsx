import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Cpu, DollarSign, Zap, type LucideProps } from 'lucide-react';
import { Button } from '../components/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/Card';

export default function Home() {
    const { } = useTranslation();
    const navigate = useNavigate();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1
        }
    };

    return (
        <div className="space-y-24 pb-20">
            {/* Hero Section */}
            <section className="relative pt-20 pb-32 overflow-hidden">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-100 via-white to-white dark:from-blue-900/20 dark:via-gray-900 dark:to-gray-900"></div>

                <motion.div
                    className="container mx-auto px-4 text-center max-w-4xl"
                    initial="hidden"
                    animate="visible"
                    variants={containerVariants}
                >
                    <motion.h1
                        variants={itemVariants}
                        className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400"
                    >
                        Build Your Dream PC <br /> in Seconds with AI
                    </motion.h1>

                    <motion.p
                        variants={itemVariants}
                        className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed"
                    >
                        Stop guessing parts compatibility. Let our advanced AI architect the perfect custom computer for your budget and needs.
                    </motion.p>

                    <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                            size="lg"
                            onClick={() => navigate('/builder')}
                            className="px-8 py-6 text-xl shadow-lg shadow-blue-600/20"
                        >
                            Start Building Now
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            className="px-8 py-6 text-xl"
                        >
                            Learn More
                        </Button>
                    </motion.div>
                </motion.div>
            </section>

            {/* Features Section */}
            <section className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose AI PC Builder?</h2>
                    <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        We combine expert hardware knowledge with cutting-edge AI to deliver the best builds possible.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <FeatureCard
                        icon={Cpu}
                        title="Instant Compatibility"
                        description="Our AI checks thousands of component combinations to ensure everything fits and works perfectly together."
                    />
                    <FeatureCard
                        icon={DollarSign}
                        title="Best Price Performance"
                        description="We scan real-time market prices to get you the absolute most performance for every dollar you spend."
                    />
                    <FeatureCard
                        icon={Zap}
                        title="Optimized for You"
                        description="Whether for gaming, rendering, or office work, get a build tailored exactly to your specific workflow."
                    />
                </div>
            </section>
        </div>
    );
}

function FeatureCard({ icon: Icon, title, description }: { icon: React.FC<LucideProps>, title: string, description: string }) {
    return (
        <Card className="border-none shadow-xl shadow-gray-200/50 dark:shadow-none bg-gray-50 dark:bg-gray-800/50 hover:-translate-y-1 transition-transform duration-300">
            <CardHeader>
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4 text-blue-600 dark:text-blue-400">
                    <Icon className="w-6 h-6" />
                </div>
                <CardTitle className="text-xl mb-2">{title}</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {description}
                </p>
            </CardContent>
        </Card>
    );
}
