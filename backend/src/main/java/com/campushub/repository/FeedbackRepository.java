package com.campushub.repository;

import com.campushub.entity.Event;
import com.campushub.entity.Feedback;
import com.campushub.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface FeedbackRepository extends JpaRepository<Feedback, Long> {
    List<Feedback> findByEventId(Long eventId);
    Optional<Feedback> findByEventAndUser(Event event, User user);

    @org.springframework.data.jpa.repository.Query("select avg(f.rating) from Feedback f where f.event.id = :eventId")
    Double findAverageRatingByEventId(Long eventId);
}
