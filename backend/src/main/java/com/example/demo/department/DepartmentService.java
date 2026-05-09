package com.example.demo.department;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DepartmentService {

    private final DepartmentRepository repo;

    public List<Department> getAll() { return repo.findAll(); }

    public Department getById(Long id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("Department not found"));
    }

    public Department getByCode(String code) {
        return repo.findByCode(code).orElseThrow(() -> new RuntimeException("Department not found"));
    }

    public List<Department> search(String name) {
        return repo.findByNameContainingIgnoreCase(name);
    }

    public Department create(Department dept) {
        if (repo.existsByCode(dept.getCode()))
            throw new RuntimeException("Department code already exists");
        return repo.save(dept);
    }

    public Department update(Long id, Department updated) {
        Department existing = getById(id);
        existing.setName(updated.getName());
        existing.setCode(updated.getCode());
        return repo.save(existing);
    }

    public void delete(Long id) { repo.deleteById(id); }
}
