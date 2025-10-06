package com.ecommerce.courseplatform.service;

import com.ecommerce.courseplatform.model.Enrollment;
import com.ecommerce.courseplatform.model.User;
import com.ecommerce.courseplatform.repository.EnrollmentRepository;
import com.ecommerce.courseplatform.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EnrollmentService {

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @Autowired
    private UserRepository userRepository;

    public Enrollment enrollUser(String userId, String courseId) {
        if (enrollmentRepository.existsByUserIdAndCourseId(userId, courseId)) {
            throw new RuntimeException("User is already enrolled in this course");
        }

        Enrollment enrollment = new Enrollment(userId, courseId);
        Enrollment savedEnrollment = enrollmentRepository.save(enrollment);

        // Add course to user's enrolled courses
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.getEnrolledCourses().add(courseId);
        userRepository.save(user);

        return savedEnrollment;
    }

    public List<Enrollment> getUserEnrollments(String userId) {
        return enrollmentRepository.findByUserId(userId);
    }

    public List<Enrollment> getCourseEnrollments(String courseId) {
        return enrollmentRepository.findByCourseId(courseId);
    }

    public Optional<Enrollment> getEnrollment(String userId, String courseId) {
        return enrollmentRepository.findByUserIdAndCourseId(userId, courseId);
    }

    public void cancelEnrollment(String userId, String courseId) {
        Optional<Enrollment> enrollment = enrollmentRepository.findByUserIdAndCourseId(userId, courseId);
        if (enrollment.isPresent()) {
            enrollment.get().setStatus("Cancelled");
            enrollmentRepository.save(enrollment.get());

            // Remove course from user's enrolled courses
            User user = userRepository.findById(userId)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            user.getEnrolledCourses().remove(courseId);
            userRepository.save(user);
        }
    }
}
