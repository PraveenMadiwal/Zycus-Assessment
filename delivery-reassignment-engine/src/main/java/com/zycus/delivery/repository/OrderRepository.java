package com.zycus.delivery.repository;

import com.zycus.delivery.entity.Agent;
import com.zycus.delivery.entity.Order;
import com.zycus.delivery.enums.OrderStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface OrderRepository extends JpaRepository<Order, Long> {
    Optional<Order> findByOrderCode(String orderCode);
    boolean existsByOrderCode(String orderCode);
    List<Order> findByAssignedAgentAndStatus(Agent agent, OrderStatus status);
    List<Order> findByStatus(OrderStatus status);
}
