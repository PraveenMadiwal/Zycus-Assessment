package com.zycus.delivery.service.impl;

import com.zycus.delivery.dto.response.SuggestionResponse;
import com.zycus.delivery.entity.Agent;
import com.zycus.delivery.entity.Order;
import com.zycus.delivery.entity.ReassignmentSuggestion;
import com.zycus.delivery.enums.OrderStatus;
import com.zycus.delivery.enums.SuggestionStatus;
import com.zycus.delivery.enums.TriggerReason;
import com.zycus.delivery.exception.ResourceNotFoundException;
import com.zycus.delivery.repository.AgentRepository;
import com.zycus.delivery.repository.OrderRepository;
import com.zycus.delivery.repository.SuggestionRepository;
import com.zycus.delivery.routing.RoutingResult;
import com.zycus.delivery.service.ReplanningService;
import com.zycus.delivery.service.RoutingService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ReplanningServiceImpl implements ReplanningService {

    private final AgentRepository agentRepository;
    private final OrderRepository orderRepository;
    private final SuggestionRepository suggestionRepository;
    private final RoutingService routingService;

    @Override
    @Transactional
    public List<SuggestionResponse> createSuggestionsForOfflineAgent(Long agentId) {
        Agent offlineAgent = agentRepository.findById(agentId)
                .orElseThrow(() -> new ResourceNotFoundException("Agent not found: " + agentId));
        return orderRepository.findByAssignedAgentAndStatus(offlineAgent, OrderStatus.ASSIGNED).stream()
                .map(order -> createSuggestion(order, offlineAgent, TriggerReason.AGENT_OFFLINE))
                .toList();
    }

    @Override
    @Transactional
    public SuggestionResponse createSuggestion(Order order, Agent currentAgent, TriggerReason triggerReason) {
        RoutingResult routingResult = routingService.route(order, currentAgent, triggerReason);
        ReassignmentSuggestion suggestion = ReassignmentSuggestion.builder()
                .order(order)
                .currentAgent(currentAgent)
                .suggestedAgent(routingResult.getAgent())
                .confidence(routingResult.getConfidence())
                .reasoning(routingResult.getReasoning())
                .status(SuggestionStatus.PENDING)
                .triggerReason(triggerReason)
                .build();
        order.setStatus(OrderStatus.REASSIGNMENT_PENDING);
        orderRepository.save(order);
        return toResponse(suggestionRepository.save(suggestion));
    }

    private SuggestionResponse toResponse(ReassignmentSuggestion suggestion) {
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
