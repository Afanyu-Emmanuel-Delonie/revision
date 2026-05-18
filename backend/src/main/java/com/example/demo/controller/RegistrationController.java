package com.example.demo.controller;

import com.example.demo.model.Registration;
import com.example.demo.service.RegistrationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/registrations")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class RegistrationController {

    private final RegistrationService service;

    @GetMapping
    public List<Registration> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public Registration getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @GetMapping("/student/{studentId}")
    public List<Registration> getByStudent(@PathVariable Long studentId) {
        return service.getByStudent(studentId);
    }

    @GetMapping("/semester/{semester}")
    public List<Registration> getBySemester(@PathVariable String semester) {
        return service.getBySemester(semester);
    }

    @PostMapping("/student/{studentId}")
    public Registration create(@PathVariable Long studentId, @RequestBody Registration registration) {
        return service.create(studentId, registration);
    }

    @PutMapping("/{id}")
    public Registration update(@PathVariable Long id, @RequestBody Registration registration) {
        return service.update(id, registration);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
