package com.example.demo.course;

import com.example.demo.department.DepartmentService;
import com.example.demo.teacher.TeacherService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CourseService {

    private final CourseRepository repo;
    private final DepartmentService departmentService;
    private final TeacherService teacherService;

    public List<Course> getAll() { return repo.findAll(); }

    public Course getById(Long id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("Course not found"));
    }

    public List<Course> getByDepartment(Long deptId) { return repo.findByDepartmentId(deptId); }

    public List<Course> getByTeacher(Long teacherId) { return repo.findByTeacherId(teacherId); }

    public List<Course> getByStatus(Course.CourseStatus status) { return repo.findByStatus(status); }

    public List<Course> getByDepartmentAndStatus(Long deptId, Course.CourseStatus status) {
        return repo.findByDepartmentIdAndStatus(deptId, status);
    }

    public List<Course> getByMinCredits(int credits) { return repo.findByCreditsGreaterThanEqual(credits); }

    public List<Course> search(String title) { return repo.findByTitleContainingIgnoreCase(title); }

    public Course create(Course course) {
        if (repo.existsByCode(course.getCode()))
            throw new RuntimeException("Course code already exists");
        if (course.getDepartment() != null && course.getDepartment().getId() != null)
            course.setDepartment(departmentService.getById(course.getDepartment().getId()));
        if (course.getTeacher() != null && course.getTeacher().getId() != null)
            course.setTeacher(teacherService.getById(course.getTeacher().getId()));
        return repo.save(course);
    }

    public Course update(Long id, Course updated) {
        Course existing = getById(id);
        existing.setTitle(updated.getTitle());
        existing.setCode(updated.getCode());
        existing.setCredits(updated.getCredits());
        existing.setStatus(updated.getStatus());
        if (updated.getDepartment() != null && updated.getDepartment().getId() != null)
            existing.setDepartment(departmentService.getById(updated.getDepartment().getId()));
        if (updated.getTeacher() != null && updated.getTeacher().getId() != null)
            existing.setTeacher(teacherService.getById(updated.getTeacher().getId()));
        return repo.save(existing);
    }

    public void delete(Long id) { repo.deleteById(id); }
}
