package com.zycus.delivery.service;

import com.zycus.delivery.dto.response.SuggestionResponse;
import com.zycus.delivery.entity.Agent;
import com.zycus.delivery.entity.Order;
import com.zycus.delivery.enums.TriggerReason;

import java.util.List;

public interface ReplanningService {
    List<SuggestionResponse> createSuggestionsForOfflineAgent(Long agentId);
    SuggestionResponse createSuggestion(Order order, Agent currentAgent, TriggerReason triggerReason);
}
