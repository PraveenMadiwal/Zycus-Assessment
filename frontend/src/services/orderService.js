import api from "../api/api";

const orderService = {

  getOrders() {
    return api.get("/orders");
  },

  createOrder(order) {
    return api.post("/orders", order);
  },

  generateSuggestion(orderId) {
    return api.post(`/orders/${orderId}/suggest`);
  },

};

export default orderService;