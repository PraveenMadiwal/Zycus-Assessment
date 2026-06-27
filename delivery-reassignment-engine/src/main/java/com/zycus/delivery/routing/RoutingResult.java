package com.zycus.delivery.routing;

import com.zycus.delivery.entity.Agent;
import lombok.Builder;
import lombok.Value;

@Value
@Builder
public class RoutingResult {
    Agent agent;
    double confidence;
    String reasoning;
    String strategy;
}
