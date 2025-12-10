package com.travelplanner.backend.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.travelplanner.backend.model.Trip;
import com.travelplanner.backend.repo.TripRepository;

@RestController
@RequestMapping("/api/trips")
@CrossOrigin(origins = "http://localhost:4200")
public class TripController {

    private final TripRepository repo;

    public TripController(TripRepository repo) {
        this.repo = repo;
    }

    // ======================
    // CREATE
    // ======================
    @PostMapping
    public Trip createTrip(@RequestBody Trip trip) {
        return repo.save(trip);
    }

    // ======================
    // READ ALL
    // ======================
    @GetMapping
    public List<Trip> getAllTrips() {
        return repo.findAll();
    }

    // ======================
    // READ ONE BY ID
    // ======================
    @GetMapping("/{id}")
    public ResponseEntity<Trip> getTrip(@PathVariable Long id) {
        return repo.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // ======================
    // UPDATE
    // ======================
    @PutMapping("/{id}")
    public ResponseEntity<Trip> updateTrip(
            @PathVariable Long id,
            @RequestBody Trip updatedTrip) {

        return repo.findById(id)
                .map(existing -> {
                    existing.setTitle(updatedTrip.getTitle());
                    existing.setStartDate(updatedTrip.getStartDate());
                    existing.setEndDate(updatedTrip.getEndDate());
                    existing.setTravelers(updatedTrip.getTravelers());
                    existing.setBudget(updatedTrip.getBudget());
                    existing.setTheme(updatedTrip.getTheme());
                    existing.setDestinationCountry(updatedTrip.getDestinationCountry());
                    existing.setDestinationCity(updatedTrip.getDestinationCity());
                    existing.setNotes(updatedTrip.getNotes());
                    return ResponseEntity.ok(repo.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // ======================
    // DELETE
    // ======================
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTrip(@PathVariable Long id) {
        return repo.findById(id)
                .map(existing -> {
                    repo.delete(existing);
                    return ResponseEntity.ok().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // API TEST ROUTE
    @GetMapping("/test")
    public String test() {
        return "Trips API working!";
    }
}
