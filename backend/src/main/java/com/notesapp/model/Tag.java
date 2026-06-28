package com.notesapp.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.HashSet;
import java.util.Set;

/**
 * Represents a category/tag that can be attached to notes.
 *
 * Tag names are unique — you can't have two tags called "Work".
 * The mappedBy points to the field in Note that owns this relationship.
 */
@Entity
@Table(name = "tags")
@Getter
@Setter
@NoArgsConstructor
public class Tag {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;

    // mappedBy = "tags" refers to the field name in the Note class
    // This side of the relationship doesn't own the join table
    @ManyToMany(mappedBy = "tags", fetch = FetchType.LAZY)
    private Set<Note> notes = new HashSet<>();

    public Tag(String name) {
        this.name = name;
    }
}
