package com.ecommerce.courseplatform.service;

import com.ecommerce.courseplatform.model.Course;
import com.ecommerce.courseplatform.repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CourseService {

    @Autowired
    private CourseRepository courseRepository;

    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    public Optional<Course> getCourseById(String id) {
        return courseRepository.findById(id);
    }

    public List<Course> searchCourses(String searchTerm) {
        if (searchTerm == null || searchTerm.trim().isEmpty()) {
            return getAllCourses();
        }
        return courseRepository.findByTextSearch(searchTerm);
    }

    public List<Course> getCoursesByCategory(String category) {
        return courseRepository.findByCategoriesContaining(category);
    }

    public List<Course> getCoursesByLevel(String level) {
        return courseRepository.findByLevel(level);
    }

    public Course createCourse(Course course) {
        return courseRepository.save(course);
    }

    public Course updateCourse(String id, Course courseDetails) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found with id: " + id));
        
        course.setTitle(courseDetails.getTitle());
        course.setDescription(courseDetails.getDescription());
        course.setInstructorInfo(courseDetails.getInstructorInfo());
        course.setDuration(courseDetails.getDuration());
        course.setCategories(courseDetails.getCategories());
        course.setPrerequisites(courseDetails.getPrerequisites());
        course.setVideoUrl(courseDetails.getVideoUrl());
        course.setPrice(courseDetails.getPrice());
        course.setLevel(courseDetails.getLevel());
        
        return courseRepository.save(course);
    }

    public void deleteCourse(String id) {
        courseRepository.deleteById(id);
    }
}
