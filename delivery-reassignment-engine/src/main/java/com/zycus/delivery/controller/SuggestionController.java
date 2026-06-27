package com.zycus.delivery.controller;

import com.zycus.delivery.dto.request.SuggestionDecisionRequest;
import com.zycus.delivery.dto.response.SuggestionResponse;
import com.zycus.delivery.service.SuggestionService;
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
@RequestMapping("/api/suggestions")
public class SuggestionController {

    private final SuggestionService suggestionService;

    @GetMapping
    public List<SuggestionResponse> getSuggestions() {
        return suggestionService.getSuggestions();
    }

    @PatchMapping("/{id}")
    public SuggestionResponse decide(@PathVariable Long id, @Valid @RequestBody SuggestionDecisionRequest request) {
        return suggestionService.decide(id, request);
    }
}
