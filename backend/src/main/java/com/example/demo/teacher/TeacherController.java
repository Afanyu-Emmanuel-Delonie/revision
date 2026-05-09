package com.example.demo.teacher;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/teachers")
@RequiredArgsConstructor
public class TeacherController {

    private final TeacherService service;

    @GetMapping
    public List<Teacher> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public Teacher getById(@PathVariable Long id) { return service.getById(id); }

    @GetMapping("/department/{departmentId}")
    public List<Teacher> getByDepartment(@PathVariable Long departmentId) {
        return service.getByDepartment(departmentId);
    }

    @GetMapping("/status/{status}")
    public List<Teacher> getByStatus(@PathVariable Teacher.TeacherStatus status) {
        return service.getByStatus(status);
    }

    // GET /api/teachers/filter?departmentId=1&status=ACTIVE
    @GetMapping("/filter")
    public List<Teacher> filter(@RequestParam Long departmentId, @RequestParam Teacher.TeacherStatus status) {
        return service.getByDepartmentAndStatus(departmentId, status);
    }

    @GetMapping("/search")
    public List<Teacher> search(@RequestParam String lastName) { return service.search(lastName); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Teacher create(@RequestBody Teacher teacher) { return service.create(teacher); }

    @PutMapping("/{id}")
    public Teacher update(@PathVariable Long id, @RequestBody Teacher teacher) { return service.update(id, teacher); }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { service.delete(id); }
}
