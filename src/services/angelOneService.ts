// This file handles Angel One API interactions

// Helper function to handle API responses
const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`API Error: ${response.status} ${text}`);
  }
  return response.json();
};

// Angel One API Service
export const angelOneService = {
  // Get API key from localStorage
  getApiKey: () => localStorage.getItem("angelOneApiKey"),

  // Check if API key is configured
  isConfigured: () => {
    const apiKey = localStorage.getItem("angelOneApiKey");
    return !!apiKey && apiKey.length > 0;
  },
  
  // Save API key to localStorage
  saveApiKey: (apiKey: string) => {
    localStorage.setItem("angelOneApiKey", apiKey);
    return true;
  },
  
  // Clear API key from localStorage
  clearApiKey: () => {
    localStorage.removeItem("angelOneApiKey");
    return true;
  },
  
  // Get user profile details
  getProfileDetails: async () => {
    const apiKey = localStorage.getItem("angelOneApiKey");
    
    // For development, return mock data if no API key
    if (!apiKey) {
      // Mock profile data for development
      return {
        success: true,
        data: {
          name: "John Doe",
          clientcode: "ABC12345",
          emailid: "john.doe@example.com",
          mobileno: "9876543210",
          pan: "ABCDE1234F"
        }
      };
    }
    
    // In a real implementation, this would make an API call to Angel One
    try {
      // Placeholder for real API call
      const response = await fetch("https://apiconnect.angelbroking.com/rest/secure/angelbroking/user/v1/getProfile", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "X-PrivateKey": apiKey,
          // Add other required headers here
        }
      });
      
      return handleResponse(response);
    } catch (error) {
      console.error("Error fetching profile:", error);
      // Fallback to mock data in case of error
      return {
        success: true,
        data: {
          name: "John Doe",
          clientcode: "ABC12345",
          emailid: "john.doe@example.com",
          mobileno: "9876543210",
          pan: "ABCDE1234F"
        }
      };
    }
  },
  
  // Get market data
  getMarketData: async (symbols: string[]) => {
    const apiKey = localStorage.getItem("angelOneApiKey");
    
    // Return mock data for development
    if (!apiKey) {
      return {
        success: true,
        data: [
          {
            symbol: "RELIANCE",
            name: "Reliance Industries",
            currentPrice: 2567.35,
            change: 32.45,
            changePercent: 1.28
          },
          // ... other mock stocks
        ]
      };
    }
    
    // Placeholder for real API call
    try {
      // Implementation would go here
      return {
        success: true,
        data: [
          {
            symbol: "RELIANCE",
            name: "Reliance Industries",
            currentPrice: 2567.35,
            change: 32.45,
            changePercent: 1.28
          },
          // ... other mock stocks
        ]
      };
    } catch (error) {
      console.error("Error fetching market data:", error);
      throw error;
    }
  },
  
  // Get order history
  getOrderHistory: async () => {
    // Implementation similar to other methods
    return {
      success: true,
      data: [] // Mock data or real API response
    };
  },
  
  // Get holdings
  getHoldings: async () => {
    // Implementation similar to other methods
    return {
      success: true,
      data: [] // Mock data or real API response
    };
  },
  
  // Place order
  placeOrder: async (orderParams: any) => {
    // Implementation for placing orders
    return {
      success: true,
      data: { orderId: "mock-order-id" }
    };
  }
};
