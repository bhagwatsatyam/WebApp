package com.ecommerce.courseplatform.repository;

import com.ecommerce.courseplatform.model.CourseProgress;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CourseProgressRepository extends MongoRepository<CourseProgress, String> {
    List<CourseProgress> findByUserId(String userId);
    Optional<CourseProgress> findByUserIdAndCourseId(String userId, String courseId);
    List<CourseProgress> findByUserIdAndIsCompleted(String userId, boolean isCompleted);
}
