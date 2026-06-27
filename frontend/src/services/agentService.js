import api from "../api/api";

const agentService = {

  /**
   * Get all agents
   */
  getAgents() {
    return api.get("/agents");
  },

  /**
   * Update agent status
   */
  updateAgentStatus(id, status) {
    return api.patch(`/agents/${id}/status`, {
      status,
    });
  },

};

export default agentService;