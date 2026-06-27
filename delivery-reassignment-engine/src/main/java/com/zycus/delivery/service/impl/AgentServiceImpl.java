package com.zycus.delivery.service.impl;

import com.zycus.delivery.dto.request.UpdateAgentStatusRequest;
import com.zycus.delivery.dto.response.AgentResponse;
import com.zycus.delivery.entity.Agent;
import com.zycus.delivery.enums.AgentStatus;
import com.zycus.delivery.events.AgentWentOfflineEvent;
import com.zycus.delivery.exception.ResourceNotFoundException;
import com.zycus.delivery.repository.AgentRepository;
import com.zycus.delivery.service.AgentService;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AgentServiceImpl implements AgentService {

    private final AgentRepository agentRepository;
    private final ApplicationEventPublisher eventPublisher;

    @Override
    @Transactional(readOnly = true)
    public List<AgentResponse> getAgents() {
        return agentRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Override
    @Transactional
    public AgentResponse updateStatus(Long id, UpdateAgentStatusRequest request) {
        Agent agent = agentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Agent not found: " + id));
        AgentStatus previous = agent.getStatus();
        agent.setStatus(request.getStatus());
        Agent saved = agentRepository.save(agent);
        if (previous != AgentStatus.OFFLINE && saved.getStatus() == AgentStatus.OFFLINE) {
            eventPublisher.publishEvent(new AgentWentOfflineEvent(saved.getId()));
        }
        return toResponse(saved);
    }

    private AgentResponse toResponse(Agent agent) {
        return AgentResponse.builder()
                .id(agent.getId())
                .agentCode(agent.getAgentCode())
                .name(agent.getName())
                .status(agent.getStatus())
                .activeOrderCount(agent.getActiveOrderCount())
                .build();
    }
}
