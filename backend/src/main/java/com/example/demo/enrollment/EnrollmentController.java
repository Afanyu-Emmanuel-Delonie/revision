package com.example.demo.enrollment;

import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/enrollments")
@RequiredArgsConstructor
public class EnrollmentController {

    private final EnrollmentService service;

    @GetMapping
    public List<Enrollment> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public Enrollment getById(@PathVariable Long id) { return service.getById(id); }

    @GetMapping("/student/{studentId}")
    public List<Enrollment> getByStudent(@PathVariable Long studentId) {
        return service.getByStudent(studentId);
    }

    @GetMapping("/course/{courseId}")
    public List<Enrollment> getByCourse(@PathVariable Long courseId) {
        return service.getByCourse(courseId);
    }

    @GetMapping("/status/{status}")
    public List<Enrollment> getByStatus(@PathVariable Enrollment.EnrollmentStatus status) {
        return service.getByStatus(status);
    }

    // GET /api/enrollments/student/1/status/PASSED
    @GetMapping("/student/{studentId}/status/{status}")
    public List<Enrollment> getByStudentAndStatus(
            @PathVariable Long studentId,
            @PathVariable Enrollment.EnrollmentStatus status) {
        return service.getByStudentAndStatus(studentId, status);
    }

    // GET /api/enrollments/date-range?from=2024-01-01&to=2024-12-31
    @GetMapping("/date-range")
    public List<Enrollment> getByDateRange(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to) {
        return service.getByDateRange(from, to);
    }

    // GET /api/enrollments/grade?min=70
    @GetMapping("/grade")
    public List<Enrollment> getByMinGrade(@RequestParam Double min) {
        return service.getByMinGrade(min);
    }

    // POST /api/enrollments/enroll?studentId=1&courseId=2
    @PostMapping("/enroll")
    @ResponseStatus(HttpStatus.CREATED)
    public Enrollment enroll(@RequestParam Long studentId, @RequestParam Long courseId) {
        return service.enroll(studentId, courseId);
    }

    // PATCH /api/enrollments/1/grade?value=85
    @PatchMapping("/{id}/grade")
    public Enrollment grade(@PathVariable Long id, @RequestParam Double value) {
        return service.gradeStudent(id, value);
    }

    // PATCH /api/enrollments/1/drop
    @PatchMapping("/{id}/drop")
    public Enrollment drop(@PathVariable Long id) {
        return service.drop(id);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { service.delete(id); }
}
