package com.campushub.service;

import com.campushub.dto.ClubRequest;
import com.campushub.entity.Club;
import com.campushub.entity.ClubMember;
import com.campushub.entity.User;
import com.campushub.exception.BadRequestException;
import com.campushub.exception.ResourceNotFoundException;
import com.campushub.repository.ClubMemberRepository;
import com.campushub.repository.ClubRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ClubService {

    private final ClubRepository clubRepository;
    private final ClubMemberRepository clubMemberRepository;

    public List<Club> getAllClubs() {
        return clubRepository.findAll();
    }

    public Club getClubById(Long id) {
        return clubRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Club not found with id: " + id));
    }

    public Club createClub(ClubRequest request, User creator) {
        Club club = new Club();
        club.setName(request.getName());
        club.setDescription(request.getDescription());
        club.setCreatedBy(creator);
        return clubRepository.save(club);
    }

    public Club updateClub(Long id, ClubRequest request) {
        Club club = getClubById(id);
        club.setName(request.getName());
        club.setDescription(request.getDescription());
        return clubRepository.save(club);
    }

    public void deleteClub(Long id) {
        Club club = getClubById(id);
        clubRepository.delete(club);
    }

    public List<ClubMember> getMembers(Long clubId) {
        return clubMemberRepository.findByClubId(clubId);
    }

    public ClubMember addMember(Long clubId, User user) {
        Club club = getClubById(clubId);
        if (clubMemberRepository.findByClubAndUser(club, user).isPresent()) {
            throw new BadRequestException("User is already a member of this club");
        }
        ClubMember member = new ClubMember();
        member.setClub(club);
        member.setUser(user);
        return clubMemberRepository.save(member);
    }

    public void removeMember(Long clubId, Long memberRecordId) {
        clubMemberRepository.deleteById(memberRecordId);
    }
}
