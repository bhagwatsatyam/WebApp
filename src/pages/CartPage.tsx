import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { userApi } from '../services/api';
import { ShoppingCart, Trash2, ArrowLeft, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Course {
  id: string;
  title: string;
  description: string;
  instructorInfo: string;
  duration: number;
  categories: string[];
  level: string;
  price: number;
  videoUrl?: string;
}

const CartPage: React.FC = () => {
  const { user } = useAuth();
  const { cartItems, removeFromCart, isLoading } = useCart();
  const [isRemoving, setIsRemoving] = useState<string | null>(null);

  const handleRemoveFromCart = async (courseId: string) => {
    try {
      setIsRemoving(courseId);
      await removeFromCart(courseId);
    } catch (error) {
      console.error('Error removing from cart:', error);
    } finally {
      setIsRemoving(null);
    }
  };

  const totalPrice = cartItems.reduce((sum, course) => sum + course.price, 0);
  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Please log in to view your cart</h1>
          <Link to="/login" className="btn-primary">
            Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            to="/"
            className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 mb-4 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Courses</span>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Shopping Cart</h1>
          <p className="text-gray-600">Review your selected courses</p>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading cart...</p>
          </div>
        ) : cartItems.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="space-y-4">
                {cartItems.map((course) => (
                  <div key={course.id} className="card p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                        <ShoppingCart className="h-8 w-8 text-gray-400" />
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                          {course.title}
                        </h3>
                        <p className="text-gray-600 mb-2 line-clamp-2">
                          {course.description}
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                          <span>{formatDuration(course.duration)}</span>
                          <span>{course.level}</span>
                          <span>by {course.instructorInfo}</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {course.categories.slice(0, 3).map((category) => (
                            <span
                              key={category}
                              className="px-2 py-1 bg-primary-100 text-primary-800 text-xs rounded-full"
                            >
                              {category}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary-600 mb-2">
                          ${course.price}
                        </div>
                        <button
                          onClick={() => handleRemoveFromCart(course.id)}
                          disabled={isRemoving === course.id}
                          className="text-red-600 hover:text-red-800 transition-colors disabled:opacity-50"
                        >
                          {isRemoving === course.id ? (
                            <div className="flex items-center space-x-1">
                              <div className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></div>
                              <span className="text-sm">Removing...</span>
                            </div>
                          ) : (
                            <div className="flex items-center space-x-1">
                              <Trash2 className="h-4 w-4" />
                              <span className="text-sm">Remove</span>
                            </div>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="card p-6 sticky top-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Order Summary</h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal ({cartItems.length} courses)</span>
                    <span className="font-medium">${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tax</span>
                    <span className="font-medium">$0.00</span>
                  </div>
                  <div className="border-t border-gray-200 pt-3">
                    <div className="flex justify-between text-lg font-semibold">
                      <span>Total</span>
                      <span className="text-primary-600">${totalPrice.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <Link to="/checkout" className="btn-primary w-full mb-4 block text-center">
                  <div className="flex items-center justify-center space-x-2">
                    <CreditCard className="h-5 w-5" />
                    <span>Proceed to Checkout</span>
                  </div>
                </Link>

                <p className="text-xs text-gray-500 text-center">
                  Secure checkout with SSL encryption
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <ShoppingCart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Your cart is empty</h3>
            <p className="text-gray-600 mb-6">Add some courses to get started</p>
            <Link to="/" className="btn-primary">
              Browse Courses
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
