package com.zycus.delivery.dto.request;

import com.zycus.delivery.enums.SuggestionStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class SuggestionDecisionRequest {
    @NotNull
    private SuggestionStatus status;
}
