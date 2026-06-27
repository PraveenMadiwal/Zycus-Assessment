package com.zycus.delivery.service;

import com.zycus.delivery.enums.RoutingStrategyType;

public interface AdminService {
    RoutingStrategyType getStrategy();
    RoutingStrategyType setStrategy(RoutingStrategyType strategyType);
}
