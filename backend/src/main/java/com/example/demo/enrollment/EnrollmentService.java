package com.example.demo.enrollment;

import com.example.demo.course.CourseService;
import com.example.demo.student.StudentService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EnrollmentService {

    private final EnrollmentRepository repo;
    private final StudentService studentService;
    private final CourseService courseService;

    public List<Enrollment> getAll() { return repo.findAll(); }

    public Enrollment getById(Long id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("Enrollment not found"));
    }

    public List<Enrollment> getByStudent(Long studentId) { return repo.findByStudentId(studentId); }

    public List<Enrollment> getByCourse(Long courseId) { return repo.findByCourseId(courseId); }

    public List<Enrollment> getByStatus(Enrollment.EnrollmentStatus status) { return repo.findByStatus(status); }

    public List<Enrollment> getByStudentAndStatus(Long studentId, Enrollment.EnrollmentStatus status) {
        return repo.findByStudentIdAndStatus(studentId, status);
    }

    public List<Enrollment> getByCourseAndStatus(Long courseId, Enrollment.EnrollmentStatus status) {
        return repo.findByCourseIdAndStatus(courseId, status);
    }

    public List<Enrollment> getByDateRange(LocalDate from, LocalDate to) {
        return repo.findByEnrolledAtBetween(from, to);
    }

    public List<Enrollment> getByMinGrade(Double grade) { return repo.findByGradeGreaterThanEqual(grade); }

    public Enrollment enroll(Long studentId, Long courseId) {
        if (repo.existsByStudentIdAndCourseId(studentId, courseId))
            throw new RuntimeException("Student already enrolled in this course");
        Enrollment enrollment = new Enrollment();
        enrollment.setStudent(studentService.getById(studentId));
        enrollment.setCourse(courseService.getById(courseId));
        enrollment.setEnrolledAt(LocalDate.now());
        enrollment.setStatus(Enrollment.EnrollmentStatus.ENROLLED);
        return repo.save(enrollment);
    }

    public Enrollment gradeStudent(Long id, Double grade) {
        Enrollment enrollment = getById(id);
        enrollment.setGrade(grade);
        enrollment.setStatus(grade >= 50 ? Enrollment.EnrollmentStatus.PASSED : Enrollment.EnrollmentStatus.FAILED);
        return repo.save(enrollment);
    }

    public Enrollment drop(Long id) {
        Enrollment enrollment = getById(id);
        enrollment.setStatus(Enrollment.EnrollmentStatus.DROPPED);
        return repo.save(enrollment);
    }

    public void delete(Long id) { repo.deleteById(id); }
}
