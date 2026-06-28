package com.notesapp.repository;

import com.notesapp.model.Note;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Data access layer for Notes.
 *
 * JpaRepository already gives us save(), findById(), findAll(), delete(), etc.
 * We only need to define the custom queries that go beyond those basics.
 */
@Repository
public interface NoteRepository extends JpaRepository<Note, Long> {

    // Simple filter by archived status — Spring generates the SQL from the method name
    List<Note> findByArchivedOrderByUpdatedAtDesc(boolean archived);

    /**
     * Filter notes by tag name.
     * JPQL (JPA Query Language) lets us traverse the ManyToMany relationship
     * without writing a raw SQL join ourselves.
     */
    @Query("SELECT DISTINCT n FROM Note n JOIN n.tags t WHERE t.name = :tagName AND n.archived = :archived ORDER BY n.updatedAt DESC")
    List<Note> findByTagNameAndArchived(@Param("tagName") String tagName, @Param("archived") boolean archived);
}
