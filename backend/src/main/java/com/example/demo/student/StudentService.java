package com.example.demo.student;

import com.example.demo.location.LocationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class StudentService {

    private final StudentRepository repo;
    private final LocationService locationService;

    public List<Student> getAll() { return repo.findAll(); }

    public Student getById(Long id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("Student not found"));
    }

    public List<Student> getByStatus(Student.StudentStatus status) { return repo.findByStatus(status); }

    public List<Student> getByLocation(Long locationId) { return repo.findByLocationId(locationId); }

    public List<Student> getByStatusAndLocation(Student.StudentStatus status, Long locationId) {
        return repo.findByStatusAndLocationId(status, locationId);
    }

    public List<Student> search(String lastName) { return repo.findByLastNameContainingIgnoreCase(lastName); }

    public List<Student> getBornAfter(LocalDate date) { return repo.findByDateOfBirthAfter(date); }

    public Student create(Student student) {
        if (repo.existsByEmail(student.getEmail()))
            throw new RuntimeException("Email already in use");
        if (student.getLocation() != null && student.getLocation().getId() != null)
            student.setLocation(locationService.getById(student.getLocation().getId()));
        return repo.save(student);
    }

    public Student update(Long id, Student updated) {
        Student existing = getById(id);
        existing.setFirstName(updated.getFirstName());
        existing.setLastName(updated.getLastName());
        existing.setEmail(updated.getEmail());
        existing.setDateOfBirth(updated.getDateOfBirth());
        existing.setStatus(updated.getStatus());
        if (updated.getLocation() != null && updated.getLocation().getId() != null)
            existing.setLocation(locationService.getById(updated.getLocation().getId()));
        return repo.save(existing);
    }

    public void delete(Long id) { repo.deleteById(id); }
}
