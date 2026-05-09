package com.example.demo.course;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/courses")
@RequiredArgsConstructor
public class CourseController {

    private final CourseService service;

    @GetMapping
    public List<Course> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public Course getById(@PathVariable Long id) { return service.getById(id); }

    @GetMapping("/department/{departmentId}")
    public List<Course> getByDepartment(@PathVariable Long departmentId) {
        return service.getByDepartment(departmentId);
    }

    @GetMapping("/teacher/{teacherId}")
    public List<Course> getByTeacher(@PathVariable Long teacherId) {
        return service.getByTeacher(teacherId);
    }

    @GetMapping("/status/{status}")
    public List<Course> getByStatus(@PathVariable Course.CourseStatus status) {
        return service.getByStatus(status);
    }

    // GET /api/courses/filter?departmentId=1&status=ACTIVE
    @GetMapping("/filter")
    public List<Course> filter(@RequestParam Long departmentId, @RequestParam Course.CourseStatus status) {
        return service.getByDepartmentAndStatus(departmentId, status);
    }

    // GET /api/courses/credits?min=3
    @GetMapping("/credits")
    public List<Course> byCredits(@RequestParam int min) { return service.getByMinCredits(min); }

    @GetMapping("/search")
    public List<Course> search(@RequestParam String title) { return service.search(title); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Course create(@RequestBody Course course) { return service.create(course); }

    @PutMapping("/{id}")
    public Course update(@PathVariable Long id, @RequestBody Course course) { return service.update(id, course); }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { service.delete(id); }
}
