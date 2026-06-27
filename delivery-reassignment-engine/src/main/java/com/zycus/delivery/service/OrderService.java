package com.zycus.delivery.service;

import com.zycus.delivery.dto.request.CreateOrderRequest;
import com.zycus.delivery.dto.response.OrderResponse;
import com.zycus.delivery.dto.response.SuggestionResponse;

import java.util.List;

public interface OrderService {
    OrderResponse createOrder(CreateOrderRequest request);
    List<OrderResponse> getOrders();
    SuggestionResponse suggest(Long orderId);
}
