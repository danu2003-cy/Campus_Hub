package com.campushub.controller;

import com.campushub.dto.EventReportDto;
import com.campushub.dto.FeedbackRequest;
import com.campushub.entity.Feedback;
import com.campushub.entity.User;
import com.campushub.service.FeedbackService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/feedback")
@RequiredArgsConstructor
public class FeedbackController {

    private final FeedbackService feedbackService;
    private final CurrentUserProvider currentUserProvider;

    @PostMapping
    public ResponseEntity<Feedback> submit(@Valid @RequestBody FeedbackRequest request, Authentication authentication) {
        User user = currentUserProvider.getCurrentUser(authentication);
        return ResponseEntity.ok(feedbackService.submitFeedback(request, user));
    }

    @GetMapping("/events/{eventId}")
    public ResponseEntity<List<Feedback>> getForEvent(@PathVariable Long eventId) {
        return ResponseEntity.ok(feedbackService.getFeedbackForEvent(eventId));
    }

    @GetMapping("/events/{eventId}/report")
    public ResponseEntity<EventReportDto> getReport(@PathVariable Long eventId) {
        return ResponseEntity.ok(feedbackService.getEventReport(eventId));
    }
}
