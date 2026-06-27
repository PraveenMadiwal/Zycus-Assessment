package com.zycus.delivery.repository;

import com.zycus.delivery.entity.Agent;
import com.zycus.delivery.enums.AgentStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AgentRepository extends JpaRepository<Agent, Long> {
    Optional<Agent> findByAgentCode(String agentCode);
    boolean existsByAgentCode(String agentCode);
    List<Agent> findByStatus(AgentStatus status);
}
