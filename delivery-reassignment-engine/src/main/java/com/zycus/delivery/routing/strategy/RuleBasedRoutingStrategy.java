package com.zycus.delivery.routing.strategy;

import com.zycus.delivery.entity.Agent;
import com.zycus.delivery.enums.AgentStatus;
import com.zycus.delivery.enums.RoutingStrategyType;
import com.zycus.delivery.exception.RoutingException;
import com.zycus.delivery.routing.RoutingContext;
import com.zycus.delivery.routing.RoutingResult;
import org.springframework.stereotype.Component;

import java.util.Comparator;

@Component
public class RuleBasedRoutingStrategy implements RoutingStrategy {

    @Override
    public RoutingStrategyType type() {
        return RoutingStrategyType.RULE_BASED;
    }

    @Override
    public RoutingResult route(RoutingContext context) {
        Agent selected = context.getCandidates().stream()
                .filter(agent -> agent.getStatus() == AgentStatus.AVAILABLE)
                .filter(agent -> !agent.getId().equals(context.getCurrentAgent().getId()))
                .min(Comparator.comparingInt(Agent::getActiveOrderCount).thenComparing(Agent::getAgentCode))
                .orElseThrow(() -> new RoutingException("No available replacement agent found"));

        return RoutingResult.builder()
                .agent(selected)
                .confidence(0.82)
                .reasoning("Selected available agent with the lowest active order count.")
                .strategy(type().name())
                .build();
    }
}
