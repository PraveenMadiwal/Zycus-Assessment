package com.zycus.delivery.ai.gateway;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class GeminiGateway implements LLMGateway {

    private final RestClient restClient = RestClient.builder().build();
    private final String apiKey;
    private final String model;
    private final String urlTemplate;

    public GeminiGateway(
            @Value("${app.gemini.api-key:}") String apiKey,
            @Value("${app.gemini.model:gemini-1.5-flash}") String model,
            @Value("${app.gemini.url}") String urlTemplate) {
        this.apiKey = apiKey;
        this.model = model;
        this.urlTemplate = urlTemplate;
    }

    @Override
    public String complete(String prompt) {
        if (apiKey == null || apiKey.isBlank()) {
            throw new IllegalStateException("Gemini API key not configured");
        }
        String body = """
                {"contents":[{"parts":[{"text":"%s"}]}]}
                """.formatted(prompt.replace("\"", "\\\""));
        return restClient.post()
                .uri(String.format(urlTemplate, model, apiKey))
                .contentType(MediaType.APPLICATION_JSON)
                .body(body)
                .retrieve()
                .body(String.class);
    }
}
