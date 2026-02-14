import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Button } from '../components/Button';
import { Card, CardContent } from '../components/Card';
import { Check, ShoppingCart, ArrowLeft, Cpu, HardDrive, Monitor, Zap } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Result() {
    const { t } = useTranslation();
    const location = useLocation();
    const navigate = useNavigate();
    const { addItem } = useCart();
    const buildData = location.state?.buildData;
    const [isBuilding, setIsBuilding] = useState(true);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (!buildData) return;

        // Simulate building process
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setIsBuilding(false);
                    return 100;
                }
                return prev + 2; // Adjust speed here
            });
        }, 50);

        return () => clearInterval(interval);
    }, [buildData]);

    if (!buildData) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold mb-4">{t('no_build_data')}</h2>
                <Button onClick={() => navigate('/builder')}>{t('start_building')}</Button>
            </div>
        );
    }

    const components = [
        { type: 'CPU', name: buildData.cpu, price: 300, icon: Cpu },
        { type: 'GPU', name: buildData.gpu, price: 600, icon: Monitor }, // Using Monitor as GPU placeholder
        { type: 'RAM', name: buildData.ram, price: 150, icon: HardDrive }, // Using HardDrive generic
        { type: 'Storage', name: buildData.storage, price: 100, icon: HardDrive },
        { type: 'Motherboard', name: 'ASUS Prime Z790-P', price: 200, icon: Zap },
        { type: 'Power Supply', name: 'Corsair RM850x', price: 130, icon: Zap },
        { type: 'Case', name: 'NZXT H5 Flow', price: 90, icon: Monitor }, // Case icon
        { type: 'Cooling', name: 'DeepCool AK620', price: 65, icon: Zap },
    ];

    const totalPrice = components.reduce((acc, curr) => acc + curr.price, 0);

    const handleAddToCart = () => {
        components.forEach(comp => {
            addItem({
                id: comp.name,
                name: comp.name,
                price: comp.price,
                type: comp.type,
            });
        });
        navigate('/cart');
    };

    if (isBuilding) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[80vh] space-y-8">
                <h2 className="text-3xl font-bold animate-pulse">{t('building_pc')}</h2>
                <div className="w-96 h-4 bg-gray-200 rounded-full overflow-hidden dark:bg-gray-700">
                    <div
                        className="h-full bg-blue-600 transition-all duration-100 ease-out"
                        style={{ width: `${progress}%` }}
                    />
                </div>
                <div className="text-gray-500 font-mono">
                    {progress < 30 && t('selecting_cpu')}
                    {progress >= 30 && progress < 60 && t('matching_gpu')}
                    {progress >= 60 && progress < 90 && t('verifying_power')}
                    {progress >= 90 && t('finalizing')}
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto py-10 animate-in fade-in duration-700">
            <Button variant="ghost" className="mb-6 gap-2" onClick={() => navigate('/builder')}>
                <ArrowLeft className="w-4 h-4" /> {t('back_to_builder')}
            </Button>

            <div className="grid md:grid-cols-2 gap-12">
                {/* Left Column: Visual Representation */}
                <div className="space-y-6">
                    <h1 className="text-3xl font-bold">{t('your_build')}</h1>

                    {/* Visual Representation Card - Dynamic CSS Generation */}
                    <div className="aspect-[4/5] bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl shadow-2xl relative overflow-hidden flex items-center justify-center group border border-gray-700">

                        {/* Background Atmosphere */}
                        <div
                            className="absolute inset-0 opacity-20 transition-colors duration-700"
                            style={{ background: `radial-gradient(circle at 50% 120%, ${buildData?.visualParams?.rgbColor || '#3b82f6'}, transparent 70%)` }}
                        />

                        {/* Main PC Case */}
                        <div className="relative w-3/4 h-3/4 transition-transform duration-500 group-hover:scale-105">
                            {/* Case Chassis */}
                            <div
                                className="absolute inset-0 rounded-xl border border-white/10 shadow-2xl backdrop-blur-sm transition-colors duration-500 overflow-hidden"
                                style={{ backgroundColor: `${buildData?.visualParams?.caseColor}CC` || '#000000CC' }}
                            >
                                {/* Internal Components Layer */}
                                <div className="absolute inset-4 flex flex-col">
                                    {/* Top Fans */}
                                    <div className="h-16 flex justify-between space-x-2 mb-4">
                                        {[...Array(2)].map((_, i) => (
                                            <div key={`top-${i}`} className="flex-1 rounded-full bg-black/50 border border-white/5 relative overflow-hidden animate-pulse-slow">
                                                <div
                                                    className="absolute inset-0 opacity-50 blur-md"
                                                    style={{ backgroundColor: buildData?.visualParams?.rgbColor || '#3b82f6' }}
                                                />
                                                <div className="absolute inset-2 border-2 border-dashed border-white/20 rounded-full animate-spin-slow" />
                                            </div>
                                        ))}
                                    </div>

                                    {/* Motherboard Area */}
                                    <div className="flex-1 flex space-x-4">
                                        {/* Rear Fan / IO */}
                                        <div className="w-1/3 flex flex-col justify-between">
                                            <div className="w-full aspect-square rounded-full bg-black/50 border border-white/5 relative overflow-hidden">
                                                <div
                                                    className="absolute inset-0 opacity-60 blur-md"
                                                    style={{ backgroundColor: buildData?.visualParams?.rgbColor || '#3b82f6' }}
                                                />
                                                <div className="absolute inset-2 border-2 border-dashed border-white/20 rounded-full animate-spin-reverse" />
                                            </div>
                                        </div>

                                        {/* Main Board */}
                                        <div className="flex-1 bg-gray-800/80 rounded-lg border border-white/10 p-2 relative">
                                            {/* CPU Cooler */}
                                            <div className="absolute top-1/4 left-1/4 w-24 h-24 bg-black/80 rounded-lg border border-white/10 flex items-center justify-center z-10 shadow-lg">
                                                <div
                                                    className="w-20 h-20 rounded-full opacity-80 blur-sm animate-pulse"
                                                    style={{ backgroundColor: buildData?.visualParams?.rgbColor || '#3b82f6' }}
                                                />
                                                <div className="absolute text-xs font-bold text-white tracking-widest">COOLER</div>
                                            </div>

                                            {/* GPU */}
                                            <div className="absolute bottom-4 left-2 right-2 h-12 bg-gray-900/90 rounded border border-white/10 flex items-center justify-between px-4 z-20 shadow-xl">
                                                <span className="text-[10px] text-gray-500">GeForce RTX</span>
                                                <div
                                                    className="h-1 w-20 rounded-full shadow-[0_0_10px_currentColor]"
                                                    style={{ backgroundColor: buildData?.visualParams?.rgbColor || '#3b82f6', color: buildData?.visualParams?.rgbColor || '#3b82f6' }}
                                                />
                                            </div>

                                            {/* RAM Sticks */}
                                            <div className="absolute top-4 right-4 w-8 h-24 flex space-x-1">
                                                {[...Array(4)].map((_, i) => (
                                                    <div key={`ram-${i}`} className="flex-1 bg-black/60 rounded-sm border border-white/5 relative overflow-hidden">
                                                        <div
                                                            className="absolute top-0 left-0 right-0 h-full opacity-60"
                                                            style={{ background: `linear-gradient(to bottom, ${buildData?.visualParams?.rgbColor}, transparent)` }}
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Front Fans Glow (Reflection) */}
                                    <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white/5 to-transparent flex flex-col justify-around py-4">
                                        {[...Array(3)].map((_, i) => (
                                            <div
                                                key={`front-${i}`}
                                                className="w-2 h-16 rounded-full blur-md opacity-40"
                                                style={{ backgroundColor: buildData?.visualParams?.rgbColor || '#3b82f6' }}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Reflection Visuals */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none rounded-3xl" />

                        <div className="absolute bottom-6 left-0 right-0 text-center">
                            <p className="text-gray-400 text-xs font-medium tracking-[0.2em] uppercase mb-1">AI Generated Visual</p>
                            <h3 className="text-xl font-bold text-white shadow-black drop-shadow-md">{buildData?.name || "Custom Build"}</h3>
                        </div>
                    </div>

                    <Card>
                        <CardContent className="pt-6">
                            <div className="flex justify-between items-end mb-4">
                                <span className="text-gray-500">{t('total_price')}</span>
                                <span className="text-4xl font-bold text-blue-600 dark:text-blue-400">${totalPrice}</span>
                            </div>
                            <Button size="lg" className="w-full gap-2 py-6 text-lg" onClick={handleAddToCart}>
                                <ShoppingCart className="w-5 h-5" /> {t('add_to_cart')}
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column: Component Details */}
                <div className="space-y-6">
                    <div className="space-y-2">
                        <h2 className="text-2xl font-semibold">{t('component_selection')}</h2>
                        <p className="text-gray-500">{t('selection_subtitle')}</p>
                    </div>

                    <div className="space-y-3">
                        {components.map((comp, idx) => (
                            <div
                                key={idx}
                                className="flex items-center p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-300 group"
                                style={{ animationDelay: `${idx * 100}ms` }}
                            >
                                <div className="w-12 h-12 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400 mr-4 group-hover:scale-110 transition-transform">
                                    <comp.icon className="w-6 h-6" />
                                </div>
                                <div className="flex-grow">
                                    <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wilder mb-0.5">{comp.type}</p>
                                    <p className="font-medium text-gray-900 dark:text-gray-100">{comp.name}</p>
                                </div>
                                <div className="font-bold text-gray-900 dark:text-white">
                                    ${comp.price}
                                </div>
                            </div>
                        ))}
                    </div>

                    <Card className="bg-green-50 dark:bg-green-900/10 border-green-100 dark:border-green-900/20">
                        <CardContent className="pt-6">
                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-sm text-green-700 dark:text-green-400 font-medium">
                                    <Check className="w-4 h-4 bg-green-200 dark:bg-green-800 rounded-full p-0.5" />
                                    <span>{t('ai_check_passed')}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-green-700 dark:text-green-400 font-medium">
                                    <Check className="w-4 h-4 bg-green-200 dark:bg-green-800 rounded-full p-0.5" />
                                    <span>{t('bottleneck_none')}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
