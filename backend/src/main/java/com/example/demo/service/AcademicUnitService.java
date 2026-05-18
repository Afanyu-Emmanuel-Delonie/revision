package com.example.demo.service;

import com.example.demo.model.AcademicUnit;
import com.example.demo.repository.AcademicUnitRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AcademicUnitService {

    private final AcademicUnitRepository repo;

    public List<AcademicUnit> getAll() {
        return repo.findAll();
    }

    public AcademicUnit getById(Long id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("AcademicUnit not found: " + id));
    }

    public List<AcademicUnit> getRoots() {
        return repo.findByParentUnitIsNull();
    }

    public List<AcademicUnit> getChildren(Long parentId) {
        return repo.findByParentUnitId(parentId);
    }

    public List<AcademicUnit> getByRegistration(Long registrationId) {
        return repo.findByRegistrationId(registrationId);
    }

    public AcademicUnit create(AcademicUnit unit) {
        if (unit.getParentUnit() != null && unit.getParentUnit().getId() != null) {
            AcademicUnit parent = getById(unit.getParentUnit().getId());
            unit.setParentUnit(parent);
        }
        return repo.save(unit);
    }

    public AcademicUnit update(Long id, AcademicUnit data) {
        AcademicUnit existing = getById(id);
        existing.setName(data.getName());
        existing.setCode(data.getCode());
        if (data.getParentUnit() != null && data.getParentUnit().getId() != null) {
            existing.setParentUnit(getById(data.getParentUnit().getId()));
        } else {
            existing.setParentUnit(null);
        }
        return repo.save(existing);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }
}
