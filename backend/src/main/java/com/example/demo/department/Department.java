package com.example.demo.department;

import com.example.demo.course.Course;
import com.example.demo.teacher.Teacher;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Data;

import java.util.List;

@Entity
@Data
public class Department {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String code; // e.g. "CS", "MATH"

    // OneToMany: one department has many teachers
    @OneToMany(mappedBy = "department")
    @JsonIgnoreProperties("department")
    private List<Teacher> teachers;

    // OneToMany: one department has many courses
    @OneToMany(mappedBy = "department")
    @JsonIgnoreProperties("department")
    private List<Course> courses;
}
