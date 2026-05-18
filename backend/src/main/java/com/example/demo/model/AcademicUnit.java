package com.example.demo.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import java.util.List;

@Entity
@Table(name = "academic_unit")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AcademicUnit {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true)
    private String code;

    @ManyToOne
    @JoinColumn(name = "parent_id")
    private AcademicUnit parentUnit;

    @JsonIgnore
    @OneToMany(mappedBy = "parentUnit", cascade = CascadeType.ALL)
    private List<AcademicUnit> childUnits;

    @ManyToOne
    @JoinColumn(name = "registration_id")
    private Registration registration;
}
