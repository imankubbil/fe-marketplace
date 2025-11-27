'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useAuth } from '@/contexts/AuthContext';
import { cartAPI, orderAPI } from '@/lib/api';

export default function CartPage() {
  const { user, cart, refreshCart } = useAuth();
  const [loading, setLoading] = useState(false);
  const [selectedItems, setSelectedItems] = useState<number[]>([]);
  const [message, setMessage] = useState('');
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  const handleQuantityChange = async (cartItemId: number, newQuantity: number) => {
    if (newQuantity < 1) return;

    try {
      await cartAPI.updateCartItem(cartItemId, newQuantity);
      await refreshCart();
    } catch (error: any) {
      setMessage(error.message || 'Failed to update quantity');
    }
  };

  const handleRemoveItem = async (cartItemId: number) => {
    try {
      await cartAPI.removeFromCart(cartItemId);
      await refreshCart();
      setMessage('Item removed from cart');
      setTimeout(() => setMessage(''), 2000);
    } catch (error: any) {
      setMessage(error.message || 'Failed to remove item');
    }
  };

  const handleCheckout = async () => {
    setLoading(true);
    setMessage('');

    try {
      const itemsToCheckout = selectedItems.length > 0 ? selectedItems : undefined;
      await orderAPI.checkout(itemsToCheckout);
      await refreshCart();
      setMessage('Order placed successfully!');
      setTimeout(() => {
        router.push('/orders');
      }, 1500);
    } catch (error: any) {
      setMessage(error.message || 'Checkout failed');
    } finally {
      setLoading(false);
    }
  };

  const toggleItemSelection = (cartItemId: number) => {
    setSelectedItems((prev) =>
      prev.includes(cartItemId)
        ? prev.filter((id) => id !== cartItemId)
        : [...prev, cartItemId]
    );
  };

  const selectAll = () => {
    if (selectedItems.length === cart.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(cart.map((item) => item.id));
    }
  };

  const itemsToCheckout = selectedItems.length > 0 
    ? cart.filter(item => selectedItems.includes(item.id))
    : cart;

  const total = itemsToCheckout.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  if (!user) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
        Shopping Cart
      </h1>

      {message && (
        <div className={`mb-4 p-4 rounded ${
          message.includes('success') || message.includes('removed')
            ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'
            : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
        }`}>
          {message}
        </div>
      )}

      {cart.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
            Your cart is empty
          </p>
          <button
            onClick={() => router.push('/')}
            className="btn-primary"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.length > 1 && (
              <div className="flex items-center mb-4">
                <input
                  type="checkbox"
                  checked={selectedItems.length === cart.length}
                  onChange={selectAll}
                  className="w-4 h-4 text-primary-600"
                />
                <label className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                  Select All ({selectedItems.length > 0 ? `${selectedItems.length} selected` : ''})
                </label>
              </div>
            )}

            {cart.map((item) => (
              <div key={item.id} className="card p-4">
                <div className="flex gap-4">
                  {cart.length > 1 && (
                    <input
                      type="checkbox"
                      checked={selectedItems.includes(item.id)}
                      onChange={() => toggleItemSelection(item.id)}
                      className="w-4 h-4 text-primary-600 mt-2"
                    />
                  )}
                  
                  <div className="relative h-24 w-24 flex-shrink-0">
                    <Image
                      src={item.product.image_url || '/placeholder.jpg'}
                      alt={item.product.name}
                      fill
                      className="object-cover rounded"
                    />
                  </div>

                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {item.product.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      ${item.product.price.toFixed(2)}
                    </p>

                    <div className="flex items-center gap-4 mt-2">
                      <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded">
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          className="px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-700"
                        >
                          -
                        </button>
                        <span className="px-4 py-1">{item.quantity}</span>
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          className="px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-700"
                          disabled={item.quantity >= item.product.stock}
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => handleRemoveItem(item.id)}
                        className="text-red-600 hover:text-red-700 text-sm"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-bold text-gray-900 dark:text-white">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Order Summary
              </h2>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Items ({itemsToCheckout.length})</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
              </div>

              <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mb-6">
                <div className="flex justify-between text-lg font-bold text-gray-900 dark:text-white">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              {selectedItems.length > 0 && selectedItems.length < cart.length && (
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Checking out {selectedItems.length} of {cart.length} item{cart.length > 1 ? 's' : ''}
                </p>
              )}

              <button
                onClick={handleCheckout}
                disabled={loading || cart.length === 0}
                className="w-full btn-primary"
              >
                {loading ? 'Processing...' : 'Proceed to Checkout'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
