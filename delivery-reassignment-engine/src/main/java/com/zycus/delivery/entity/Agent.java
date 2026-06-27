package com.zycus.delivery.entity;

import com.zycus.delivery.enums.AgentStatus;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "agents")
public class Agent extends BaseEntity {

    @Column(nullable = false, unique = true, length = 80)
    private String agentCode;

    @Column(nullable = false, length = 200)
    private String name;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 50)
    private AgentStatus status;

    @Column(nullable = false)
    private int activeOrderCount;

    @Builder.Default
    @OneToMany(mappedBy = "assignedAgent", cascade = CascadeType.ALL)
    private List<Order> orders = new ArrayList<>();

    @Builder.Default
    @OneToMany(mappedBy = "suggestedAgent", cascade = CascadeType.ALL)
    private List<ReassignmentSuggestion> suggestions = new ArrayList<>();
}
