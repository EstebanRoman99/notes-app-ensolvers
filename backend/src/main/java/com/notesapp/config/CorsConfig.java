package com.notesapp.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;

/**
 * CORS configuration — tells Spring Boot which origins are allowed to call our API.
 *
 * In dev: the Vite dev server on localhost:5173.
 * In production: whatever domain you deploy the frontend to.
 * Both are injected via the app.frontend.url property (set in docker-compose.yml).
 */
@Configuration
public class CorsConfig {

    // Reads from application.properties, which reads from the FRONTEND_URL env var
    @Value("${app.frontend.url}")
    private String frontendUrl;

    @Bean
    public CorsFilter corsFilter() {
        CorsConfiguration config = new CorsConfiguration();

        // Allow the frontend origin — never use "*" in production, always be explicit
        config.addAllowedOrigin(frontendUrl);

        // Standard HTTP methods for a REST API
        config.addAllowedMethod("GET");
        config.addAllowedMethod("POST");
        config.addAllowedMethod("PUT");
        config.addAllowedMethod("PATCH");
        config.addAllowedMethod("DELETE");
        config.addAllowedMethod("OPTIONS");

        // Allow all headers (Authorization, Content-Type, etc.)
        config.addAllowedHeader("*");

        // Apply this config to every endpoint in the API
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);

        return new CorsFilter(source);
    }
}
