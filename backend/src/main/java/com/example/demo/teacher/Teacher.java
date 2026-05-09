package com.example.demo.teacher;

import com.example.demo.course.Course;
import com.example.demo.department.Department;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Data;

import java.util.List;

@Entity
@Data
public class Teacher {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String firstName;
    private String lastName;
    private String email;

    @Enumerated(EnumType.STRING)
    private TeacherStatus status; // ACTIVE, ON_LEAVE, RETIRED

    // ManyToOne: many teachers belong to one department
    @ManyToOne
    @JoinColumn(name = "department_id")
    @JsonIgnoreProperties({"teachers", "courses"})
    private Department department;

    // OneToMany: one teacher teaches many courses
    @OneToMany(mappedBy = "teacher")
    @JsonIgnoreProperties("teacher")
    private List<Course> courses;

    public enum TeacherStatus {
        ACTIVE, ON_LEAVE, RETIRED
    }
}
