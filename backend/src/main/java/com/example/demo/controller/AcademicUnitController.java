package com.example.demo.controller;

import com.example.demo.model.AcademicUnit;
import com.example.demo.service.AcademicUnitService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/academic-units")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AcademicUnitController {

    private final AcademicUnitService service;

    @GetMapping
    public List<AcademicUnit> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public AcademicUnit getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @GetMapping("/roots")
    public List<AcademicUnit> getRoots() {
        return service.getRoots();
    }

    @GetMapping("/{id}/children")
    public List<AcademicUnit> getChildren(@PathVariable Long id) {
        return service.getChildren(id);
    }

    @GetMapping("/registration/{registrationId}")
    public List<AcademicUnit> getByRegistration(@PathVariable Long registrationId) {
        return service.getByRegistration(registrationId);
    }

    @PostMapping
    public AcademicUnit create(@RequestBody AcademicUnit unit) {
        return service.create(unit);
    }

    @PutMapping("/{id}")
    public AcademicUnit update(@PathVariable Long id, @RequestBody AcademicUnit unit) {
        return service.update(id, unit);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
