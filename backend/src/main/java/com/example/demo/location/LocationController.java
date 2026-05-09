package com.example.demo.location;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/locations")
@RequiredArgsConstructor
public class LocationController {

    private final LocationService service;

    @GetMapping
    public List<Location> getAll() {
        return service.getAll();
    }

    @GetMapping("/provinces")
    public List<Location> getProvinces() {
        return service.getProvinces();
    }

    @GetMapping("/type/{type}")
    public List<Location> getByType(@PathVariable Location.LocationType type) {
        return service.getByType(type);
    }

    @GetMapping("/{id}/children")
    public List<Location> getChildren(@PathVariable Long id) {
        return service.getChildren(id);
    }

    @GetMapping("/{id}")
    public Location getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Location create(@RequestBody Location location) {
        return service.create(location);
    }

    @PutMapping("/{id}")
    public Location update(@PathVariable Long id, @RequestBody Location location) {
        return service.update(id, location);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
