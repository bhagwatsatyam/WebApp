package com.ecommerce.courseplatform.controller;

import com.ecommerce.courseplatform.model.Course;
import com.ecommerce.courseplatform.model.CourseProgress;
import com.ecommerce.courseplatform.model.Enrollment;
import com.ecommerce.courseplatform.model.User;
import com.ecommerce.courseplatform.repository.UserRepository;
import com.ecommerce.courseplatform.service.CartService;
import com.ecommerce.courseplatform.service.CourseProgressService;
import com.ecommerce.courseplatform.service.CourseService;
import com.ecommerce.courseplatform.service.EnrollmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/user")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CourseService courseService;

    @Autowired
    private EnrollmentService enrollmentService;

    @Autowired
    private CartService cartService;

    @Autowired
    private CourseProgressService courseProgressService;

    @GetMapping("/dashboard")
    public ResponseEntity<?> getDashboard() {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String userEmail = authentication.getName();

            User user = userRepository.findByEmail(userEmail)
                    .orElseThrow(() -> new RuntimeException("User not found"));

            List<String> enrolledCourseIds = user.getEnrolledCourses();
            List<Course> enrolledCourses = courseService.getAllCourses().stream()
                    .filter(course -> enrolledCourseIds.contains(course.getId()))
                    .toList();

            return ResponseEntity.ok(enrolledCourses);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error retrieving dashboard: " + e.getMessage());
        }
    }

    @PostMapping("/enroll/{courseId}")
    public ResponseEntity<?> enrollInCourse(@PathVariable String courseId) {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String userEmail = authentication.getName();

            User user = userRepository.findByEmail(userEmail)
                    .orElseThrow(() -> new RuntimeException("User not found"));

            Enrollment enrollment = enrollmentService.enrollUser(user.getId(), courseId);
            return ResponseEntity.ok(enrollment);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error enrolling in course: " + e.getMessage());
        }
    }

    @GetMapping("/profile")
    public ResponseEntity<?> getUserProfile() {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String userEmail = authentication.getName();

            User user = userRepository.findByEmail(userEmail)
                    .orElseThrow(() -> new RuntimeException("User not found"));

            return ResponseEntity.ok(user);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error retrieving profile: " + e.getMessage());
        }
    }

    @GetMapping("/cart")
    public ResponseEntity<?> getCart() {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String userEmail = authentication.getName();

            User user = userRepository.findByEmail(userEmail)
                    .orElseThrow(() -> new RuntimeException("User not found"));

            List<Course> cartCourses = cartService.getCartCourses(user.getId());
            return ResponseEntity.ok(cartCourses);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error retrieving cart: " + e.getMessage());
        }
    }

    @PostMapping("/cart/add/{courseId}")
    public ResponseEntity<?> addToCart(@PathVariable String courseId) {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String userEmail = authentication.getName();

            User user = userRepository.findByEmail(userEmail)
                    .orElseThrow(() -> new RuntimeException("User not found"));

            cartService.addToCart(user.getId(), courseId);
            return ResponseEntity.ok("Course added to cart successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error adding to cart: " + e.getMessage());
        }
    }

    @DeleteMapping("/cart/remove/{courseId}")
    public ResponseEntity<?> removeFromCart(@PathVariable String courseId) {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String userEmail = authentication.getName();

            User user = userRepository.findByEmail(userEmail)
                    .orElseThrow(() -> new RuntimeException("User not found"));

            cartService.removeFromCart(user.getId(), courseId);
            return ResponseEntity.ok("Course removed from cart successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error removing from cart: " + e.getMessage());
        }
    }

    @GetMapping("/progress")
    public ResponseEntity<?> getCourseProgress() {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String userEmail = authentication.getName();

            User user = userRepository.findByEmail(userEmail)
                    .orElseThrow(() -> new RuntimeException("User not found"));

            List<CourseProgress> progress = courseProgressService.getUserProgress(user.getId());
            return ResponseEntity.ok(progress);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error retrieving progress: " + e.getMessage());
        }
    }

    @PostMapping("/progress/update/{courseId}")
    public ResponseEntity<?> updateProgress(@PathVariable String courseId, @RequestParam int percentage) {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String userEmail = authentication.getName();

            User user = userRepository.findByEmail(userEmail)
                    .orElseThrow(() -> new RuntimeException("User not found"));

            CourseProgress progress = courseProgressService.updateProgress(user.getId(), courseId, percentage);
            return ResponseEntity.ok(progress);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error updating progress: " + e.getMessage());
        }
    }
}
