package com.notesapp.controller;

import com.notesapp.dto.TagResponse;
import com.notesapp.service.TagService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * REST controller for Tag endpoints.
 * Tags are created through notes, so the only endpoint here is a GET to list them.
 * The frontend uses this to populate the filter dropdown.
 *
 * Base path: /api/tags
 */
@RestController
@RequestMapping("/tags")
@RequiredArgsConstructor
public class TagController {

    private final TagService tagService;

    // GET /api/tags  → returns all available tags
    @GetMapping
    public ResponseEntity<List<TagResponse>> getAllTags() {
        return ResponseEntity.ok(tagService.getAllTags());
    }
}
