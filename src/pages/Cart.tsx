import { useCart } from '../context/CartContext';
import { Button } from '../components/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/Card';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Cart() {
    const { t } = useTranslation();
    const { items, removeItem, clearCart, totalPrice } = useCart();
    const navigate = useNavigate();

    if (items.length === 0) {
        return (
            <div className="text-center py-20">
                <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
                    <ShoppingBag className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-bold mb-2">{t('cart_empty_title')}</h2>
                <p className="text-gray-500 mb-8">{t('cart_empty_message')}</p>
                <Button onClick={() => navigate('/builder')}>{t('start_building')}</Button>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto py-10">
            <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Cart Items */}
                <div className="md:col-span-2 space-y-4">
                    {items.map((item) => (
                        <Card key={item.id} className="flex flex-row items-center p-4 gap-4">
                            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                                {/* Placeholder image logic based on type */}
                                <div className="text-xs font-bold text-gray-400">{item.type.substring(0, 3).toUpperCase()}</div>
                            </div>

                            <div className="flex-grow">
                                <h3 className="font-semibold text-lg">{item.name}</h3>
                                <p className="text-sm text-gray-500">{item.type}</p>
                            </div>

                            <div className="text-right">
                                <p className="font-bold mb-1">${item.price}</p>
                                <button
                                    onClick={() => removeItem(item.id)}
                                    className="text-red-500 hover:text-red-600 text-sm flex items-center gap-1 justify-end"
                                >
                                    <Trash2 className="w-4 h-4" /> Remove
                                </button>
                            </div>
                        </Card>
                    ))}

                    <div className="flex justify-end mt-4">
                        <Button variant="ghost" onClick={clearCart} className="text-red-500 hover:text-red-600 hover:bg-red-50">
                            Clear Cart
                        </Button>
                    </div>
                </div>

                {/* Order Summary */}
                <div>
                    <Card className="sticky top-24">
                        <CardHeader>
                            <CardTitle>Order Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                <span>Subtotal</span>
                                <span>${totalPrice}</span>
                            </div>
                            <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                <span>TaxEstimate</span>
                                <span>${(totalPrice * 0.08).toFixed(2)}</span>
                            </div>
                            <div className="border-t border-gray-200 dark:border-gray-700 pt-4 flex justify-between font-bold text-lg">
                                <span>Total</span>
                                <span>${(totalPrice * 1.08).toFixed(2)}</span>
                            </div>

                            <Button className="w-full mt-6" size="lg">
                                Checkout <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
