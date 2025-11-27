'use client';

import Image from 'next/image';
import { Product } from '@/types';
import { useAuth } from '@/contexts/AuthContext';
import { cartAPI } from '@/lib/api';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { user, refreshCart } = useAuth();
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState('');

  const handleAddToCart = async () => {
    if (!user) {
      setMessage('Please login to add items to cart');
      return;
    }

    setAdding(true);
    setMessage('');

    try {
      await cartAPI.addToCart(product.id, 1);
      await refreshCart();
      setMessage('Added to cart!');
      setTimeout(() => setMessage(''), 2000);
    } catch (error: any) {
      setMessage(error.message || 'Failed to add to cart');
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="card group">
      <div className="relative h-64 bg-gray-200 dark:bg-gray-700 overflow-hidden">
        <Image
          src={product.image_url || '/placeholder.jpg'}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.stock < 10 && product.stock > 0 && (
          <div className="absolute top-2 right-2 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded">
            Only {product.stock} left
          </div>
        )}
        {product.stock === 0 && (
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
            Out of Stock
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-2">
            {product.name}
          </h3>
        </div>

        <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
            {product.category}
          </span>
          <span className="text-2xl font-bold text-primary-600">
            ${product.price}
          </span>
        </div>

        <button
          onClick={handleAddToCart}
          disabled={adding || product.stock === 0}
          className={`w-full ${
            product.stock === 0
              ? 'bg-gray-300 dark:bg-gray-700 cursor-not-allowed'
              : 'btn-primary'
          } ${adding ? 'opacity-50' : ''}`}
        >
          {adding ? 'Adding...' : product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>

        {message && (
          <p className={`text-sm text-center mt-2 ${
            message.includes('Failed') || message.includes('login') 
              ? 'text-red-600' 
              : 'text-green-600'
          }`}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
