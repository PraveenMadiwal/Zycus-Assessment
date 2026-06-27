package com.zycus.delivery.mapper;

import com.zycus.delivery.dto.response.OrderResponse;
import com.zycus.delivery.entity.Agent;
import com.zycus.delivery.entity.Order;
import org.springframework.stereotype.Component;

@Component
public class OrderMapper {
    public OrderResponse toResponse(Order order) {
        Agent agent = order.getAssignedAgent();
        return OrderResponse.builder()
                .id(order.getId())
                .orderCode(order.getOrderCode())
                .pickupAddress(order.getPickupAddress())
                .deliveryAddress(order.getDeliveryAddress())
                .status(order.getStatus())
                .agentId(agent.getId())
                .agentCode(agent.getAgentCode())
                .agentName(agent.getName())
                .build();
    }
}
