package com.zycus.delivery.service.impl;

import com.zycus.delivery.enums.RoutingStrategyType;
import com.zycus.delivery.service.AdminService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.concurrent.atomic.AtomicReference;

@Service
public class AdminServiceImpl implements AdminService {

    private final AtomicReference<RoutingStrategyType> strategy;

    public AdminServiceImpl(@Value("${app.routing.strategy:RULE_BASED}") RoutingStrategyType initialStrategy) {
        this.strategy = new AtomicReference<>(initialStrategy);
    }

    @Override
    public RoutingStrategyType getStrategy() {
        return strategy.get();
    }

    @Override
    public RoutingStrategyType setStrategy(RoutingStrategyType strategyType) {
        strategy.set(strategyType);
        return strategy.get();
    }
}
