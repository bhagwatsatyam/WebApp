import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { userApi } from '../services/api';
import ProgressUpdateModal from '../components/ProgressUpdateModal';
import { BookOpen, Play, Clock, CheckCircle, TrendingUp, Award, Edit3 } from 'lucide-react';

interface Course {
  id: string;
  title: string;
  description: string;
  instructorInfo: string;
  duration: number;
  categories: string[];
  level: string;
  videoUrl?: string;
}

interface CourseProgress {
  id: string;
  userId: string;
  courseId: string;
  progressPercentage: number;
  completedLessons: string[];
  lastAccessed: string;
  completedAt?: string;
  isCompleted: boolean;
}

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [progress, setProgress] = useState<CourseProgress[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState<{ id: string; title: string } | null>(null);
  const [isProgressModalOpen, setIsProgressModalOpen] = useState(false);

  useEffect(() => {
    fetchEnrolledCourses();
    fetchProgress();
  }, []);

  const fetchEnrolledCourses = async () => {
    try {
      setIsLoading(true);
      const response = await userApi.getDashboard();
      setCourses(response.data);
    } catch (error) {
      console.error('Error fetching enrolled courses:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchProgress = async () => {
    try {
      const response = await userApi.getProgress();
      setProgress(response.data);
    } catch (error) {
      console.error('Error fetching progress:', error);
    }
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const getCourseProgress = (courseId: string) => {
    return progress.find(p => p.courseId === courseId);
  };

  const completedCourses = progress.filter(p => p.isCompleted).length;
  const inProgressCourses = progress.filter(p => !p.isCompleted).length;

  const handleUpdateProgress = (courseId: string, courseTitle: string) => {
    setSelectedCourse({ id: courseId, title: courseTitle });
    setIsProgressModalOpen(true);
  };

  const handleProgressUpdated = () => {
    fetchProgress();
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Please log in to view your dashboard</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {user.name}!</h1>
          <p className="text-gray-600">Continue your learning journey</p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="card p-6 animate-pulse">
                <div className="h-48 bg-gray-200 rounded-lg mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        ) : courses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => {
              const courseProgress = getCourseProgress(course.id);
              return (
                <div key={course.id} className="card p-6 hover:shadow-lg transition-shadow">
                  <div className="relative mb-4">
                    {course.videoUrl ? (
                      <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
                        <Play className="h-12 w-12 text-primary-600" />
                      </div>
                    ) : (
                      <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
                        <BookOpen className="h-12 w-12 text-gray-400" />
                      </div>
                    )}
                    <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded text-xs">
                      Enrolled
                    </div>
                    {courseProgress && (
                      <div className="absolute bottom-2 left-2 right-2">
                        <div className="bg-white bg-opacity-90 rounded-lg p-2">
                          <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                            <span>Progress</span>
                            <span>{courseProgress.progressPercentage}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${courseProgress.progressPercentage}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
                  {course.title}
                </h3>
                
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {course.description}
                </p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{formatDuration(course.duration)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span>{course.level}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {course.categories.slice(0, 2).map((category) => (
                    <span
                      key={category}
                      className="px-2 py-1 bg-primary-100 text-primary-800 text-xs rounded-full"
                    >
                      {category}
                    </span>
                  ))}
                </div>
                
                <div className="space-y-3">
                  <div className="flex space-x-2">
                    <button className="btn-primary flex-1">
                      {courseProgress?.isCompleted ? 'Review Course' : 'Continue Learning'}
                    </button>
                    <button
                      onClick={() => handleUpdateProgress(course.id, course.title)}
                      className="px-3 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg transition-colors"
                      title="Update Progress"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    {courseProgress?.isCompleted ? (
                      <>
                        <Award className="h-4 w-4 text-yellow-500" />
                        <span>Completed</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Enrolled</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No enrolled courses yet</h3>
            <p className="text-gray-600 mb-6">Start your learning journey by enrolling in a course</p>
            <a
              href="/"
              className="btn-primary"
            >
              Browse Courses
            </a>
          </div>
        )}

        {/* Learning Stats */}
        {courses.length > 0 && (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="card p-6 text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">{courses.length}</div>
              <div className="text-gray-600">Enrolled Courses</div>
            </div>
            <div className="card p-6 text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">{completedCourses}</div>
              <div className="text-gray-600">Completed Courses</div>
            </div>
            <div className="card p-6 text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">{inProgressCourses}</div>
              <div className="text-gray-600">In Progress</div>
            </div>
            <div className="card p-6 text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">
                {Math.round(courses.reduce((total, course) => total + course.duration, 0) / 60)}
              </div>
              <div className="text-gray-600">Total Hours</div>
            </div>
          </div>
        )}

        {/* Progress Update Modal */}
        {selectedCourse && (
          <ProgressUpdateModal
            courseId={selectedCourse.id}
            courseTitle={selectedCourse.title}
            isOpen={isProgressModalOpen}
            onClose={() => {
              setIsProgressModalOpen(false);
              setSelectedCourse(null);
            }}
            onProgressUpdated={handleProgressUpdated}
          />
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
