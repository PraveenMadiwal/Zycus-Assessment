package com.zycus.delivery.dto.request;

import com.zycus.delivery.enums.AgentStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class CreateAgentRequest {
    @NotBlank
    private String agentCode;

    @NotBlank
    private String name;

    @NotNull
    private AgentStatus status;
}
