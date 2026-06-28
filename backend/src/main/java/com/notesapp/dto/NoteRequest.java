package com.notesapp.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

import java.util.Set;

/**
 * DTO (Data Transfer Object) for incoming note creation and update requests.
 *
 * We validate here instead of in the entity so bad data never even reaches
 * the service layer. @NotBlank rejects null AND empty strings.
 */
@Getter
@Setter
public class NoteRequest {

    @NotBlank(message = "Title is required")
    @Size(max = 255, message = "Title must not exceed 255 characters")
    private String title;

    private String content;

    // Optional list of tag names — Phase 2 feature
    // The service will create tags that don't exist yet
    private Set<String> tags;
}
