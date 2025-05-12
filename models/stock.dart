
class Stock {
  final String id;
  final String symbol;
  final String name;
  final double currentPrice;
  final double previousClose;
  final double change;
  final double changePercent;
  
  Stock({
    required this.id,
    required this.symbol,
    required this.name,
    required this.currentPrice,
    required this.previousClose,
    required this.change,
    required this.changePercent,
  });
  
  factory Stock.fromJson(Map<String, dynamic> json) {
    return Stock(
      id: json['id'],
      symbol: json['symbol'],
      name: json['name'],
      currentPrice: json['currentPrice'].toDouble(),
      previousClose: json['previousClose'].toDouble(),
      change: json['change'].toDouble(),
      changePercent: json['changePercent'].toDouble(),
    );
  }
}

class WatchlistItem extends Stock {
  final DateTime addedAt;
  
  WatchlistItem({
    required String id,
    required String symbol,
    required String name,
    required double currentPrice,
    required double previousClose,
    required double change,
    required double changePercent,
    required this.addedAt,
  }) : super(
    id: id,
    symbol: symbol,
    name: name,
    currentPrice: currentPrice,
    previousClose: previousClose,
    change: change,
    changePercent: changePercent,
  );
  
  factory WatchlistItem.fromStock(Stock stock, DateTime addedAt) {
    return WatchlistItem(
      id: stock.id,
      symbol: stock.symbol,
      name: stock.name,
      currentPrice: stock.currentPrice,
      previousClose: stock.previousClose,
      change: stock.change,
      changePercent: stock.changePercent,
      addedAt: addedAt,
    );
  }
}

class MarketIndex {
  final String id;
  final String name;
  final double value;
  final double change;
  final double changePercent;
  
  MarketIndex({
    required this.id,
    required this.name,
    required this.value,
    required this.change,
    required this.changePercent,
  });
  
  factory MarketIndex.fromJson(Map<String, dynamic> json) {
    return MarketIndex(
      id: json['id'],
      name: json['name'],
      value: json['value'].toDouble(),
      change: json['change'].toDouble(),
      changePercent: json['changePercent'].toDouble(),
    );
  }
}

class ChartData {
  final String time;
  final double value;
  
  ChartData({
    required this.time,
    required this.value,
  });
}
