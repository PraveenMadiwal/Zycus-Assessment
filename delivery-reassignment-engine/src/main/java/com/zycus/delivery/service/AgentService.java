package com.zycus.delivery.service;

import com.zycus.delivery.dto.request.UpdateAgentStatusRequest;
import com.zycus.delivery.dto.response.AgentResponse;

import java.util.List;

public interface AgentService {
    List<AgentResponse> getAgents();
    AgentResponse updateStatus(Long id, UpdateAgentStatusRequest request);
}
