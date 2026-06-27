package com.zycus.delivery.dto.request;

import com.zycus.delivery.enums.AgentStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class UpdateAgentStatusRequest {
    @NotNull
    private AgentStatus status;
}
