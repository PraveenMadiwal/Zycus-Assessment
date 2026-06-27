package com.zycus.delivery.ai.validator;

import com.zycus.delivery.dto.ai.AiRecommendationResponse;
import org.springframework.stereotype.Component;

@Component
public class AiRecommendationValidator {
    public boolean isValid(AiRecommendationResponse response) {
        return response != null
                && response.getAgentId() != null
                && !response.getAgentId().isBlank()
                && response.getConfidence() >= 0.0
                && response.getConfidence() <= 1.0;
    }
}
