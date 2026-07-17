package com.campushub.service;

import com.campushub.dto.EventReportDto;
import com.campushub.dto.FeedbackRequest;
import com.campushub.entity.Event;
import com.campushub.entity.EventRegistration;
import com.campushub.entity.Feedback;
import com.campushub.entity.User;
import com.campushub.exception.BadRequestException;
import com.campushub.exception.ResourceNotFoundException;
import com.campushub.repository.EventRegistrationRepository;
import com.campushub.repository.EventRepository;
import com.campushub.repository.FeedbackRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FeedbackService {

    private final FeedbackRepository feedbackRepository;
    private final EventRepository eventRepository;
    private final EventRegistrationRepository registrationRepository;

    public Feedback submitFeedback(FeedbackRequest request, User user) {
        Event event = eventRepository.findById(request.getEventId())
                .orElseThrow(() -> new ResourceNotFoundException("Event not found with id: " + request.getEventId()));

        if (feedbackRepository.findByEventAndUser(event, user).isPresent()) {
            throw new BadRequestException("You have already submitted feedback for this event");
        }

        Feedback feedback = new Feedback();
        feedback.setEvent(event);
        feedback.setUser(user);
        feedback.setRating(request.getRating());
        feedback.setComments(request.getComments());
        return feedbackRepository.save(feedback);
    }

    public List<Feedback> getFeedbackForEvent(Long eventId) {
        return feedbackRepository.findByEventId(eventId);
    }

    public EventReportDto getEventReport(Long eventId) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found with id: " + eventId));

        long totalRegistrations = registrationRepository.countByEventIdAndStatus(
                eventId, EventRegistration.RegistrationStatus.REGISTERED);
        long totalAttended = registrationRepository.findByEventId(eventId).stream()
                .filter(EventRegistration::isAttended).count();
        Double avgRating = feedbackRepository.findAverageRatingByEventId(eventId);
        long feedbackCount = feedbackRepository.findByEventId(eventId).size();

        return new EventReportDto(event.getId(), event.getTitle(), totalRegistrations, totalAttended, avgRating, feedbackCount);
    }
}
