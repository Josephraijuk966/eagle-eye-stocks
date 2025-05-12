
class Order {
  final String id;
  final String stockSymbol;
  final String stockName;
  final double price;
  final int quantity;
  final String orderType; // 'buy', 'sell'
  final String status; // 'open', 'completed', 'canceled'
  final DateTime timestamp;
  
  Order({
    required this.id,
    required this.stockSymbol,
    required this.stockName,
    required this.price,
    required this.quantity,
    required this.orderType,
    required this.status,
    required this.timestamp,
  });
  
  // Total value of the order
  double get totalValue => price * quantity;

  // Mock data for open orders
  static List<Order> getMockOpenOrders() {
    return [
      Order(
        id: 'ord-001',
        stockSymbol: 'RELIANCE',
        stockName: 'Reliance Industries',
        price: 2456.75,
        quantity: 10,
        orderType: 'buy',
        status: 'open',
        timestamp: DateTime.now().subtract(Duration(hours: 2)),
      ),
      Order(
        id: 'ord-002',
        stockSymbol: 'TCS',
        stockName: 'Tata Consultancy Services',
        price: 3500.50,
        quantity: 5,
        orderType: 'sell',
        status: 'open',
        timestamp: DateTime.now().subtract(Duration(hours: 5)),
      ),
    ];
  }
  
  // Mock data for completed orders
  static List<Order> getMockCompletedOrders() {
    return [
      Order(
        id: 'ord-003',
        stockSymbol: 'INFY',
        stockName: 'Infosys',
        price: 1456.25,
        quantity: 15,
        orderType: 'buy',
        status: 'completed',
        timestamp: DateTime.now().subtract(Duration(days: 2)),
      ),
      Order(
        id: 'ord-004',
        stockSymbol: 'HDFCBANK',
        stockName: 'HDFC Bank',
        price: 1680.00,
        quantity: 8,
        orderType: 'buy',
        status: 'completed',
        timestamp: DateTime.now().subtract(Duration(days: 3)),
      ),
      Order(
        id: 'ord-005',
        stockSymbol: 'WIPRO',
        stockName: 'Wipro',
        price: 410.75,
        quantity: 20,
        orderType: 'sell',
        status: 'completed',
        timestamp: DateTime.now().subtract(Duration(days: 5)),
      ),
    ];
  }
}
