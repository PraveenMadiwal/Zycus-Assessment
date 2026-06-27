package com.zycus.delivery.dto.ai;

import lombok.Data;

@Data
public class AiRecommendationResponse {
    private String agentId;
    private double confidence;
    private String reasoning;
}
