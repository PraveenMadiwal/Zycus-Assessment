package com.zycus.delivery.controller;

import com.zycus.delivery.enums.RoutingStrategyType;
import com.zycus.delivery.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/admin/routing-strategy")
public class AdminController {

    private final AdminService adminService;

    @GetMapping
    public Map<String, RoutingStrategyType> getStrategy() {
        return Map.of("strategy", adminService.getStrategy());
    }

    @PutMapping
    public Map<String, RoutingStrategyType> setStrategy(@RequestBody Map<String, RoutingStrategyType> request) {
        RoutingStrategyType strategy = request.get("strategy");
        return Map.of("strategy", adminService.setStrategy(strategy));
    }
}
