package com.zycus.delivery.mapper;

import com.zycus.delivery.dto.response.AgentResponse;
import com.zycus.delivery.entity.Agent;
import org.springframework.stereotype.Component;

@Component
public class AgentMapper {
    public AgentResponse toResponse(Agent agent) {
        return AgentResponse.builder()
                .id(agent.getId())
                .agentCode(agent.getAgentCode())
                .name(agent.getName())
                .status(agent.getStatus())
                .activeOrderCount(agent.getActiveOrderCount())
                .build();
    }
}
