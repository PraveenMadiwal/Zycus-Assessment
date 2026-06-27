package com.zycus.delivery.service.impl;

import com.zycus.delivery.dto.request.SuggestionDecisionRequest;
import com.zycus.delivery.dto.response.SuggestionResponse;
import com.zycus.delivery.entity.Agent;
import com.zycus.delivery.entity.Order;
import com.zycus.delivery.entity.ReassignmentSuggestion;
import com.zycus.delivery.enums.OrderStatus;
import com.zycus.delivery.enums.SuggestionStatus;
import com.zycus.delivery.exception.InvalidRequestException;
import com.zycus.delivery.exception.ResourceNotFoundException;
import com.zycus.delivery.repository.AgentRepository;
import com.zycus.delivery.repository.OrderRepository;
import com.zycus.delivery.repository.SuggestionRepository;
import com.zycus.delivery.service.SuggestionService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SuggestionServiceImpl implements SuggestionService {

    private final SuggestionRepository suggestionRepository;
    private final AgentRepository agentRepository;
    private final OrderRepository orderRepository;

    @Override
    @Transactional(readOnly = true)
    public List<SuggestionResponse> getSuggestions() {
        return suggestionRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Override
    @Transactional
    public SuggestionResponse decide(Long id, SuggestionDecisionRequest request) {
        ReassignmentSuggestion suggestion = suggestionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Suggestion not found: " + id));
        if (suggestion.getStatus() != SuggestionStatus.PENDING) {
            throw new InvalidRequestException("Suggestion is already " + suggestion.getStatus());
        }
        if (request.getStatus() == SuggestionStatus.ACCEPTED) {
            accept(suggestion);
        } else if (request.getStatus() == SuggestionStatus.REJECTED) {
            suggestion.setStatus(SuggestionStatus.REJECTED);
        } else {
            throw new InvalidRequestException("Decision must be ACCEPTED or REJECTED");
        }
        return toResponse(suggestionRepository.save(suggestion));
    }

    private void accept(ReassignmentSuggestion suggestion) {
        Order order = suggestion.getOrder();
        Agent currentAgent = suggestion.getCurrentAgent();
        Agent suggestedAgent = suggestion.getSuggestedAgent();

        currentAgent.setActiveOrderCount(Math.max(0, currentAgent.getActiveOrderCount() - 1));
        suggestedAgent.setActiveOrderCount(suggestedAgent.getActiveOrderCount() + 1);
        order.setAssignedAgent(suggestedAgent);
        order.setStatus(OrderStatus.REASSIGNED);
        suggestion.setStatus(SuggestionStatus.ACCEPTED);

        agentRepository.save(currentAgent);
        agentRepository.save(suggestedAgent);
        orderRepository.save(order);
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
