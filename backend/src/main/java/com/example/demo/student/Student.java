package com.example.demo.student;

import com.example.demo.enrollment.Enrollment;
import com.example.demo.location.Location;
import com.example.demo.profile.StudentProfile;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;
import java.util.List;

@Entity
@Data
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String firstName;
    private String lastName;
    private String email;
    private LocalDate dateOfBirth;

    @Enumerated(EnumType.STRING)
    private StudentStatus status; // ACTIVE, SUSPENDED, GRADUATED

    // ManyToOne: many students come from one location (village level)
    @ManyToOne
    @JoinColumn(name = "location_id")
    @JsonIgnoreProperties("children")
    private Location location;

    // OneToOne: each student has one profile
    @OneToOne(mappedBy = "student", cascade = CascadeType.ALL)
    @JsonIgnoreProperties("student")
    private StudentProfile profile;

    // OneToMany to Enrollment (ManyToMany bridge with Course)
    @OneToMany(mappedBy = "student")
    @JsonIgnoreProperties("student")
    private List<Enrollment> enrollments;

    public enum StudentStatus {
        ACTIVE, SUSPENDED, GRADUATED
    }
}
