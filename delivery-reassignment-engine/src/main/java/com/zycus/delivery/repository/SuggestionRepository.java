package com.zycus.delivery.repository;

import com.zycus.delivery.entity.ReassignmentSuggestion;
import com.zycus.delivery.enums.SuggestionStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SuggestionRepository extends JpaRepository<ReassignmentSuggestion, Long> {
    List<ReassignmentSuggestion> findByStatus(SuggestionStatus status);
}
