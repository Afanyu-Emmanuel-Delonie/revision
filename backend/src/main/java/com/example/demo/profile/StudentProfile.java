package com.example.demo.profile;

import com.example.demo.student.Student;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class StudentProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String phone;
    private String address;
    private String guardianName;
    private String guardianPhone;
    private String nationalId;

    // OneToOne: this profile belongs to one student
    @OneToOne
    @JoinColumn(name = "student_id", unique = true)
    @JsonIgnoreProperties({"profile", "enrollments"})
    private Student student;
}
