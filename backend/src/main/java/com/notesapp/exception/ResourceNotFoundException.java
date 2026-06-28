package com.notesapp.exception;

/**
 * Thrown when a requested resource (note, tag) doesn't exist in the database.
 * The GlobalExceptionHandler catches this and returns a 404 response automatically.
 */
public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String resource, Long id) {
        super(resource + " not found with id: " + id);
    }
}
