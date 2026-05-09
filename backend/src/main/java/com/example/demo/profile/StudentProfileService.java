package com.example.demo.profile;

import com.example.demo.student.StudentService;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Service;

@Service
public class StudentProfileService {

    private final StudentProfileRepository repo;
    private final StudentService studentService;

    // @Lazy breaks the circular dependency: Student <-> StudentProfile
    public StudentProfileService(StudentProfileRepository repo, @Lazy StudentService studentService) {
        this.repo = repo;
        this.studentService = studentService;
    }

    public StudentProfile getByStudentId(Long studentId) {
        return repo.findByStudentId(studentId)
                .orElseThrow(() -> new RuntimeException("Profile not found"));
    }

    public StudentProfile getByNationalId(String nationalId) {
        return repo.findByNationalId(nationalId)
                .orElseThrow(() -> new RuntimeException("Profile not found"));
    }

    public StudentProfile create(Long studentId, StudentProfile profile) {
        if (repo.existsByNationalId(profile.getNationalId()))
            throw new RuntimeException("National ID already registered");
        profile.setStudent(studentService.getById(studentId));
        return repo.save(profile);
    }

    public StudentProfile update(Long studentId, StudentProfile updated) {
        StudentProfile existing = getByStudentId(studentId);
        existing.setPhone(updated.getPhone());
        existing.setAddress(updated.getAddress());
        existing.setGuardianName(updated.getGuardianName());
        existing.setGuardianPhone(updated.getGuardianPhone());
        existing.setNationalId(updated.getNationalId());
        return repo.save(existing);
    }
}
