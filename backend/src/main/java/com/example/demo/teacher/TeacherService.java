package com.example.demo.teacher;

import com.example.demo.department.Department;
import com.example.demo.department.DepartmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TeacherService {

    private final TeacherRepository repo;
    private final DepartmentService departmentService;

    public List<Teacher> getAll() { return repo.findAll(); }

    public Teacher getById(Long id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("Teacher not found"));
    }

    public List<Teacher> getByDepartment(Long departmentId) {
        return repo.findByDepartmentId(departmentId);
    }

    public List<Teacher> getByStatus(Teacher.TeacherStatus status) {
        return repo.findByStatus(status);
    }

    public List<Teacher> getByDepartmentAndStatus(Long deptId, Teacher.TeacherStatus status) {
        return repo.findByDepartmentIdAndStatus(deptId, status);
    }

    public List<Teacher> search(String lastName) {
        return repo.findByLastNameContainingIgnoreCase(lastName);
    }

    public Teacher create(Teacher teacher) {
        if (repo.existsByEmail(teacher.getEmail()))
            throw new RuntimeException("Email already in use");
        if (teacher.getDepartment() != null && teacher.getDepartment().getId() != null)
            teacher.setDepartment(departmentService.getById(teacher.getDepartment().getId()));
        return repo.save(teacher);
    }

    public Teacher update(Long id, Teacher updated) {
        Teacher existing = getById(id);
        existing.setFirstName(updated.getFirstName());
        existing.setLastName(updated.getLastName());
        existing.setEmail(updated.getEmail());
        existing.setStatus(updated.getStatus());
        if (updated.getDepartment() != null && updated.getDepartment().getId() != null)
            existing.setDepartment(departmentService.getById(updated.getDepartment().getId()));
        return repo.save(existing);
    }

    public void delete(Long id) { repo.deleteById(id); }
}
