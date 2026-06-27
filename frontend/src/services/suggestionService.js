import api from "../api/api";

const suggestionService = {

  getSuggestions() {
    return api.get("/suggestions");
  },

  updateSuggestion(id, status) {
    return api.patch(`/suggestions/${id}`, {
      status,
    });
  },

};

export default suggestionService;