package com.example.demo.location;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LocationService {

    private final LocationRepository repo;

    public List<Location> getAll() {
        return repo.findAll();
    }

    public List<Location> getProvinces() {
        return repo.findByParentIsNull();
    }

    public List<Location> getByType(Location.LocationType type) {
        return repo.findByType(type);
    }

    public List<Location> getChildren(Long parentId) {
        return repo.findByParentId(parentId);
    }

    public Location getById(Long id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("Location not found"));
    }

    public Location create(Location location) {
        if (location.getParent() != null && location.getParent().getId() != null) {
            Location parent = getById(location.getParent().getId());
            location.setParent(parent);
        }
        return repo.save(location);
    }

    public Location update(Long id, Location updated) {
        Location existing = getById(id);
        existing.setName(updated.getName());
        existing.setType(updated.getType());
        if (updated.getParent() != null && updated.getParent().getId() != null) {
            existing.setParent(getById(updated.getParent().getId()));
        } else {
            existing.setParent(null);
        }
        return repo.save(existing);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }
}
