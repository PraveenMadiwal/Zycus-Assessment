import api from "../api/api";

const adminService = {

  getRoutingStrategy() {
    return api.get("/admin/routing-strategy");
  },

  updateRoutingStrategy(strategy) {
    return api.put("/admin/routing-strategy", {
      strategy,
    });
  },

};

export default adminService;