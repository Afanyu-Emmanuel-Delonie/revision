package com.example.demo.department;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/departments")
@RequiredArgsConstructor
public class DepartmentController {

    private final DepartmentService service;

    @GetMapping
    public List<Department> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public Department getById(@PathVariable Long id) { return service.getById(id); }

    @GetMapping("/code/{code}")
    public Department getByCode(@PathVariable String code) { return service.getByCode(code); }

    @GetMapping("/search")
    public List<Department> search(@RequestParam String name) { return service.search(name); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Department create(@RequestBody Department dept) { return service.create(dept); }

    @PutMapping("/{id}")
    public Department update(@PathVariable Long id, @RequestBody Department dept) { return service.update(id, dept); }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { service.delete(id); }
}
