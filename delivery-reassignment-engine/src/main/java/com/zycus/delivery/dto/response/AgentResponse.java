package com.zycus.delivery.dto.response;

import com.zycus.delivery.enums.AgentStatus;
import lombok.Builder;
import lombok.Value;

@Value
@Builder
public class AgentResponse {
    Long id;
    String agentCode;
    String name;
    AgentStatus status;
    int activeOrderCount;
}
