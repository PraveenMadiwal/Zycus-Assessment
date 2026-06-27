package com.zycus.delivery.routing.strategy;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.zycus.delivery.entity.Agent;
import com.zycus.delivery.enums.AgentStatus;
import com.zycus.delivery.enums.RoutingStrategyType;
import com.zycus.delivery.exception.AiException;
import com.zycus.delivery.routing.RoutingContext;
import com.zycus.delivery.routing.RoutingResult;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import java.util.List;

@Component
public class AiRoutingStrategy implements RoutingStrategy {

    private final RuleBasedRoutingStrategy fallback;
    private final ObjectMapper objectMapper;
    private final RestClient restClient;
    private final String apiKey;
    private final String model;
    private final String urlTemplate;

    public AiRoutingStrategy(
            RuleBasedRoutingStrategy fallback,
            ObjectMapper objectMapper,
            @Value("${app.gemini.api-key:}") String apiKey,
            @Value("${app.gemini.model:gemini-1.5-flash}") String model,
            @Value("${app.gemini.url}") String urlTemplate) {
        this.fallback = fallback;
        this.objectMapper = objectMapper;
        this.apiKey = apiKey;
        this.model = model;
        this.urlTemplate = urlTemplate;
        this.restClient = RestClient.builder().build();
    }

    @Override
    public RoutingStrategyType type() {
        return RoutingStrategyType.AI;
    }

    @Override
    public RoutingResult route(RoutingContext context) {
        if (apiKey == null || apiKey.isBlank()) {
            return fallbackWithReason(context, "Gemini API key not configured.");
        }

        try {
            String raw = callGemini(context);
            JsonNode recommendation = parseRecommendation(raw);
            Long agentId = recommendation.path("agentId").asLong();
            double confidence = recommendation.path("confidence").asDouble(0.75);
            String reasoning = recommendation.path("reasoning").asText("Gemini selected the best available agent.");

            Agent selected = context.getCandidates().stream()
                    .filter(agent -> agent.getId().equals(agentId))
                    .filter(agent -> agent.getStatus() == AgentStatus.AVAILABLE)
                    .findFirst()
                    .orElseThrow(() -> new AiException("Gemini returned an invalid or unavailable agentId"));

            return RoutingResult.builder()
                    .agent(selected)
                    .confidence(confidence)
                    .reasoning(reasoning)
                    .strategy(type().name())
                    .build();
        } catch (RuntimeException ex) {
            return fallbackWithReason(context, "AI routing failed: " + ex.getMessage());
        }
    }

    private RoutingResult fallbackWithReason(RoutingContext context, String reason) {
        RoutingResult result = fallback.route(context);
        return RoutingResult.builder()
                .agent(result.getAgent())
                .confidence(result.getConfidence())
                .reasoning(reason + " Fallback applied. " + result.getReasoning())
                .strategy("AI_FALLBACK_RULE_BASED")
                .build();
    }

    private String callGemini(RoutingContext context) {
        String url = String.format(urlTemplate, model, apiKey);
        String body = buildRequest(context);
        return restClient.post()
                .uri(url)
                .contentType(MediaType.APPLICATION_JSON)
                .body(body)
                .retrieve()
                .body(String.class);
    }

    private String buildRequest(RoutingContext context) {
        StringBuilder prompt = new StringBuilder();
        prompt.append("Return only JSON with fields agentId, confidence, reasoning. ");
        prompt.append("Pick one AVAILABLE replacement agent for order ")
                .append(context.getOrder().getOrderCode())
                .append(". Current agent ")
                .append(context.getCurrentAgent().getId())
                .append(" is unavailable. Candidates: ");
        for (Agent agent : context.getCandidates()) {
            prompt.append("{agentId:").append(agent.getId())
                    .append(", code:").append(agent.getAgentCode())
                    .append(", status:").append(agent.getStatus())
                    .append(", activeOrderCount:").append(agent.getActiveOrderCount())
                    .append("}");
        }
        String escaped = prompt.toString().replace("\"", "\\\"");
        return """
                {
                  "contents": [
                    {
                      "parts": [
                        {"text": "%s"}
                      ]
                    }
                  ]
                }
                """.formatted(escaped);
    }

    private JsonNode parseRecommendation(String geminiResponse) {
        try {
            JsonNode root = objectMapper.readTree(geminiResponse);
            String text = root.path("candidates").path(0).path("content").path("parts").path(0).path("text").asText();
            String json = text.replace("```json", "").replace("```", "").trim();
            JsonNode recommendation = objectMapper.readTree(json);
            List<String> required = List.of("agentId", "confidence", "reasoning");
            for (String field : required) {
                if (!recommendation.hasNonNull(field)) {
                    throw new AiException("AI response missing field: " + field);
                }
            }
            return recommendation;
        } catch (Exception ex) {
            throw new AiException("Unable to parse Gemini response", ex);
        }
    }
}
