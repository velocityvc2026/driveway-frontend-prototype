import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { GST_RATE, FREE_DELIVERY_THRESHOLD, CURRENCY } from '../utils/constants';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

const Cart = () => {
  const { items, totalPrice, removeFromCart, updateQuantity, clearCart } = useCart();
  const navigate = useNavigate();
  const [couponCode, setCouponCode] = useState('');

  const tax = Math.round(totalPrice * GST_RATE);
  const deliveryCharge = totalPrice >= FREE_DELIVERY_THRESHOLD ? 0 : 50;
  const finalTotal = totalPrice + tax + deliveryCharge;

  const handleCoupon = () => {
    // Mock coupon validation
    if (couponCode.toLowerCase() === 'save10') {
      alert('Coupon applied! 10% discount');
    } else {
      alert('Invalid coupon code');
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center py-12">
            <ShoppingBag className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Your cart is empty
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              Add some products to your cart to get started!
            </p>
            <Link to="/shop">
              <Button>Continue Shopping</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
          Shopping Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <Card key={item.id} className="flex flex-col sm:flex-row gap-4">
                {/* Product Image */}
                <div className="sm:w-24 sm:h-24 bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Product Details */}
                <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                      {item.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      {item.description}
                    </p>
                    <p className="text-lg font-bold text-primary-600">
                      {CURRENCY}{item.price}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    {/* Quantity Controls */}
                    <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="px-4 py-2 font-semibold text-gray-900 dark:text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Subtotal */}
                    <div className="text-right min-w-fit">
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                        Subtotal
                      </p>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">
                        {CURRENCY}{item.price * item.quantity}
                      </p>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-red-600 hover:bg-red-100 dark:hover:bg-red-900 rounded-lg transition-colors"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Cart Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-20 space-y-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Order Summary
              </h3>

              {/* Coupon */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Coupon Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Enter coupon code"
                    className="input flex-1 text-sm"
                  />
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleCoupon}
                    disabled={!couponCode}
                  >
                    Apply
                  </Button>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Try code: SAVE10
                </p>
              </div>

              {/* Pricing Breakdown */}
              <div className="border-t border-gray-200 dark:border-gray-700 pt-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {CURRENCY}{totalPrice}
                  </span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    GST (18%)
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {CURRENCY}{tax}
                  </span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Delivery</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {deliveryCharge === 0 ? (
                      <span className="text-green-600 font-semibold">Free</span>
                    ) : (
                      `${CURRENCY}${deliveryCharge}`
                    )}
                  </span>
                </div>

                {totalPrice < FREE_DELIVERY_THRESHOLD && (
                  <p className="text-xs text-gray-500 bg-yellow-50 dark:bg-yellow-900 p-2 rounded">
                    Free delivery on orders above {CURRENCY}{FREE_DELIVERY_THRESHOLD}
                  </p>
                )}
              </div>

              {/* Total */}
              <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-bold text-gray-900 dark:text-white">
                    Total
                  </span>
                  <span className="text-2xl font-bold text-primary-600">
                    {CURRENCY}{finalTotal}
                  </span>
                </div>

                <Button
                  onClick={() => navigate('/shop')}
                  className="w-full mb-2"
                >
                  Proceed to Checkout
                </Button>

                <Button
                  variant="ghost"
                  onClick={() => navigate('/shop')}
                  className="w-full"
                >
                  Continue Shopping
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearCart}
                  className="w-full mt-2"
                >
                  Clear Cart
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;