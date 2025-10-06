package com.ecommerce.courseplatform.config;

import com.ecommerce.courseplatform.model.Course;
import com.ecommerce.courseplatform.repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
class DataInitializer implements CommandLineRunner {

    @Autowired
    private CourseRepository courseRepository;

    @Override
    public void run(String... args) throws Exception {
        if (courseRepository.count() == 0) {
            initializeSampleData();
        }
    }

    private void initializeSampleData() {
        List<Course> sampleCourses = Arrays.asList(
                createCourse(
                        "Complete Web Development Bootcamp",
                        "Learn full-stack web development with HTML, CSS, JavaScript, React, Node.js, and MongoDB. Build real-world projects and get job-ready skills.",
                        "John Smith - Senior Full-Stack Developer with 10+ years experience",
                        1800,
                        Arrays.asList("Programming", "Web Development"),
                        Arrays.asList("Basic computer skills", "No programming experience required"),
                        99.99,
                        "Beginner",
                        "https://res.cloudinary.com/dzatzwobw/image/upload/v1759222240/pexels-markusspiske-177598_m3vtef.jpg"
                ),
                createCourse(
                        "Advanced React and Redux",
                        "Master React hooks, Redux state management, testing, and performance optimization. Build scalable applications with modern React patterns.",
                        "Sarah Johnson - React Expert and Tech Lead at Google",
                        1200,
                        Arrays.asList("Programming", "Web Development", "Frontend"),
                        Arrays.asList("Basic JavaScript knowledge", "HTML/CSS fundamentals"),
                        149.99,
                        "Intermediate",
                        "https://res.cloudinary.com/your-cloud/video/upload/v1234567890/react-redux-advanced.mp4"
                ),
                createCourse(
                        "Data Science with Python",
                        "Learn data analysis, machine learning, and visualization using Python, Pandas, NumPy, and Scikit-learn. Work with real datasets.",
                        "Dr. Michael Chen - Data Scientist at Microsoft",
                        2400,
                        Arrays.asList("Data Science", "Programming", "Machine Learning"),
                        Arrays.asList("Basic Python knowledge", "High school mathematics"),
                        199.99,
                        "Intermediate",
                        "https://res.cloudinary.com/your-cloud/video/upload/v1234567890/data-science-python.mp4"
                ),
                createCourse(
                        "UI/UX Design Fundamentals",
                        "Master user interface and user experience design principles. Learn Figma, prototyping, user research, and design systems.",
                        "Emma Wilson - Senior UX Designer at Apple",
                        900,
                        Arrays.asList("Design", "UI/UX", "Creative"),
                        Arrays.asList("No prior experience required", "Creative mindset helpful"),
                        79.99,
                        "Beginner",
                        "https://res.cloudinary.com/your-cloud/video/upload/v1234567890/ui-ux-design.mp4"
                ),
                createCourse(
                        "Digital Marketing Masterclass",
                        "Learn SEO, social media marketing, email campaigns, Google Ads, and analytics. Build and execute complete marketing strategies.",
                        "David Rodriguez - Marketing Director at HubSpot",
                        1500,
                        Arrays.asList("Marketing", "Business", "Digital"),
                        Arrays.asList("Basic business knowledge", "No marketing experience required"),
                        129.99,
                        "Beginner",
                        "https://res.cloudinary.com/your-cloud/video/upload/v1234567890/digital-marketing.mp4"
                ),
                createCourse(
                        "Machine Learning with TensorFlow",
                        "Deep dive into machine learning algorithms, neural networks, and TensorFlow. Build AI models for real-world applications.",
                        "Dr. Lisa Zhang - AI Research Scientist at OpenAI",
                        3000,
                        Arrays.asList("Machine Learning", "AI", "Programming"),
                        Arrays.asList("Advanced Python knowledge", "Linear algebra", "Statistics"),
                        299.99,
                        "Advanced",
                        "https://res.cloudinary.com/your-cloud/video/upload/v1234567890/ml-tensorflow.mp4"
                )
        );

        courseRepository.saveAll(sampleCourses);
        System.out.println("Sample courses initialized successfully!");
    }

    private Course createCourse(String title, String description, String instructorInfo,
                                int duration, List<String> categories, List<String> prerequisites,
                                double price, String level, String videoUrl) {
        Course course = new Course();
        course.setTitle(title);
        course.setDescription(description);
        course.setInstructorInfo(instructorInfo);
        course.setDuration(duration);
        course.setCategories(categories);
        course.setPrerequisites(prerequisites);
        course.setPrice(price);
        course.setLevel(level);
        course.setVideoUrl(videoUrl);
        return course;
    }
}
