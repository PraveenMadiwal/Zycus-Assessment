package com.zycus.delivery.service.impl;

import com.zycus.delivery.entity.Agent;
import com.zycus.delivery.entity.Order;
import com.zycus.delivery.enums.TriggerReason;
import com.zycus.delivery.repository.AgentRepository;
import com.zycus.delivery.routing.RoutingContext;
import com.zycus.delivery.routing.RoutingEngine;
import com.zycus.delivery.routing.RoutingResult;
import com.zycus.delivery.service.AdminService;
import com.zycus.delivery.service.RoutingService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class RoutingServiceImpl implements RoutingService {

    private final AgentRepository agentRepository;
    private final RoutingEngine routingEngine;
    private final AdminService adminService;

    @Override
    public RoutingResult route(Order order, Agent currentAgent, TriggerReason triggerReason) {
        RoutingContext context = RoutingContext.builder()
                .order(order)
                .currentAgent(currentAgent)
                .candidates(agentRepository.findAll())
                .triggerReason(triggerReason)
                .build();
        return routingEngine.route(adminService.getStrategy(), context);
    }
}
