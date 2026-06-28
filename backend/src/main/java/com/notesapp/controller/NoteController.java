package com.notesapp.controller;

import com.notesapp.dto.NoteRequest;
import com.notesapp.dto.NoteResponse;
import com.notesapp.service.NoteService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST controller for Note endpoints.
 *
 * This class is intentionally thin — no business logic here.
 * It receives the HTTP request, passes it to NoteService, and returns the response.
 * That separation makes the service easy to unit test without HTTP overhead.
 *
 * Base path: /api/notes  (the /api prefix comes from application.properties)
 */
@RestController
@RequestMapping("/notes")
@RequiredArgsConstructor
public class NoteController {

    private final NoteService noteService;

    // GET /api/notes?archived=false  → active notes
    // GET /api/notes?archived=true   → archived notes
    // GET /api/notes?tag=work        → filtered by tag (Phase 2)
    @GetMapping
    public ResponseEntity<List<NoteResponse>> getNotes(
            @RequestParam(defaultValue = "false") boolean archived,
            @RequestParam(required = false) String tag) {

        List<NoteResponse> notes = noteService.getNotesByTag(tag, archived);
        return ResponseEntity.ok(notes);
    }

    // GET /api/notes/{id}
    @GetMapping("/{id}")
    public ResponseEntity<NoteResponse> getNoteById(@PathVariable Long id) {
        return ResponseEntity.ok(noteService.getNoteById(id));
    }

    // POST /api/notes  → create new note, returns 201 Created
    @PostMapping
    public ResponseEntity<NoteResponse> createNote(@Valid @RequestBody NoteRequest request) {
        NoteResponse created = noteService.createNote(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    // PUT /api/notes/{id}  → full update (title + content + tags)
    @PutMapping("/{id}")
    public ResponseEntity<NoteResponse> updateNote(
            @PathVariable Long id,
            @Valid @RequestBody NoteRequest request) {

        return ResponseEntity.ok(noteService.updateNote(id, request));
    }

    // PATCH /api/notes/{id}/archive  → toggle archived status
    // Using PATCH because we're only changing one field, not the whole resource
    @PatchMapping("/{id}/archive")
    public ResponseEntity<NoteResponse> toggleArchive(@PathVariable Long id) {
        return ResponseEntity.ok(noteService.toggleArchive(id));
    }

    // DELETE /api/notes/{id}  → returns 204 No Content (nothing to return after delete)
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteNote(@PathVariable Long id) {
        noteService.deleteNote(id);
        return ResponseEntity.noContent().build();
    }
}
