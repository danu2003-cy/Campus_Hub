package com.campushub.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class EventReportDto {
    private Long eventId;
    private String eventTitle;
    private long totalRegistrations;
    private long totalAttended;
    private Double averageRating;
    private long totalFeedbackCount;
}
