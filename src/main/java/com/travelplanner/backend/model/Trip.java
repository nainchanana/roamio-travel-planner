package com.travelplanner.backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
public class Trip {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String startDate;
    private String endDate;
    private Integer travelers;
    private Integer budget;
    private String theme;
    private String destinationCountry;
    private String destinationCity;
    private String notes;
}
