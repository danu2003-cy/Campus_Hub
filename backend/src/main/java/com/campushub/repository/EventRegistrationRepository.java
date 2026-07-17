package com.campushub.repository;

import com.campushub.entity.Event;
import com.campushub.entity.EventRegistration;
import com.campushub.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface EventRegistrationRepository extends JpaRepository<EventRegistration, Long> {
    List<EventRegistration> findByUserId(Long userId);
    List<EventRegistration> findByEventId(Long eventId);
    Optional<EventRegistration> findByEventAndUser(Event event, User user);
    long countByEventIdAndStatus(Long eventId, EventRegistration.RegistrationStatus status);
}
