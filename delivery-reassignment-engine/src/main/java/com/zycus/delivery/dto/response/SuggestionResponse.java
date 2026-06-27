package com.zycus.delivery.dto.response;

import com.zycus.delivery.enums.SuggestionStatus;
import com.zycus.delivery.enums.TriggerReason;
import lombok.Builder;
import lombok.Value;

import java.time.Instant;

@Value
@Builder
public class SuggestionResponse {
    Long id;
    Long orderId;
    String orderCode;
    Long currentAgentId;
    String currentAgentCode;
    Long suggestedAgentId;
    String suggestedAgentCode;
    double confidence;
    String reasoning;
    SuggestionStatus status;
    TriggerReason triggerReason;
    Instant createdAt;
}
