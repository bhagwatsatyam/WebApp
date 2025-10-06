package com.ecommerce.courseplatform.service;

import com.ecommerce.courseplatform.model.CourseProgress;
import com.ecommerce.courseplatform.repository.CourseProgressRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class CourseProgressService {

    @Autowired
    private CourseProgressRepository courseProgressRepository;

    public CourseProgress getOrCreateProgress(String userId, String courseId) {
        return courseProgressRepository.findByUserIdAndCourseId(userId, courseId)
                .orElseGet(() -> {
                    CourseProgress progress = new CourseProgress(userId, courseId);
                    return courseProgressRepository.save(progress);
                });
    }

    public CourseProgress updateProgress(String userId, String courseId, int percentage) {
        CourseProgress progress = getOrCreateProgress(userId, courseId);
        progress.setProgressPercentage(Math.min(100, Math.max(0, percentage)));
        progress.setLastAccessed(LocalDateTime.now());

        if (percentage >= 100) {
            progress.setCompleted(true);
            progress.setCompletedAt(LocalDateTime.now());
        }

        return courseProgressRepository.save(progress);
    }

    public CourseProgress markLessonComplete(String userId, String courseId, String lessonId) {
        CourseProgress progress = getOrCreateProgress(userId, courseId);
        
        if (!progress.getCompletedLessons().contains(lessonId)) {
            progress.getCompletedLessons().add(lessonId);
            
            // Calculate progress percentage (assuming 10 lessons per course)
            int totalLessons = 10; // This could be dynamic based on course structure
            int completedLessons = progress.getCompletedLessons().size();
            int percentage = (completedLessons * 100) / totalLessons;
            
            progress.setProgressPercentage(percentage);
            progress.setLastAccessed(LocalDateTime.now());

            if (percentage >= 100) {
                progress.setCompleted(true);
                progress.setCompletedAt(LocalDateTime.now());
            }

            return courseProgressRepository.save(progress);
        }

        return progress;
    }

    public List<CourseProgress> getUserProgress(String userId) {
        return courseProgressRepository.findByUserId(userId);
    }

    public List<CourseProgress> getCompletedCourses(String userId) {
        return courseProgressRepository.findByUserIdAndIsCompleted(userId, true);
    }

    public List<CourseProgress> getInProgressCourses(String userId) {
        return courseProgressRepository.findByUserIdAndIsCompleted(userId, false);
    }
}
