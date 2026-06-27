package com.zycus.delivery.mapper;

import com.zycus.delivery.dto.response.SuggestionResponse;
import com.zycus.delivery.entity.ReassignmentSuggestion;
import org.springframework.stereotype.Component;

@Component
public class SuggestionMapper {
    public SuggestionResponse toResponse(ReassignmentSuggestion suggestion) {
        return SuggestionResponse.builder()
                .id(suggestion.getId())
                .orderId(suggestion.getOrder().getId())
                .orderCode(suggestion.getOrder().getOrderCode())
                .currentAgentId(suggestion.getCurrentAgent().getId())
                .currentAgentCode(suggestion.getCurrentAgent().getAgentCode())
                .suggestedAgentId(suggestion.getSuggestedAgent().getId())
                .suggestedAgentCode(suggestion.getSuggestedAgent().getAgentCode())
                .confidence(suggestion.getConfidence())
                .reasoning(suggestion.getReasoning())
                .status(suggestion.getStatus())
                .triggerReason(suggestion.getTriggerReason())
                .createdAt(suggestion.getCreatedAt())
                .build();
    }
}
