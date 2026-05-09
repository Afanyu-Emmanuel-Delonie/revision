package com.example.demo.location;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LocationRepository extends JpaRepository<Location, Long> {

    List<Location> findByType(Location.LocationType type);

    List<Location> findByParentId(Long parentId);

    List<Location> findByParentIsNull(); // top-level (provinces)
}
