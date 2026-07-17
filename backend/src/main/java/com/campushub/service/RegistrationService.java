package com.campushub.service;

import com.campushub.entity.Event;
import com.campushub.entity.EventRegistration;
import com.campushub.entity.User;
import com.campushub.exception.BadRequestException;
import com.campushub.exception.ResourceNotFoundException;
import com.campushub.repository.EventRegistrationRepository;
import com.campushub.repository.EventRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RegistrationService {

    private final EventRegistrationRepository registrationRepository;
    private final EventRepository eventRepository;

    public EventRegistration registerForEvent(Long eventId, User user) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found with id: " + eventId));

        registrationRepository.findByEventAndUser(event, user).ifPresent(reg -> {
            if (reg.getStatus() == EventRegistration.RegistrationStatus.REGISTERED) {
                throw new BadRequestException("You are already registered for this event");
            }
        });

        if (event.getCapacity() != null) {
            long currentCount = registrationRepository.countByEventIdAndStatus(
                    eventId, EventRegistration.RegistrationStatus.REGISTERED);
            if (currentCount >= event.getCapacity()) {
                throw new BadRequestException("Event has reached its maximum capacity");
            }
        }

        EventRegistration registration = registrationRepository.findByEventAndUser(event, user)
                .orElse(new EventRegistration());
        registration.setEvent(event);
        registration.setUser(user);
        registration.setStatus(EventRegistration.RegistrationStatus.REGISTERED);
        registration.setAttended(false);
        return registrationRepository.save(registration);
    }

    public void cancelRegistration(Long eventId, User user) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found with id: " + eventId));

        EventRegistration registration = registrationRepository.findByEventAndUser(event, user)
                .orElseThrow(() -> new ResourceNotFoundException("You are not registered for this event"));

        registration.setStatus(EventRegistration.RegistrationStatus.CANCELLED);
        registrationRepository.save(registration);
    }

    public EventRegistration markAttendance(Long registrationId, boolean attended) {
        EventRegistration registration = registrationRepository.findById(registrationId)
                .orElseThrow(() -> new ResourceNotFoundException("Registration not found with id: " + registrationId));
        registration.setAttended(attended);
        return registrationRepository.save(registration);
    }

    public List<EventRegistration> getMyRegistrations(Long userId) {
        return registrationRepository.findByUserId(userId);
    }

    public List<EventRegistration> getEventRegistrations(Long eventId) {
        return registrationRepository.findByEventId(eventId);
    }
}
