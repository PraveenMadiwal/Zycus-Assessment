package com.zycus.delivery.listener;

import com.zycus.delivery.events.AgentWentOfflineEvent;
import com.zycus.delivery.service.ReplanningService;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;
import org.springframework.transaction.event.TransactionPhase;
import org.springframework.transaction.event.TransactionalEventListener;

@Component
@RequiredArgsConstructor
public class AgentOfflineEventListener {

    private final ReplanningService replanningService;

    @Async("applicationTaskExecutor")
    @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
    public void onAgentWentOffline(AgentWentOfflineEvent event) {
        replanningService.createSuggestionsForOfflineAgent(event.agentId());
    }
}
