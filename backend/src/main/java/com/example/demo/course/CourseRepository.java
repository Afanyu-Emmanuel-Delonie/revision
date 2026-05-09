package com.example.demo.course;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CourseRepository extends JpaRepository<Course, Long> {

    Optional<Course> findByCode(String code);

    List<Course> findByStatus(Course.CourseStatus status);

    List<Course> findByDepartmentId(Long departmentId);

    List<Course> findByTeacherId(Long teacherId);

    List<Course> findByDepartmentIdAndStatus(Long departmentId, Course.CourseStatus status);

    // find courses with credits >= given value
    List<Course> findByCreditsGreaterThanEqual(int credits);

    List<Course> findByTitleContainingIgnoreCase(String title);

    boolean existsByCode(String code);
}
