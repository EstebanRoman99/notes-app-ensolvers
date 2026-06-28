package com.notesapp.dto;

import com.notesapp.model.Note;
import lombok.Getter;

import java.time.LocalDateTime;
import java.util.Set;
import java.util.stream.Collectors;

/**
 * DTO for outgoing note responses.
 *
 * We convert the Note entity here so we never accidentally expose
 * internal fields or cause Hibernate lazy-loading issues in the controller.
 * The static fromEntity() factory keeps conversion logic in one place.
 */
@Getter
public class NoteResponse {

    private final Long id;
    private final String title;
    private final String content;
    private final boolean archived;
    private final Set<String> tags;
    private final LocalDateTime createdAt;
    private final LocalDateTime updatedAt;

    private NoteResponse(Note note) {
        this.id = note.getId();
        this.title = note.getTitle();
        this.content = note.getContent();
        this.archived = note.isArchived();
        this.createdAt = note.getCreatedAt();
        this.updatedAt = note.getUpdatedAt();
        // Convert Tag objects to plain strings — the frontend doesn't need tag IDs
        this.tags = note.getTags().stream()
                .map(tag -> tag.getName())
                .collect(Collectors.toSet());
    }

    public static NoteResponse fromEntity(Note note) {
        return new NoteResponse(note);
    }
}
