package com.example.demo.service;

import com.example.demo.model.Registration;
import com.example.demo.model.Student;
import com.example.demo.repository.RegistrationRepository;
import com.example.demo.repository.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RegistrationService {

    private final RegistrationRepository repo;
    private final StudentRepository studentRepo;

    public List<Registration> getAll() {
        return repo.findAll();
    }

    public Registration getById(Long id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("Registration not found: " + id));
    }

    public List<Registration> getByStudent(Long studentId) {
        return repo.findByStudentId(studentId);
    }

    public List<Registration> getBySemester(String semester) {
        return repo.findBySemesterIgnoreCase(semester);
    }

    public Registration create(Long studentId, Registration registration) {
        Student student = studentRepo.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found: " + studentId));
        registration.setStudent(student);
        return repo.save(registration);
    }

    public Registration update(Long id, Registration data) {
        Registration existing = getById(id);
        existing.setRegistrationDate(data.getRegistrationDate());
        existing.setSemester(data.getSemester());
        return repo.save(existing);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }
}
