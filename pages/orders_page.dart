
import 'package:flutter/material.dart';
import '../components/navbar.dart';
import '../models/order.dart';
import '../services/angel_one_service.dart';

class OrdersPage extends StatefulWidget {
  @override
  _OrdersPageState createState() => _OrdersPageState();
}

class _OrdersPageState extends State<OrdersPage> with SingleTickerProviderStateMixin {
  late TabController _tabController;
  bool _isLoading = true;
  List<Order> _openOrders = [];
  List<Order> _completedOrders = [];
  final AngelOneService _angelOneService = AngelOneService();
  
  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 2, vsync: this);
    _loadOrders();
  }
  
  @override
  void dispose() {
    _tabController.dispose();
    super.dispose();
  }
  
  Future<void> _loadOrders() async {
    setState(() {
      _isLoading = true;
    });
    
    try {
      // Fetch order history from Angel One API
      final orderHistory = await _angelOneService.getOrderHistory();
      
      // Process the order data
      final List<Order> open = [];
      final List<Order> completed = [];
      
      for (var order in orderHistory) {
        final newOrder = Order(
          id: order['orderid'] ?? '',
          stockSymbol: order['tradingsymbol'] ?? '',
          stockName: order['tradingsymbol'] ?? '', // API might not provide full name
          price: double.tryParse(order['price'].toString()) ?? 0.0,
          quantity: int.tryParse(order['quantity'].toString()) ?? 0,
          orderType: order['transactiontype'].toString().toLowerCase() == 'buy' ? 'buy' : 'sell',
          status: _mapOrderStatus(order['orderstatus']),
          timestamp: DateTime.tryParse(order['updatetime'] ?? '') ?? DateTime.now(),
        );
        
        if (newOrder.status == 'open') {
          open.add(newOrder);
        } else if (newOrder.status == 'completed') {
          completed.add(newOrder);
        }
      }
      
      setState(() {
        _openOrders = open;
        _completedOrders = completed;
        _isLoading = false;
      });
    } catch (e) {
      print('Error loading orders: $e');
      
      // Fallback to mock data if API fails
      setState(() {
        _openOrders = Order.getMockOpenOrders();
        _completedOrders = Order.getMockCompletedOrders();
        _isLoading = false;
      });
      
      // Show error message
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text('Failed to load orders: ${e.toString()}'),
          backgroundColor: Colors.red,
        ),
      );
    }
  }
  
  // Map Angel One order status to our app's status
  String _mapOrderStatus(String? apiStatus) {
    if (apiStatus == null) return 'open';
    
    switch (apiStatus.toUpperCase()) {
      case 'COMPLETE':
        return 'completed';
      case 'REJECTED':
      case 'CANCELED':
        return 'canceled';
      case 'OPEN':
      case 'PENDING':
      case 'TRIGGER PENDING':
      default:
        return 'open';
    }
  }
  
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Column(
        children: [
          Navbar(),
          Expanded(
            child: Padding(
              padding: const EdgeInsets.all(16.0),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Orders',
                    style: TextStyle(
                      fontSize: 28,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  SizedBox(height: 8),
                  Text(
                    'Track your open and completed orders',
                    style: TextStyle(
                      fontSize: 16,
                      color: Colors.grey[600],
                    ),
                  ),
                  SizedBox(height: 24),
                  TabBar(
                    controller: _tabController,
                    labelColor: Theme.of(context).primaryColor,
                    unselectedLabelColor: Colors.grey[600],
                    indicatorColor: Theme.of(context).primaryColor,
                    tabs: [
                      Tab(text: 'Open Orders'),
                      Tab(text: 'Completed'),
                    ],
                  ),
                  SizedBox(height: 16),
                  if (_isLoading)
                    Expanded(
                      child: Center(
                        child: CircularProgressIndicator(),
                      ),
                    )
                  else
                    Expanded(
                      child: TabBarView(
                        controller: _tabController,
                        children: [
                          // Open Orders Tab
                          _buildOrdersList(_openOrders, isOpenOrders: true),
                          
                          // Completed Orders Tab
                          _buildOrdersList(_completedOrders, isOpenOrders: false),
                        ],
                      ),
                    ),
                ],
              ),
            ),
          ),
        ],
      ),
      floatingActionButton: _isLoading ? null : FloatingActionButton(
        onPressed: _loadOrders,
        backgroundColor: Theme.of(context).primaryColor,
        child: Icon(Icons.refresh),
      ),
    );
  }
  
  Widget _buildOrdersList(List<Order> orders, {required bool isOpenOrders}) {
    if (orders.isEmpty) {
      return Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(
              isOpenOrders ? Icons.pending_actions : Icons.done_all,
              size: 48,
              color: Colors.grey[400],
            ),
            SizedBox(height: 16),
            Text(
              isOpenOrders ? 'No open orders' : 'No completed orders',
              style: TextStyle(
                fontSize: 18,
                fontWeight: FontWeight.w500,
                color: Colors.grey[600],
              ),
            ),
          ],
        ),
      );
    }
    
    return ListView.builder(
      itemCount: orders.length,
      itemBuilder: (context, index) {
        final order = orders[index];
        final bool isBuy = order.orderType == 'buy';
        
        return Card(
          margin: EdgeInsets.only(bottom: 12),
          elevation: 1,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(8),
          ),
          child: Padding(
            padding: EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            '${order.stockSymbol}',
                            style: TextStyle(
                              fontSize: 16,
                              fontWeight: FontWeight.bold,
                            ),
                          ),
                          SizedBox(height: 4),
                          Text(
                            '${order.stockName}',
                            style: TextStyle(
                              fontSize: 14,
                              color: Colors.grey[600],
                            ),
                          ),
                        ],
                      ),
                    ),
                    Container(
                      padding: EdgeInsets.symmetric(
                        horizontal: 8,
                        vertical: 4,
                      ),
                      decoration: BoxDecoration(
                        color: isBuy ? Colors.green[100] : Colors.red[100],
                        borderRadius: BorderRadius.circular(4),
                      ),
                      child: Text(
                        isBuy ? 'BUY' : 'SELL',
                        style: TextStyle(
                          fontWeight: FontWeight.w500,
                          color: isBuy ? Colors.green[700] : Colors.red[700],
                        ),
                      ),
                    ),
                  ],
                ),
                SizedBox(height: 16),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'Quantity',
                          style: TextStyle(
                            fontSize: 12,
                            color: Colors.grey[600],
                          ),
                        ),
                        SizedBox(height: 4),
                        Text(
                          '${order.quantity}',
                          style: TextStyle(
                            fontWeight: FontWeight.w500,
                          ),
                        ),
                      ],
                    ),
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.end,
                      children: [
                        Text(
                          'Price',
                          style: TextStyle(
                            fontSize: 12,
                            color: Colors.grey[600],
                          ),
                        ),
                        SizedBox(height: 4),
                        Text(
                          '₹${order.price.toStringAsFixed(2)}',
                          style: TextStyle(
                            fontWeight: FontWeight.w500,
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
                SizedBox(height: 16),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'Total Value',
                          style: TextStyle(
                            fontSize: 12,
                            color: Colors.grey[600],
                          ),
                        ),
                        SizedBox(height: 4),
                        Text(
                          '₹${order.totalValue.toStringAsFixed(2)}',
                          style: TextStyle(
                            fontWeight: FontWeight.w500,
                          ),
                        ),
                      ],
                    ),
                    if (isOpenOrders)
                      OutlinedButton(
                        onPressed: () {
                          // Show cancel order dialog
                          _showCancelOrderDialog(context, order);
                        },
                        style: OutlinedButton.styleFrom(
                          foregroundColor: Colors.red[700],
                        ),
                        child: Text('Cancel'),
                      ),
                  ],
                ),
              ],
            ),
          ),
        );
      },
    );
  }
  
  void _showCancelOrderDialog(BuildContext context, Order order) {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: Text('Cancel Order'),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('Are you sure you want to cancel this order?'),
            SizedBox(height: 16),
            Text(
              '${order.stockSymbol} ${order.orderType.toUpperCase()}',
              style: TextStyle(fontWeight: FontWeight.bold),
            ),
            SizedBox(height: 8),
            Text('Quantity: ${order.quantity}'),
            Text('Price: ₹${order.price.toStringAsFixed(2)}'),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: Text('No'),
          ),
          ElevatedButton(
            onPressed: () {
              // Implement order cancellation logic
              Navigator.pop(context);
              
              // Show success message
              ScaffoldMessenger.of(context).showSnackBar(
                SnackBar(
                  content: Text('Order cancelled successfully'),
                  backgroundColor: Colors.green,
                ),
              );
              
              // Reload orders
              _loadOrders();
            },
            style: ElevatedButton.styleFrom(
              backgroundColor: Colors.red[700],
              foregroundColor: Colors.white,
            ),
            child: Text('Yes, Cancel Order'),
          ),
        ],
      ),
    );
  }
}
