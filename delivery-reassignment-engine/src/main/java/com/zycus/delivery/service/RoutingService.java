package com.zycus.delivery.service;

import com.zycus.delivery.entity.Agent;
import com.zycus.delivery.entity.Order;
import com.zycus.delivery.enums.TriggerReason;
import com.zycus.delivery.routing.RoutingResult;

public interface RoutingService {
    RoutingResult route(Order order, Agent currentAgent, TriggerReason triggerReason);
}
