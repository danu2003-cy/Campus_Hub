package com.campushub.controller;

import com.campushub.entity.EventRegistration;
import com.campushub.entity.User;
import com.campushub.service.RegistrationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/registrations")
@RequiredArgsConstructor
public class RegistrationController {

    private final RegistrationService registrationService;
    private final CurrentUserProvider currentUserProvider;

    @PostMapping("/events/{eventId}")
    public ResponseEntity<EventRegistration> register(@PathVariable Long eventId, Authentication authentication) {
        User user = currentUserProvider.getCurrentUser(authentication);
        return ResponseEntity.ok(registrationService.registerForEvent(eventId, user));
    }

    @DeleteMapping("/events/{eventId}")
    public ResponseEntity<Void> cancel(@PathVariable Long eventId, Authentication authentication) {
        User user = currentUserProvider.getCurrentUser(authentication);
        registrationService.cancelRegistration(eventId, user);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/me")
    public ResponseEntity<List<EventRegistration>> myRegistrations(Authentication authentication) {
        User user = currentUserProvider.getCurrentUser(authentication);
        return ResponseEntity.ok(registrationService.getMyRegistrations(user.getId()));
    }

    @GetMapping("/events/{eventId}")
    public ResponseEntity<List<EventRegistration>> eventRegistrations(@PathVariable Long eventId) {
        return ResponseEntity.ok(registrationService.getEventRegistrations(eventId));
    }

    @PutMapping("/{registrationId}/attendance")
    public ResponseEntity<EventRegistration> markAttendance(@PathVariable Long registrationId,
                                                              @RequestParam boolean attended) {
        return ResponseEntity.ok(registrationService.markAttendance(registrationId, attended));
    }
}
