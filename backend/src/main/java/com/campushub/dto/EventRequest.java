package com.campushub.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class EventRequest {
    @NotBlank
    private String title;
    private String description;
    private String category;
    private String venue;

    @NotNull
    private LocalDateTime eventDate;

    private Integer capacity;
    private Long clubId;
}
