package com.example.demo.location;

import jakarta.persistence.*;
import lombok.Data;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import java.util.List;

@Entity
@Data
public class Location {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Enumerated(EnumType.STRING)
    private LocationType type; // PROVINCE, DISTRICT, SECTOR, VILLAGE

    @ManyToOne
    @JoinColumn(name = "parent_id")
    @JsonIgnoreProperties("children")
    private Location parent;

    @OneToMany(mappedBy = "parent")
    @JsonIgnoreProperties("parent")
    private List<Location> children;

    public enum LocationType {
        PROVINCE, DISTRICT, SECTOR, VILLAGE
    }
}
