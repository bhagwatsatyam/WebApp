import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { courseApi, userApi } from '../services/api';
import { Clock, Users, Star, Play, CheckCircle, ArrowLeft, ShoppingCart, Check } from 'lucide-react';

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
  prerequisites: string[];
}

const CourseDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { addToCart, cartItems } = useCart();
  const navigate = useNavigate();
  const [course, setCourse] = useState<Course | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    if (id) {
      fetchCourse();
    }
  }, [id]);

  const fetchCourse = async () => {
    try {
      setIsLoading(true);
      const response = await courseApi.getById(id!);
      setCourse(response.data);
    } catch (error) {
      console.error('Error fetching course:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEnroll = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      setIsEnrolling(true);
      await userApi.enroll(course!.id);
      navigate('/dashboard');
    } catch (error) {
      console.error('Error enrolling in course:', error);
    } finally {
      setIsEnrolling(false);
    }
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (!course) return;

    try {
      setAddingToCart(true);
      await addToCart(course.id);
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Error adding course to cart');
    } finally {
      setAddingToCart(false);
    }
  };

  const isInCart = () => {
    return course ? cartItems.some(item => item.id === course.id) : false;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="h-64 bg-gray-200 rounded mb-6"></div>
            <div className="h-4 bg-gray-200 rounded mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Course not found</h1>
          <button
            onClick={() => navigate('/')}
            className="btn-primary"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 mb-6 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to Courses</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="card p-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{course.title}</h1>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {course.categories.map((category) => (
                  <span
                    key={category}
                    className="px-3 py-1 bg-primary-100 text-primary-800 text-sm rounded-full"
                  >
                    {category}
                  </span>
                ))}
              </div>

              <div className="aspect-video bg-gray-200 rounded-lg mb-6 flex items-center justify-center">
                {course.videoUrl ? (
                  <Play className="h-16 w-16 text-primary-600" />
                ) : (
                  <div className="text-center">
                    <Play className="h-16 w-16 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">Video content available after enrollment</p>
                  </div>
                )}
              </div>

              <div className="prose max-w-none">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">About this course</h2>
                <p className="text-gray-700 mb-6">{course.description}</p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">What you'll learn</h3>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Master the fundamentals</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Build real-world projects</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Get hands-on experience</span>
                  </li>
                </ul>

                {course.prerequisites.length > 0 && (
                  <>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Prerequisites</h3>
                    <ul className="list-disc list-inside space-y-1 mb-6">
                      {course.prerequisites.map((prereq, index) => (
                        <li key={index} className="text-gray-700">{prereq}</li>
                      ))}
                    </ul>
                  </>
                )}

                <h3 className="text-xl font-semibold text-gray-900 mb-3">Instructor</h3>
                <p className="text-gray-700">{course.instructorInfo}</p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-8">
              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-primary-600 mb-2">
                  ${course.price}
                </div>
                <div className="text-gray-600">One-time payment</div>
              </div>

              <button
                onClick={handleEnroll}
                disabled={isEnrolling}
                className="btn-primary w-full mb-4 disabled:opacity-50"
              >
                {isEnrolling ? 'Enrolling...' : 'Enroll Now'}
              </button>

              {user && (
                <button
                  onClick={handleAddToCart}
                  disabled={addingToCart || isInCart()}
                  className={`w-full mb-4 py-2 px-4 rounded-lg font-medium transition-colors ${
                    isInCart()
                      ? 'bg-green-100 text-green-800 cursor-not-allowed'
                      : addingToCart
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                  }`}
                >
                  {isInCart() ? (
                    <div className="flex items-center justify-center space-x-1">
                      <Check className="h-4 w-4" />
                      <span>In Cart</span>
                    </div>
                  ) : addingToCart ? (
                    'Adding...'
                  ) : (
                    <div className="flex items-center justify-center space-x-1">
                      <ShoppingCart className="h-4 w-4" />
                      <span>Add to Cart</span>
                    </div>
                  )}
                </button>
              )}

              <div className="space-y-4 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4" />
                  <span>{formatDuration(course.duration)} of content</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4" />
                  <span>{course.level} level</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="h-4 w-4" />
                  <span>4.8 rating (1,234 reviews)</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-2">What's included:</h4>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>• Lifetime access</li>
                  <li>• Certificate of completion</li>
                  <li>• Downloadable resources</li>
                  <li>• Mobile and desktop access</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailsPage;
