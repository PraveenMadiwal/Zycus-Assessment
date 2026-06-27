package com.zycus.delivery.dto.response;

import com.zycus.delivery.enums.OrderStatus;
import lombok.Builder;
import lombok.Value;

@Value
@Builder
public class OrderResponse {
    Long id;
    String orderCode;
    String pickupAddress;
    String deliveryAddress;
    OrderStatus status;
    Long agentId;
    String agentCode;
    String agentName;
}
