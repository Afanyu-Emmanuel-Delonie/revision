package com.example.demo.repository;

import com.example.demo.model.AcademicUnit;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AcademicUnitRepository extends JpaRepository<AcademicUnit, Long> {
    List<AcademicUnit> findByParentUnitIsNull();
    List<AcademicUnit> findByParentUnitId(Long parentId);
    List<AcademicUnit> findByRegistrationId(Long registrationId);
}
