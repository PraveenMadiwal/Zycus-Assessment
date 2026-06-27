package com.zycus.delivery.util;

import com.zycus.delivery.entity.Agent;
import com.zycus.delivery.entity.Order;
import com.zycus.delivery.enums.AgentStatus;
import com.zycus.delivery.enums.OrderStatus;
import com.zycus.delivery.repository.AgentRepository;
import com.zycus.delivery.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;

@Component
@RequiredArgsConstructor
public class SeedDataLoader implements CommandLineRunner {

    private final AgentRepository agentRepository;
    private final OrderRepository orderRepository;

    @Override
    @Transactional
    public void run(String... args) {
        if (agentRepository.count() > 0 || orderRepository.count() > 0) {
            return;
        }

        Agent agt001 = saveAgent("AGT-001", "Aarav Mehta", AgentStatus.BUSY);
        Agent agt002 = saveAgent("AGT-002", "Diya Sharma", AgentStatus.AVAILABLE);
        Agent agt003 = saveAgent("AGT-003", "Kabir Rao", AgentStatus.AVAILABLE);
        Agent agt004 = saveAgent("AGT-004", "Nisha Patel", AgentStatus.AVAILABLE);
        Agent agt005 = saveAgent("AGT-005", "Vihaan Iyer", AgentStatus.OFFLINE);

        Map<String, Agent> owners = Map.of(
                "ORD-001", agt001,
                "ORD-002", agt001,
                "ORD-003", agt002,
                "ORD-004", agt003,
                "ORD-005", agt004,
                "ORD-006", agt002,
                "ORD-007", agt003,
                "ORD-008", agt001
        );

        List<String> orderCodes = List.of("ORD-001", "ORD-002", "ORD-003", "ORD-004", "ORD-005", "ORD-006", "ORD-007", "ORD-008");
        for (String orderCode : orderCodes) {
            Agent owner = owners.get(orderCode);
            orderRepository.save(Order.builder()
                    .orderCode(orderCode)
                    .pickupAddress("Pickup hub for " + orderCode)
                    .deliveryAddress("Customer address for " + orderCode)
                    .assignedAgent(owner)
                    .status(OrderStatus.ASSIGNED)
                    .build());
            owner.setActiveOrderCount(owner.getActiveOrderCount() + 1);
        }
        agentRepository.saveAll(List.of(agt001, agt002, agt003, agt004, agt005));
    }

    private Agent saveAgent(String code, String name, AgentStatus status) {
        return agentRepository.save(Agent.builder()
                .agentCode(code)
                .name(name)
                .status(status)
                .activeOrderCount(0)
                .build());
    }
}
