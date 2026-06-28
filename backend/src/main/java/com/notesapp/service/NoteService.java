package com.notesapp.service;

import com.notesapp.dto.NoteRequest;
import com.notesapp.dto.NoteResponse;
import com.notesapp.exception.ResourceNotFoundException;
import com.notesapp.model.Note;
import com.notesapp.model.Tag;
import com.notesapp.repository.NoteRepository;
import com.notesapp.repository.TagRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class NoteService {

    private final NoteRepository noteRepository;
    private final TagRepository tagRepository;

    // ─── Read operations ──────────────────────────────────────────────────────

    @Transactional(readOnly = true)
    public List<NoteResponse> getActiveNotes() {
        return noteRepository.findByArchivedOrderByUpdatedAtDesc(false)
                .stream().map(NoteResponse::fromEntity).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<NoteResponse> getArchivedNotes() {
        return noteRepository.findByArchivedOrderByUpdatedAtDesc(true)
                .stream().map(NoteResponse::fromEntity).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public NoteResponse getNoteById(Long id) {
        return NoteResponse.fromEntity(findNoteOrThrow(id));
    }

    @Transactional(readOnly = true)
    public List<NoteResponse> getNotesByTag(String tagName, boolean archived) {
        if (tagName == null || tagName.isBlank()) {
            return noteRepository.findByArchivedOrderByUpdatedAtDesc(archived)
                    .stream().map(NoteResponse::fromEntity).collect(Collectors.toList());
        }
        return noteRepository.findByTagNameAndArchived(tagName, archived)
                .stream().map(NoteResponse::fromEntity).collect(Collectors.toList());
    }

    // ─── Write operations ─────────────────────────────────────────────────────

    public NoteResponse createNote(NoteRequest request) {
        Note note = new Note();
        note.setTitle(request.getTitle());
        note.setContent(request.getContent());
        note.setTags(resolveTags(request.getTags()));
        return NoteResponse.fromEntity(noteRepository.save(note));
    }

    public NoteResponse updateNote(Long id, NoteRequest request) {
        Note note = findNoteOrThrow(id);
        note.setTitle(request.getTitle());
        note.setContent(request.getContent());
        note.setTags(resolveTags(request.getTags()));
        // After updating tags, delete any tag that's no longer attached to any note
        deleteOrphanTags();
        return NoteResponse.fromEntity(note);
    }

    public NoteResponse toggleArchive(Long id) {
        Note note = findNoteOrThrow(id);
        note.setArchived(!note.isArchived());
        return NoteResponse.fromEntity(note);
    }

    public void deleteNote(Long id) {
        Note note = findNoteOrThrow(id);
        // Detach tags before deleting so the join table rows are removed first
        note.getTags().clear();
        noteRepository.delete(note);
        // Now clean up any tag that has zero notes left
        deleteOrphanTags();
    }

    // ─── Private helpers ──────────────────────────────────────────────────────

    private Note findNoteOrThrow(Long id) {
        return noteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Note", id));
    }

    private Set<Tag> resolveTags(Set<String> tagNames) {
        if (tagNames == null || tagNames.isEmpty()) return new HashSet<>();
        Set<Tag> tags = new HashSet<>();
        for (String name : tagNames) {
            String trimmed = name.trim().toLowerCase();
            Tag tag = tagRepository.findByName(trimmed)
                    .orElseGet(() -> tagRepository.save(new Tag(trimmed)));
            tags.add(tag);
        }
        return tags;
    }

    /**
     * Removes tags that are no longer associated with any note.
     * Called after update (user may have removed a tag) and after delete.
     * This keeps the sidebar filter list clean — no ghost tags.
     */
    private void deleteOrphanTags() {
        List<Tag> orphans = tagRepository.findOrphanTags();
        if (!orphans.isEmpty()) {
            tagRepository.deleteAll(orphans);
        }
    }
}
