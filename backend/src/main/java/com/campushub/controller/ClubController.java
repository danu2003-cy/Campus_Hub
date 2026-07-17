package com.campushub.controller;

import com.campushub.dto.ClubRequest;
import com.campushub.entity.Club;
import com.campushub.entity.ClubMember;
import com.campushub.entity.User;
import com.campushub.service.ClubService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/clubs")
@RequiredArgsConstructor
public class ClubController {

    private final ClubService clubService;
    private final CurrentUserProvider currentUserProvider;

    @GetMapping
    public ResponseEntity<List<Club>> getAllClubs() {
        return ResponseEntity.ok(clubService.getAllClubs());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Club> getClub(@PathVariable Long id) {
        return ResponseEntity.ok(clubService.getClubById(id));
    }

    @PostMapping
    public ResponseEntity<Club> createClub(@Valid @RequestBody ClubRequest request, Authentication authentication) {
        User user = currentUserProvider.getCurrentUser(authentication);
        return ResponseEntity.ok(clubService.createClub(request, user));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Club> updateClub(@PathVariable Long id, @Valid @RequestBody ClubRequest request) {
        return ResponseEntity.ok(clubService.updateClub(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteClub(@PathVariable Long id) {
        clubService.deleteClub(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}/members")
    public ResponseEntity<List<ClubMember>> getMembers(@PathVariable Long id) {
        return ResponseEntity.ok(clubService.getMembers(id));
    }

    @PostMapping("/{id}/members")
    public ResponseEntity<ClubMember> joinClub(@PathVariable Long id, Authentication authentication) {
        User user = currentUserProvider.getCurrentUser(authentication);
        return ResponseEntity.ok(clubService.addMember(id, user));
    }

    @DeleteMapping("/{clubId}/members/{memberRecordId}")
    public ResponseEntity<Void> removeMember(@PathVariable Long clubId, @PathVariable Long memberRecordId) {
        clubService.removeMember(clubId, memberRecordId);
        return ResponseEntity.noContent().build();
    }
}
