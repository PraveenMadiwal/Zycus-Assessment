package com.zycus.delivery.service.impl;

import com.zycus.delivery.dto.request.CreateOrderRequest;
import com.zycus.delivery.dto.response.OrderResponse;
import com.zycus.delivery.dto.response.SuggestionResponse;
import com.zycus.delivery.entity.Agent;
import com.zycus.delivery.entity.Order;
import com.zycus.delivery.enums.OrderStatus;
import com.zycus.delivery.enums.TriggerReason;
import com.zycus.delivery.exception.InvalidRequestException;
import com.zycus.delivery.exception.ResourceNotFoundException;
import com.zycus.delivery.repository.AgentRepository;
import com.zycus.delivery.repository.OrderRepository;
import com.zycus.delivery.service.OrderService;
import com.zycus.delivery.service.ReplanningService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final AgentRepository agentRepository;
    private final ReplanningService replanningService;

    @Override
    @Transactional
    public OrderResponse createOrder(CreateOrderRequest request) {
        if (orderRepository.existsByOrderCode(request.getOrderCode())) {
            throw new InvalidRequestException("Order code already exists: " + request.getOrderCode());
        }
        Agent agent = agentRepository.findById(request.getAgentId())
                .orElseThrow(() -> new ResourceNotFoundException("Agent not found: " + request.getAgentId()));
        Order order = Order.builder()
                .orderCode(request.getOrderCode())
                .pickupAddress(request.getPickupAddress())
                .deliveryAddress(request.getDeliveryAddress())
                .assignedAgent(agent)
                .status(OrderStatus.ASSIGNED)
                .build();
        agent.setActiveOrderCount(agent.getActiveOrderCount() + 1);
        agentRepository.save(agent);
        return toResponse(orderRepository.save(order));
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponse> getOrders() {
        return orderRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Override
    @Transactional
    public SuggestionResponse suggest(Long orderId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found: " + orderId));
        return replanningService.createSuggestion(order, order.getAssignedAgent(), TriggerReason.INITIAL);
    }

    private OrderResponse toResponse(Order order) {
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
