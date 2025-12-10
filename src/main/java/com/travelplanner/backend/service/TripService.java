package com.travelplanner.backend.service;

import com.travelplanner.backend.model.Trip;
import com.travelplanner.backend.repo.TripRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TripService {

  @Autowired
  private TripRepository tripRepository;

  public List<Trip> getAllTrips() {
    return tripRepository.findAll();
  }

  public Trip createTrip(Trip trip) {
    // later you can attach a User here if you want
    return tripRepository.save(trip);
  }

  public Optional<Trip> getTripById(Long id) {
    return tripRepository.findById(id);
  }

  public Optional<Trip> updateTrip(Long id, Trip updatedTrip) {
    return tripRepository.findById(id).map(existing -> {
      existing.setTitle(updatedTrip.getTitle());
      existing.setStartDate(updatedTrip.getStartDate());
      existing.setEndDate(updatedTrip.getEndDate());
      existing.setTravelers(updatedTrip.getTravelers());
      existing.setBudget(updatedTrip.getBudget());
      existing.setTheme(updatedTrip.getTheme());
      existing.setDestinationCountry(updatedTrip.getDestinationCountry());
      existing.setDestinationCity(updatedTrip.getDestinationCity());
      existing.setNotes(updatedTrip.getNotes());
      return tripRepository.save(existing);
    });
  }

  public void deleteTrip(Long id) {
    tripRepository.deleteById(id);
  }
}
