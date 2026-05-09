package com.example.demo.student;

import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/students")
@RequiredArgsConstructor
public class StudentController {

    private final StudentService service;

    @GetMapping
    public List<Student> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public Student getById(@PathVariable Long id) { return service.getById(id); }

    @GetMapping("/status/{status}")
    public List<Student> getByStatus(@PathVariable Student.StudentStatus status) {
        return service.getByStatus(status);
    }

    @GetMapping("/location/{locationId}")
    public List<Student> getByLocation(@PathVariable Long locationId) {
        return service.getByLocation(locationId);
    }

    // GET /api/students/filter?status=ACTIVE&locationId=5
    @GetMapping("/filter")
    public List<Student> filter(@RequestParam Student.StudentStatus status, @RequestParam Long locationId) {
        return service.getByStatusAndLocation(status, locationId);
    }

    @GetMapping("/search")
    public List<Student> search(@RequestParam String lastName) { return service.search(lastName); }

    // GET /api/students/born-after?date=2000-01-01
    @GetMapping("/born-after")
    public List<Student> bornAfter(@RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        return service.getBornAfter(date);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Student create(@RequestBody Student student) { return service.create(student); }

    @PutMapping("/{id}")
    public Student update(@PathVariable Long id, @RequestBody Student student) { return service.update(id, student); }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { service.delete(id); }
}
