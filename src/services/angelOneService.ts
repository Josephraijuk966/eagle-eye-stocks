
import { supabase } from "@/integrations/supabase/client";
import { Stock, MarketIndex, Order, Holding, Portfolio } from "@/types";

// Angel One API service for stock market data
class AngelOneService {
  private apiKey: string | null = null;
  private baseUrl: string = "https://apiconnect.angelbroking.com";
  private token: string | null = null;
  
  // Initialize with API key
  async initialize() {
    try {
      const storedApiKey = localStorage.getItem('angelone_api_key');
      
      if (storedApiKey) {
        this.apiKey = storedApiKey;
        await this.generateSessionToken();
        return true;
      }
      
      return false;
    } catch (error) {
      console.error("Failed to initialize Angel One service:", error);
      return false;
    }
  }
  
  // Set API key
  setApiKey(apiKey: string) {
    this.apiKey = apiKey;
    localStorage.setItem('angelone_api_key', apiKey);
    // Try to generate session token immediately
    this.generateSessionToken();
  }

  // Generate session token (simulated for now)
  private async generateSessionToken() {
    try {
      if (!this.apiKey) return false;
      
      // In a real implementation, we would make an API call to get a token
      // For now, we'll simulate it
      this.token = `${this.apiKey}-simulated-token-${Date.now()}`;
      localStorage.setItem('angelone_token', this.token);
      return true;
    } catch (error) {
      console.error("Failed to generate session token:", error);
      return false;
    }
  }

  // Helper for API requests
  private async makeApiRequest<T>(
    endpoint: string, 
    method: 'GET' | 'POST' = 'GET',
    body?: any
  ): Promise<T> {
    try {
      // Ensure we have a token
      if (!this.token && !await this.generateSessionToken()) {
        throw new Error("Not authenticated");
      }

      // In a real implementation, make the API call
      // For now, return mock data based on the endpoint
      console.log(`[Angel One API] ${method} ${endpoint}`, body);
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      if (endpoint.includes('market/v1/quote')) {
        return this.getMockStocks(body?.symbols || []) as unknown as T;
      } else if (endpoint.includes('market/v1/indices')) {
        return this.getMockIndices() as unknown as T;
      } else if (endpoint.includes('order/v1/getOrderHistory')) {
        return this.getMockOrders() as unknown as T;
      } else if (endpoint.includes('portfolio/v1/holdings')) {
        return this.getMockHoldings() as unknown as T;
      }
      
      throw new Error(`Endpoint not mocked: ${endpoint}`);
    } catch (error) {
      console.error(`API request failed for ${endpoint}:`, error);
      throw error;
    }
  }
  
  // Get market data
  async getMarketData(symbols: string[]): Promise<Stock[]> {
    try {
      return await this.makeApiRequest<Stock[]>('/rest/secure/angelbroking/market/v1/quote', 'POST', {
        symbols: symbols,
        mode: 'FULL'
      });
    } catch (error) {
      console.error("Error fetching market data:", error);
      // Return mock data as fallback
      return this.getMockStocks(symbols);
    }
  }
  
  // Get market indices
  async getMarketIndices(): Promise<MarketIndex[]> {
    try {
      return await this.makeApiRequest<MarketIndex[]>('/rest/secure/angelbroking/market/v1/indices');
    } catch (error) {
      console.error("Error fetching market indices:", error);
      return this.getMockIndices();
    }
  }

  // Get order history
  async getOrderHistory(): Promise<Order[]> {
    try {
      return await this.makeApiRequest<Order[]>('/rest/secure/angelbroking/order/v1/getOrderHistory');
    } catch (error) {
      console.error("Error fetching order history:", error);
      return this.getMockOrders();
    }
  }

  // Get portfolio holdings
  async getHoldings(): Promise<Holding[]> {
    try {
      return await this.makeApiRequest<Holding[]>('/rest/secure/angelbroking/portfolio/v1/holdings');
    } catch (error) {
      console.error("Error fetching holdings:", error);
      return this.getMockHoldings();
    }
  }

  // Get overall portfolio
  async getPortfolio(): Promise<Portfolio> {
    try {
      const holdings = await this.getHoldings();
      const totalValue = holdings.reduce((sum, holding) => sum + holding.value, 0);
      const totalPnl = holdings.reduce((sum, holding) => sum + holding.pnl, 0);
      const pnlPercent = totalValue > 0 ? (totalPnl / totalValue) * 100 : 0;
      
      return {
        value: totalValue,
        dayChange: totalPnl,
        dayChangePercent: pnlPercent,
        holdings: holdings
      };
    } catch (error) {
      console.error("Error fetching portfolio:", error);
      
      const holdings = this.getMockHoldings();
      const totalValue = holdings.reduce((sum, holding) => sum + holding.value, 0);
      const totalPnl = holdings.reduce((sum, holding) => sum + holding.pnl, 0);
      const pnlPercent = totalValue > 0 ? (totalPnl / totalValue) * 100 : 0;
      
      return {
        value: totalValue,
        dayChange: totalPnl,
        dayChangePercent: pnlPercent,
        holdings: holdings
      };
    }
  }

  // Place order (simulated for now)
  async placeOrder(orderParams: {
    symbol: string;
    exchange: string;
    quantity: number;
    price?: number;
    type: 'MARKET' | 'LIMIT';
    side: 'BUY' | 'SELL';
  }): Promise<{ success: boolean, orderId?: string, message?: string }> {
    try {
      // In a real implementation, make API call to place order
      console.log(`[Angel One API] Placing order:`, orderParams);
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Simulate success
      return {
        success: true,
        orderId: `ORD${Math.floor(Math.random() * 1000000)}`,
        message: 'Order placed successfully'
      };
    } catch (error) {
      console.error("Error placing order:", error);
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }
  
  // Mock data generators
  private getMockStocks(symbols: string[]): Stock[] {
    const allStocks: Stock[] = [
      {
        id: "1",
        symbol: "RELIANCE",
        name: "Reliance Industries",
        currentPrice: 2456.75,
        previousClose: 2425.50,
        change: 31.25,
        changePercent: 1.29,
      },
      {
        id: "2",
        symbol: "TCS",
        name: "Tata Consultancy Services",
        currentPrice: 3500.50,
        previousClose: 3480.25,
        change: 20.25,
        changePercent: 0.58,
      },
      {
        id: "3",
        symbol: "INFY",
        name: "Infosys",
        currentPrice: 1456.25,
        previousClose: 1490.75,
        change: -34.5,
        changePercent: -2.31,
      },
      {
        id: "4",
        symbol: "HDFCBANK",
        name: "HDFC Bank",
        currentPrice: 1650.80,
        previousClose: 1645.30,
        change: 5.5,
        changePercent: 0.33,
      },
      {
        id: "5",
        symbol: "ICICIBANK",
        name: "ICICI Bank",
        currentPrice: 945.60,
        previousClose: 940.25,
        change: 5.35,
        changePercent: 0.57,
      },
      {
        id: "6",
        symbol: "HINDUNILVR",
        name: "Hindustan Unilever",
        currentPrice: 2756.45,
        previousClose: 2780.10,
        change: -23.65,
        changePercent: -0.85,
      },
      {
        id: "7",
        symbol: "BAJFINANCE",
        name: "Bajaj Finance",
        currentPrice: 7235.50,
        previousClose: 7300.75,
        change: -65.25,
        changePercent: -0.89,
      }
    ];
    
    if (symbols.length === 0) {
      return allStocks;
    }
    
    return allStocks.filter(stock => symbols.includes(stock.symbol));
  }
  
  private getMockIndices(): MarketIndex[] {
    return [
      {
        id: "nifty50",
        name: "NIFTY 50",
        value: 22143.75,
        change: 156.35,
        changePercent: 0.71,
      },
      {
        id: "sensex",
        name: "SENSEX",
        value: 72350.20,
        change: 421.34,
        changePercent: 0.59,
      },
      {
        id: "niftybank",
        name: "NIFTY BANK",
        value: 47250.45,
        change: -120.75,
        changePercent: -0.25,
      },
    ];
  }

  private getMockOrders(): Order[] {
    const now = new Date();
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    const twoDaysAgo = new Date(now);
    twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
    
    return [
      {
        id: "ord1",
        symbol: "RELIANCE",
        exchange: "NSE",
        quantity: 10,
        price: 2456.75,
        type: "MARKET",
        side: "BUY",
        status: "FILLED",
        createdAt: yesterday,
      },
      {
        id: "ord2",
        symbol: "TCS",
        exchange: "NSE",
        quantity: 5,
        price: 3500.50,
        type: "LIMIT",
        side: "BUY",
        status: "OPEN",
        createdAt: now,
      },
      {
        id: "ord3",
        symbol: "INFY",
        exchange: "NSE",
        quantity: 15,
        price: 1490.75,
        type: "STOP_LIMIT",
        side: "SELL",
        status: "CANCELED",
        createdAt: twoDaysAgo,
      }
    ];
  }

  private getMockHoldings(): Holding[] {
    return [
      {
        symbol: "RELIANCE",
        name: "Reliance Industries",
        quantity: 10,
        averagePrice: 2400.50,
        currentPrice: 2456.75,
        value: 24567.50,
        pnl: 562.50,
        pnlPercent: 2.34,
      },
      {
        symbol: "TCS",
        name: "Tata Consultancy Services",
        quantity: 5,
        averagePrice: 3450.25,
        currentPrice: 3500.50,
        value: 17502.50,
        pnl: 251.25,
        pnlPercent: 1.46,
      },
      {
        symbol: "HDFCBANK",
        name: "HDFC Bank",
        quantity: 15,
        averagePrice: 1620.30,
        currentPrice: 1650.80,
        value: 24762.00,
        pnl: 457.50,
        pnlPercent: 1.88,
      }
    ];
  }
}

// Export singleton instance
export const angelOneService = new AngelOneService();
