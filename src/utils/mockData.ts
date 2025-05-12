
import { MarketIndex, Stock, WatchlistItem, ChartData } from '../types';

export const marketIndices: MarketIndex[] = [
  {
    id: '1',
    name: 'NIFTY 50',
    value: 19521.65,
    change: 128.35,
    changePercent: 0.66
  },
  {
    id: '2',
    name: 'SENSEX',
    value: 65179.25,
    change: 433.3,
    changePercent: 0.67
  },
  {
    id: '3',
    name: 'BANK NIFTY',
    value: 44237.95,
    change: -102.45,
    changePercent: -0.23
  }
];

export const popularStocks: Stock[] = [
  {
    id: '101',
    symbol: 'RELIANCE',
    name: 'Reliance Industries',
    currentPrice: 2432.75,
    previousClose: 2418.20,
    change: 14.55,
    changePercent: 0.60
  },
  {
    id: '102',
    symbol: 'TCS',
    name: 'Tata Consultancy Services',
    currentPrice: 3287.45,
    previousClose: 3312.80,
    change: -25.35,
    changePercent: -0.77
  },
  {
    id: '103',
    symbol: 'HDFCBANK',
    name: 'HDFC Bank',
    currentPrice: 1567.20,
    previousClose: 1552.85,
    change: 14.35,
    changePercent: 0.92
  },
  {
    id: '104',
    symbol: 'INFY',
    name: 'Infosys',
    currentPrice: 1478.55,
    previousClose: 1495.10,
    change: -16.55,
    changePercent: -1.11
  },
  {
    id: '105',
    symbol: 'ICICIBANK',
    name: 'ICICI Bank',
    currentPrice: 945.65,
    previousClose: 937.30,
    change: 8.35,
    changePercent: 0.89
  }
];

export const watchlistItems: WatchlistItem[] = [
  {
    ...popularStocks[0],
    addedAt: new Date()
  },
  {
    ...popularStocks[2],
    addedAt: new Date()
  },
  {
    ...popularStocks[4],
    addedAt: new Date()
  }
];

export const generateChartData = (days: number): ChartData[] => {
  const data: ChartData[] = [];
  const now = new Date();
  let baseValue = 1000 + Math.random() * 500;
  
  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    // Add some randomness to create realistic looking chart
    const change = (Math.random() - 0.48) * 20;
    baseValue += change;
    
    data.push({
      time: date.toISOString().split('T')[0],
      value: Math.round(baseValue * 100) / 100
    });
  }
  
  return data;
};

export const chartTimeRanges = [
  { value: '1D', label: '1D' },
  { value: '1W', label: '1W' },
  { value: '1M', label: '1M' },
  { value: '3M', label: '3M' },
  { value: '1Y', label: '1Y' },
  { value: '5Y', label: '5Y' }
];

export const orderTypes = [
  { value: 'market', label: 'Market' },
  { value: 'limit', label: 'Limit' },
  { value: 'stopLoss', label: 'Stop Loss' }
];

export const tradeActions = [
  { type: 'buy', label: 'Buy' },
  { type: 'sell', label: 'Sell' }
];
