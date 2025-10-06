package com.ecommerce.courseplatform.repository;

import com.ecommerce.courseplatform.model.Course;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CourseRepository extends MongoRepository<Course, String> {
    @Query("{'title': {$regex: ?0, $options: 'i'}}")
    List<Course> findByTitleContainingIgnoreCase(String title);

    @Query("{'categories': {$in: [?0]}}")
    List<Course> findByCategoriesContaining(String category);

    @Query("{'level': ?0}")
    List<Course> findByLevel(String level);

    @Query("{'$text': {'$search': ?0}}")
    List<Course> findByTextSearch(String searchText);
}
