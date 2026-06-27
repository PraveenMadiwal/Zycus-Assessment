package com.zycus.delivery.routing;

import lombok.Builder;
import lombok.Value;

@Value
@Builder
public class RoutingRecommendation {
    Long agentId;
    double confidence;
    String reasoning;
}
