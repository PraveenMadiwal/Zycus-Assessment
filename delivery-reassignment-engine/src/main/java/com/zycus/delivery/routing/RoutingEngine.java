package com.zycus.delivery.routing;

import com.zycus.delivery.enums.RoutingStrategyType;
import com.zycus.delivery.routing.strategy.RoutingStrategy;
import org.springframework.stereotype.Component;

import java.util.EnumMap;
import java.util.List;
import java.util.Map;

@Component
public class RoutingEngine {

    private final Map<RoutingStrategyType, RoutingStrategy> strategies = new EnumMap<>(RoutingStrategyType.class);

    public RoutingEngine(List<RoutingStrategy> routingStrategies) {
        routingStrategies.forEach(strategy -> strategies.put(strategy.type(), strategy));
    }

    public RoutingResult route(RoutingStrategyType strategyType, RoutingContext context) {
        return strategies.getOrDefault(strategyType, strategies.get(RoutingStrategyType.RULE_BASED)).route(context);
    }
}
