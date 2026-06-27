package com.zycus.delivery.entity;

import com.zycus.delivery.enums.SuggestionStatus;
import com.zycus.delivery.enums.TriggerReason;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "reassignment_suggestions")
public class ReassignmentSuggestion extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_id", nullable = false)
    private Order order;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "current_agent_id", nullable = false)
    private Agent currentAgent;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "suggested_agent_id", nullable = false)
    private Agent suggestedAgent;

    @Column(nullable = false)
    private double confidence;

    @Column(nullable = false, length = 1000)
    private String reasoning;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 40)
    private SuggestionStatus status;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 40)
    private TriggerReason triggerReason;
}
