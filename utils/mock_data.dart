
import '../models/stock.dart';

List<MarketIndex> marketIndices = [
  MarketIndex(
    id: '1',
    name: 'NIFTY 50',
    value: 19521.65,
    change: 128.35,
    changePercent: 0.66,
  ),
  MarketIndex(
    id: '2',
    name: 'SENSEX',
    value: 65179.25,
    change: 433.3,
    changePercent: 0.67,
  ),
  MarketIndex(
    id: '3',
    name: 'BANK NIFTY',
    value: 44237.95,
    change: -102.45,
    changePercent: -0.23,
  ),
];

List<Stock> popularStocks = [
  Stock(
    id: '101',
    symbol: 'RELIANCE',
    name: 'Reliance Industries',
    currentPrice: 2432.75,
    previousClose: 2418.20,
    change: 14.55,
    changePercent: 0.60,
  ),
  Stock(
    id: '102',
    symbol: 'TCS',
    name: 'Tata Consultancy Services',
    currentPrice: 3287.45,
    previousClose: 3312.80,
    change: -25.35,
    changePercent: -0.77,
  ),
  Stock(
    id: '103',
    symbol: 'HDFCBANK',
    name: 'HDFC Bank',
    currentPrice: 1567.20,
    previousClose: 1552.85,
    change: 14.35,
    changePercent: 0.92,
  ),
  Stock(
    id: '104',
    symbol: 'INFY',
    name: 'Infosys',
    currentPrice: 1478.55,
    previousClose: 1495.10,
    change: -16.55,
    changePercent: -1.11,
  ),
  Stock(
    id: '105',
    symbol: 'ICICIBANK',
    name: 'ICICI Bank',
    currentPrice: 945.65,
    previousClose: 937.30,
    change: 8.35,
    changePercent: 0.89,
  ),
];

List<WatchlistItem> watchlistItems = [
  WatchlistItem.fromStock(popularStocks[0], DateTime.now()),
  WatchlistItem.fromStock(popularStocks[2], DateTime.now()),
  WatchlistItem.fromStock(popularStocks[4], DateTime.now()),
];

List<ChartData> generateChartData(int days) {
  List<ChartData> data = [];
  DateTime now = DateTime.now();
  double baseValue = 1000 + (500 * (DateTime.now().millisecondsSinceEpoch % 1000) / 1000);
  
  for (int i = days; i >= 0; i--) {
    DateTime date = now.subtract(Duration(days: i));
    
    // Add randomness for realistic chart
    double change = (DateTime(date.year, date.month, date.day).millisecondsSinceEpoch % 1000) / 1000;
    change = (change - 0.48) * 20;
    baseValue += change;
    
    data.add(ChartData(
      time: DateFormat('yyyy-MM-dd').format(date),
      value: (baseValue * 100).round() / 100,
    ));
  }
  
  return data;
}

final List<Map<String, String>> chartTimeRanges = [
  {'value': '1D', 'label': '1D'},
  {'value': '1W', 'label': '1W'},
  {'value': '1M', 'label': '1M'},
  {'value': '3M', 'label': '3M'},
  {'value': '1Y', 'label': '1Y'},
  {'value': '5Y', 'label': '5Y'},
];
