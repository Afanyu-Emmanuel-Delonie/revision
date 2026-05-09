package com.example.demo.profile;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/students/{studentId}/profile")
@RequiredArgsConstructor
public class StudentProfileController {

    private final StudentProfileService service;

    @GetMapping
    public StudentProfile getByStudent(@PathVariable Long studentId) {
        return service.getByStudentId(studentId);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public StudentProfile create(@PathVariable Long studentId, @RequestBody StudentProfile profile) {
        return service.create(studentId, profile);
    }

    @PutMapping
    public StudentProfile update(@PathVariable Long studentId, @RequestBody StudentProfile profile) {
        return service.update(studentId, profile);
    }
}
