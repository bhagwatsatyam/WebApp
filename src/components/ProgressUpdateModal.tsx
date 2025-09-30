import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { userApi } from '../services/api';
import { X, TrendingUp } from 'lucide-react';

interface ProgressUpdateModalProps {
  courseId: string;
  courseTitle: string;
  isOpen: boolean;
  onClose: () => void;
  onProgressUpdated: () => void;
}

const ProgressUpdateModal: React.FC<ProgressUpdateModalProps> = ({
  courseId,
  courseTitle,
  isOpen,
  onClose,
  onProgressUpdated,
}) => {
  const { user } = useAuth();
  const [progress, setProgress] = useState(0);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleUpdateProgress = async () => {
    if (!user) return;

    try {
      setIsUpdating(true);
      await userApi.updateProgress(courseId, progress);
      onProgressUpdated();
      onClose();
    } catch (error) {
      console.error('Error updating progress:', error);
      alert('Error updating progress');
    } finally {
      setIsUpdating(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Update Progress</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-2">Course: {courseTitle}</p>
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="h-4 w-4 text-primary-600" />
            <span className="text-sm font-medium">Progress: {progress}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={(e) => setProgress(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
        </div>

        <div className="flex space-x-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleUpdateProgress}
            disabled={isUpdating}
            className="flex-1 btn-primary disabled:opacity-50"
          >
            {isUpdating ? 'Updating...' : 'Update Progress'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProgressUpdateModal;
