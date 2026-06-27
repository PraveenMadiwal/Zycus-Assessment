package com.zycus.delivery.service;

import com.zycus.delivery.dto.request.SuggestionDecisionRequest;
import com.zycus.delivery.dto.response.SuggestionResponse;

import java.util.List;

public interface SuggestionService {
    List<SuggestionResponse> getSuggestions();
    SuggestionResponse decide(Long id, SuggestionDecisionRequest request);
}
