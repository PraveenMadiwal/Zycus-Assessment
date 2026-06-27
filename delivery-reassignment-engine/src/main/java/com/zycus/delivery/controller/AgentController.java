package com.zycus.delivery.controller;

import com.zycus.delivery.dto.request.UpdateAgentStatusRequest;
import com.zycus.delivery.dto.response.AgentResponse;
import com.zycus.delivery.service.AgentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/agents")
public class AgentController {

    private final AgentService agentService;

    @GetMapping
    public List<AgentResponse> getAgents() {
        return agentService.getAgents();
    }

    @PatchMapping("/{id}/status")
    public AgentResponse updateStatus(@PathVariable Long id, @Valid @RequestBody UpdateAgentStatusRequest request) {
        return agentService.updateStatus(id, request);
    }
}
