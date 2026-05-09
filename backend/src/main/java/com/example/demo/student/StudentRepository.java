package com.example.demo.student;

import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Long> {

    Optional<Student> findByEmail(String email);

    List<Student> findByStatus(Student.StudentStatus status);

    List<Student> findByLocationId(Long locationId);

    // find by status and location
    List<Student> findByStatusAndLocationId(Student.StudentStatus status, Long locationId);

    // search by last name
    List<Student> findByLastNameContainingIgnoreCase(String lastName);

    // students born after a date (age filter)
    List<Student> findByDateOfBirthAfter(LocalDate date);

    boolean existsByEmail(String email);
}
