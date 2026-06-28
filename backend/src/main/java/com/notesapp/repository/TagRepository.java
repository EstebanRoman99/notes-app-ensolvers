package com.notesapp.repository;

import com.notesapp.model.Tag;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Data access layer for Tags.
 * findByName lets us look up a tag before creating a duplicate.
 */
@Repository
public interface TagRepository extends JpaRepository<Tag, Long> {

    Optional<Tag> findByName(String name);

    // Finds tags no longer linked to any note — used for cleanup after updates/deletes
    @Query("SELECT t FROM Tag t WHERE t.notes IS EMPTY")
    List<Tag> findOrphanTags();
}
