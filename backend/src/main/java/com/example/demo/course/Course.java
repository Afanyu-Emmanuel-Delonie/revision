package com.example.demo.course;

import com.example.demo.department.Department;
import com.example.demo.enrollment.Enrollment;
import com.example.demo.teacher.Teacher;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Data;

import java.util.List;

@Entity
@Data
public class Course {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String code;   // e.g. "CS101"
    private int credits;

    @Enumerated(EnumType.STRING)
    private CourseStatus status; // ACTIVE, INACTIVE

    // ManyToOne: many courses belong to one department
    @ManyToOne
    @JoinColumn(name = "department_id")
    @JsonIgnoreProperties({"teachers", "courses"})
    private Department department;

    // ManyToOne: many courses taught by one teacher
    @ManyToOne
    @JoinColumn(name = "teacher_id")
    @JsonIgnoreProperties("courses")
    private Teacher teacher;

    // OneToMany to Enrollment (the ManyToMany bridge)
    @OneToMany(mappedBy = "course")
    @JsonIgnoreProperties("course")
    private List<Enrollment> enrollments;

    public enum CourseStatus {
        ACTIVE, INACTIVE
    }
}
