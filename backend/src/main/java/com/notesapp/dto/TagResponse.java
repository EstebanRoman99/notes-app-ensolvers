package com.notesapp.dto;

import com.notesapp.model.Tag;
import lombok.Getter;

/**
 * Lightweight DTO for tag responses.
 * We include the ID so the frontend can reference tags by ID if needed later.
 */
@Getter
public class TagResponse {

    private final Long id;
    private final String name;

    private TagResponse(Tag tag) {
        this.id = tag.getId();
        this.name = tag.getName();
    }

    public static TagResponse fromEntity(Tag tag) {
        return new TagResponse(tag);
    }
}
