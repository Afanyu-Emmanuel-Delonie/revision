package com.example.demo.enrollment;

import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {

    List<Enrollment> findByStudentId(Long studentId);

    List<Enrollment> findByCourseId(Long courseId);

    Optional<Enrollment> findByStudentIdAndCourseId(Long studentId, Long courseId);

    List<Enrollment> findByStatus(Enrollment.EnrollmentStatus status);

    List<Enrollment> findByStudentIdAndStatus(Long studentId, Enrollment.EnrollmentStatus status);

    List<Enrollment> findByCourseIdAndStatus(Long courseId, Enrollment.EnrollmentStatus status);

    // find enrollments within a date range
    List<Enrollment> findByEnrolledAtBetween(LocalDate from, LocalDate to);

    // find enrollments with grade above a threshold
    List<Enrollment> findByGradeGreaterThanEqual(Double grade);

    boolean existsByStudentIdAndCourseId(Long studentId, Long courseId);
}
