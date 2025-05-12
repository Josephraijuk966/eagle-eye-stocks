
export interface User {
  id: string;
  name: string;
  email: string;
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

export interface MarketIndex {
  id: string;
  name: string;
  value: number;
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

export interface ChartTimeRange {
  value: string;
  label: string;
}

export interface OrderType {
  value: "market" | "limit" | "stopLoss";
  label: string;
}

export interface TradeAction {
  type: "buy" | "sell";
  label: string;
}
