interface ApiResponse<T> {
  success: boolean
  data?: T
  message?: string
}

class ApiService {
  private baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001"

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null

    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || "API request failed")
    }

    return data
  }

  // Premium Subscription API
  async subscribeToPremium(subscriptionData: any) {
    return this.request("/api/subscription/premium", {
      method: "POST",
      body: JSON.stringify(subscriptionData),
    })
  }

  async cancelPremiumSubscription() {
    return this.request("/api/subscription/premium/cancel", {
      method: "POST",
    })
  }

  async getSubscriptionStatus() {
    return this.request<any>("/api/subscription/status")
  }

  async getSubscriptionHistory() {
    return this.request<any[]>("/api/subscription/history")
  }

  // Commission & Earnings API
  async getEarnings() {
    return this.request<any>("/api/earnings")
  }

  async getCommissionHistory() {
    return this.request<any[]>("/api/earnings/commission-history")
  }

  async getTransactionCommissions(transactionId: string) {
    return this.request<any>(`/api/earnings/transaction/${transactionId}`)
  }

  // Microcredit API
  async getMicrocredits() {
    return this.request<any[]>("/api/microcredits")
  }

  async applyForMicrocredit(applicationData: any) {
    return this.request("/api/microcredit-applications", {
      method: "POST",
      body: JSON.stringify(applicationData),
    })
  }

  async getMicrocreditApplications() {
    return this.request<any[]>("/api/microcredit-applications/my-applications")
  }

  async getAllMicrocreditApplications() {
    return this.request<any[]>("/api/microcredit-applications")
  }

  async updateMicrocreditApplication(id: string, data: any) {
    return this.request(`/api/microcredit-applications/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  }

  // Market Data API
  async getMarketData(filters?: any) {
    const queryParams = filters ? `?${new URLSearchParams(filters).toString()}` : ""
    return this.request<any[]>(`/api/market${queryParams}`)
  }

  async createMarketData(marketData: any) {
    return this.request("/api/market", {
      method: "POST",
      body: JSON.stringify(marketData),
    })
  }

  // Products API
  async getProducts() {
    return this.request<any[]>("/api/products")
  }

  async createProduct(productData: any) {
    return this.request("/api/products", {
      method: "POST",
      body: JSON.stringify(productData),
    })
  }

  async checkProductLimit() {
    return this.request<any>("/api/products/limit-check")
  }

  // Soil Analysis API
  async getSoilData() {
    return this.request<any[]>("/api/soil-data")
  }

  async createSoilAnalysis(soilData: any) {
    return this.request("/api/soil-data", {
      method: "POST",
      body: JSON.stringify(soilData),
    })
  }

  async createPremiumSoilAnalysis(soilData: any) {
    return this.request("/api/soil-data/premium-analysis", {
      method: "POST",
      body: JSON.stringify(soilData),
    })
  }

  // Guides API
  async getGuides() {
    return this.request<any[]>("/api/guides")
  }

  async getGuide(id: string) {
    return this.request(`/api/guides/${id}`)
  }

  async createGuide(guideData: any) {
    return this.request("/api/guides", {
      method: "POST",
      body: JSON.stringify(guideData),
    })
  }

  async getPremiumGuides() {
    return this.request<any[]>("/api/guides/premium")
  }

  // Publications API
  async getPublications() {
    return this.request<any[]>("/api/publications")
  }

  async createPublication(publicationData: any) {
    return this.request("/api/publications", {
      method: "POST",
      body: JSON.stringify(publicationData),
    })
  }

  async likePublication(publicationId: string) {
    return this.request(`/api/publications/${publicationId}/like`, {
      method: "POST",
    })
  }

  // Orders API
  async getOrders() {
    return this.request<any[]>("/api/orders")
  }

  async createOrder(orderData: any) {
    return this.request("/api/orders", {
      method: "POST",
      body: JSON.stringify(orderData),
    })
  }

  async getOrderWithCommission(orderId: string) {
    return this.request<any>(`/api/orders/${orderId}/with-commission`)
  }

  // AgriBot API
  async sendMessageToAgriBot(message: string) {
    return this.request("/api/agribot/query", {
      method: "POST",
      body: JSON.stringify({ message }),
    })
  }

  async sendPremiumMessageToAgriBot(message: string, context?: any) {
    return this.request("/api/agribot/premium-query", {
      method: "POST",
      body: JSON.stringify({ message, context }),
    })
  }

  async getAgriBotUsageStats() {
    return this.request<any>("/api/agribot/usage-stats")
  }

  // Payment API
  async createCheckoutSession(paymentMethod: string) {
    return this.request("/api/payment/create-checkout-session", {
      method: "POST",
      body: JSON.stringify({ paymentMethod }),
    })
  }

  async initiateOrderPayment(orderId: string, paymentData: any) {
    return this.request(`/api/payment/initiate-order-payment/${orderId}`, {
      method: "POST",
      body: JSON.stringify(paymentData),
    })
  }

  async getPaymentStatus() {
    return this.request("/api/payment/status")
  }

  async initiatePremiumSubscriptionPayment(subscriptionData: any) {
    return this.request("/api/payment/premium-subscription", {
      method: "POST",
      body: JSON.stringify(subscriptionData),
    })
  }

  async connectToRealTimeUpdates() {
    return this.request("/api/websocket/connect", {
      method: "POST",
    })
  }

  async subscribeToMarketUpdates(productTypes: string[]) {
    return this.request("/api/websocket/subscribe-market", {
      method: "POST",
      body: JSON.stringify({ productTypes }),
    })
  }
}

export const apiService = new ApiService()
