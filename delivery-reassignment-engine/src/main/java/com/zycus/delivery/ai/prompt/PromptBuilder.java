package com.zycus.delivery.ai.prompt;

import com.zycus.delivery.entity.Agent;
import com.zycus.delivery.entity.Order;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class PromptBuilder {
    public String build(Order order, Agent currentAgent, List<Agent> candidates) {
        return "Return JSON {\"agentId\":\"\",\"confidence\":0.91,\"reasoning\":\"\"} for order "
                + order.getOrderCode()
                + " currently assigned to agent "
                + currentAgent.getAgentCode()
                + " using candidates "
                + candidates.stream().map(Agent::getAgentCode).toList();
    }
}
