package com.campushub.service;

import com.campushub.dto.AnnouncementRequest;
import com.campushub.entity.Announcement;
import com.campushub.entity.Event;
import com.campushub.entity.User;
import com.campushub.exception.ResourceNotFoundException;
import com.campushub.repository.AnnouncementRepository;
import com.campushub.repository.EventRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AnnouncementService {

    private final AnnouncementRepository announcementRepository;
    private final EventRepository eventRepository;

    public List<Announcement> getAllAnnouncements() {
        return announcementRepository.findAllByOrderByPostedAtDesc();
    }

    public Announcement getById(Long id) {
        return announcementRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Announcement not found with id: " + id));
    }

    public Announcement create(AnnouncementRequest request, User postedBy) {
        Announcement announcement = new Announcement();
        announcement.setTitle(request.getTitle());
        announcement.setContent(request.getContent());
        announcement.setPostedBy(postedBy);
        if (request.getRelatedEventId() != null) {
            Event event = eventRepository.findById(request.getRelatedEventId())
                    .orElseThrow(() -> new ResourceNotFoundException("Event not found with id: " + request.getRelatedEventId()));
            announcement.setRelatedEvent(event);
        }
        return announcementRepository.save(announcement);
    }

    public Announcement update(Long id, AnnouncementRequest request) {
        Announcement announcement = getById(id);
        announcement.setTitle(request.getTitle());
        announcement.setContent(request.getContent());
        return announcementRepository.save(announcement);
    }

    public void delete(Long id) {
        announcementRepository.delete(getById(id));
    }
}
