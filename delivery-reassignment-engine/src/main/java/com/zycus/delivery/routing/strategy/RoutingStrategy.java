package com.zycus.delivery.routing.strategy;

import com.zycus.delivery.enums.RoutingStrategyType;
import com.zycus.delivery.routing.RoutingContext;
import com.zycus.delivery.routing.RoutingResult;

public interface RoutingStrategy {
    RoutingStrategyType type();
    RoutingResult route(RoutingContext context);
}
