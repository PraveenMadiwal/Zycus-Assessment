package com.zycus.delivery.ai.parser;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.zycus.delivery.dto.ai.AiRecommendationResponse;
import org.springframework.stereotype.Component;

@Component
public class AiJsonParser {

    private final ObjectMapper objectMapper;

    public AiJsonParser(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    public AiRecommendationResponse parse(String json) {
        try {
            JsonNode node = objectMapper.readTree(json.replace("```json", "").replace("```", "").trim());
            AiRecommendationResponse response = new AiRecommendationResponse();
            response.setAgentId(node.path("agentId").asText());
            response.setConfidence(node.path("confidence").asDouble());
            response.setReasoning(node.path("reasoning").asText());
            return response;
        } catch (Exception ex) {
            throw new IllegalArgumentException("Invalid AI recommendation JSON", ex);
        }
    }
}
