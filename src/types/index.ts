
// Market Data Types
export interface MarketIndex {
  id: string;
  name: string;
  value: number;
  change: number;
  changePercent: number;
}

export interface Stock {
  id: string;
  symbol: string;
  name: string;
  currentPrice: number;
  previousClose: number;
  change: number;
  changePercent: number;
}

export interface WatchlistItem extends Stock {
  addedAt: Date;
}

export interface ChartData {
  time: string;
  value: number;
}

// Chart related types
export interface ChartTimeRange {
  label: string;
  value: string;
  days: number;
}

// User Types
export interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  avatarUrl?: string;
}

export interface UserSettings {
  theme: "light" | "dark";
  language: string;
  notificationsEnabled: boolean;
  biometricEnabled: boolean;
  riskLevel: "low" | "medium" | "high";
}

// Trading Strategy Types
export interface TradingStrategy {
  id: string;
  name: string;
  description?: string;
  parameters: Record<string, any>;
  isActive: boolean;
  createdAt: Date;
}

export interface Order {
  id: string;
  symbol: string;
  exchange: string;
  quantity: number;
  price: number;
  type: "MARKET" | "LIMIT" | "STOP" | "STOP_LIMIT";
  side: "BUY" | "SELL";
  status: "OPEN" | "FILLED" | "CANCELED" | "REJECTED";
  createdAt: Date;
}

export interface Portfolio {
  value: number;
  dayChange: number;
  dayChangePercent: number;
  holdings: Holding[];
}

export interface Holding {
  symbol: string;
  name: string;
  quantity: number;
  averagePrice: number;
  currentPrice: number;
  value: number;
  pnl: number;
  pnlPercent: number;
}

// Angel One API specific types
export interface AngelOneCredentials {
  apiKey: string;
  clientId: string;
  password: string;
  totp?: string;
}

export interface OrderParams {
  symbol: string;
  exchange: string;
  quantity: number;
  price?: number;
  type: "MARKET" | "LIMIT";
  side: "BUY" | "SELL";
}
