package com.ecommerce.courseplatform.service;

import com.ecommerce.courseplatform.model.Cart;
import com.ecommerce.courseplatform.model.Course;
import com.ecommerce.courseplatform.repository.CartRepository;
import com.ecommerce.courseplatform.repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CartService {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private CourseRepository courseRepository;

    public Cart addToCart(String userId, String courseId) {
        // Check if course exists
        if (!courseRepository.existsById(courseId)) {
            throw new RuntimeException("Course not found");
        }

        // Get or create cart for user
        Cart cart = cartRepository.findByUserId(userId)
                .orElse(new Cart(userId));

        // Add course to cart if not already present
        if (!cart.getCourseIds().contains(courseId)) {
            cart.getCourseIds().add(courseId);
            cart.setUpdatedAt(java.time.LocalDateTime.now());
            cart = cartRepository.save(cart);
        }

        return cart;
    }

    public Cart removeFromCart(String userId, String courseId) {
        Cart cart = cartRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Cart not found"));

        cart.getCourseIds().remove(courseId);
        cart.setUpdatedAt(java.time.LocalDateTime.now());
        return cartRepository.save(cart);
    }

    public Cart getUserCart(String userId) {
        return cartRepository.findByUserId(userId)
                .orElse(new Cart(userId));
    }

    public List<Course> getCartCourses(String userId) {
        Cart cart = cartRepository.findByUserId(userId)
                .orElse(new Cart(userId));

        return courseRepository.findAllById(cart.getCourseIds());
    }

    public void clearCart(String userId) {
        Cart cart = cartRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Cart not found"));

        cart.getCourseIds().clear();
        cart.setUpdatedAt(java.time.LocalDateTime.now());
        cartRepository.save(cart);
    }
}
