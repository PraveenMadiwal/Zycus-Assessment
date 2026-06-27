package com.zycus.delivery.routing;

import com.zycus.delivery.entity.Agent;
import com.zycus.delivery.entity.Order;
import com.zycus.delivery.enums.TriggerReason;
import lombok.Builder;
import lombok.Value;

import java.util.List;

@Value
@Builder
public class RoutingContext {
    Order order;
    Agent currentAgent;
    List<Agent> candidates;
    TriggerReason triggerReason;
}
