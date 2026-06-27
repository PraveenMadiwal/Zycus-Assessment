package com.zycus.delivery.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RoutingStrategyConfig {

    @Bean
    public OpenAPI deliveryReassignmentOpenApi() {
        return new OpenAPI().info(new Info()
                .title("Delivery Reassignment Engine API")
                .version("1.0.0")
                .description("Agent, order, routing strategy, and reassignment suggestion APIs."));
    }
}
