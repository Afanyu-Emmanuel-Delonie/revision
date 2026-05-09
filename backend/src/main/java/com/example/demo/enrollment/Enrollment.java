package com.example.demo.enrollment;

import com.example.demo.course.Course;
import com.example.demo.student.Student;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;

@Entity
@Data
public class Enrollment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDate enrolledAt;
    private Double grade; // null until graded

    @Enumerated(EnumType.STRING)
    private EnrollmentStatus status; // ENROLLED, PASSED, FAILED, DROPPED

    // ManyToOne: many enrollments belong to one student
    @ManyToOne
    @JoinColumn(name = "student_id")
    @JsonIgnoreProperties({"enrollments", "profile"})
    private Student student;

    // ManyToOne: many enrollments belong to one course
    @ManyToOne
    @JoinColumn(name = "course_id")
    @JsonIgnoreProperties("enrollments")
    private Course course;

    public enum EnrollmentStatus {
        ENROLLED, PASSED, FAILED, DROPPED
    }
}
