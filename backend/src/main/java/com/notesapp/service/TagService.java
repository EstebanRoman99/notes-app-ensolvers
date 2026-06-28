package com.notesapp.service;

import com.notesapp.dto.TagResponse;
import com.notesapp.repository.TagRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Service layer for Tag operations.
 * Tags are created implicitly through NoteService when a note is saved,
 * but we expose a list endpoint so the frontend can show a filter dropdown.
 */
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class TagService {

    private final TagRepository tagRepository;

    public List<TagResponse> getAllTags() {
        return tagRepository.findAll()
                .stream()
                .map(TagResponse::fromEntity)
                .collect(Collectors.toList());
    }
}
