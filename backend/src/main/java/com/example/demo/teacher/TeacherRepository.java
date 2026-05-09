package com.example.demo.teacher;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TeacherRepository extends JpaRepository<Teacher, Long> {

    Optional<Teacher> findByEmail(String email);

    // find all teachers in a department
    List<Teacher> findByDepartmentId(Long departmentId);

    // find by status
    List<Teacher> findByStatus(Teacher.TeacherStatus status);

    // find by department and status
    List<Teacher> findByDepartmentIdAndStatus(Long departmentId, Teacher.TeacherStatus status);

    // search by last name (case-insensitive)
    List<Teacher> findByLastNameContainingIgnoreCase(String lastName);

    boolean existsByEmail(String email);
}
