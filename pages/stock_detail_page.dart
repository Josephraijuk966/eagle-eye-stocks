
import 'package:flutter/material.dart';
import '../components/navbar.dart';
import '../components/stock_chart.dart';
import '../utils/mock_data.dart';
import '../models/stock.dart';

class StockDetailPage extends StatefulWidget {
  final String stockId;
  
  const StockDetailPage({Key? key, required this.stockId}) : super(key: key);
  
  @override
  _StockDetailPageState createState() => _StockDetailPageState();
}

class _StockDetailPageState extends State<StockDetailPage> {
  Stock? stock;
  bool loading = true;
  String activeTab = 'overview';
  
  @override
  void initState() {
    super.initState();
    _loadStock();
  }
  
  void _loadStock() async {
    // Simulate API call delay
    await Future.delayed(Duration(milliseconds: 500));
    
    setState(() {
      stock = popularStocks.firstWhere(
        (s) => s.id == widget.stockId,
        orElse: () => popularStocks[0], // Default to first stock if not found
      );
      loading = false;
    });
  }
  
  @override
  Widget build(BuildContext context) {
    if (loading) {
      return Scaffold(
        backgroundColor: Color(0xFFF9FAFB),
        body: Column(
          children: [
            Navbar(),
            Expanded(
              child: Center(
                child: CircularProgressIndicator(),
              ),
            ),
          ],
        ),
      );
    }
    
    if (stock == null) {
      return Scaffold(
        backgroundColor: Color(0xFFF9FAFB),
        body: Column(
          children: [
            Navbar(),
            Expanded(
              child: Center(
                child: Text('Stock not found'),
              ),
            ),
          ],
        ),
      );
    }
    
    return Scaffold(
      backgroundColor: Color(0xFFF9FAFB),
      body: Column(
        children: [
          Navbar(),
          Expanded(
            child: SingleChildScrollView(
              child: Padding(
                padding: EdgeInsets.all(16),
                child: LayoutBuilder(
                  builder: (context, constraints) {
                    if (constraints.maxWidth > 900) {
                      return Row(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Expanded(
                            flex: 2,
                            child: Column(
                              children: [
                                StockChart(
                                  stockName: stock!.name,
                                  stockSymbol: stock!.symbol,
                                  currentPrice: stock!.currentPrice,
                                  change: stock!.change,
                                  changePercent: stock!.changePercent,
                                ),
                                SizedBox(height: 16),
                                _buildStockInfoTabs(),
                              ],
                            ),
                          ),
                          SizedBox(width: 16),
                          Expanded(
                            flex: 1,
                            child: _buildTradingModule(),
                          ),
                        ],
                      );
                    } else {
                      return Column(
                        children: [
                          StockChart(
                            stockName: stock!.name,
                            stockSymbol: stock!.symbol,
                            currentPrice: stock!.currentPrice,
                            change: stock!.change,
                            changePercent: stock!.changePercent,
                          ),
                          SizedBox(height: 16),
                          _buildStockInfoTabs(),
                          SizedBox(height: 16),
                          _buildTradingModule(),
                        ],
                      );
                    }
                  },
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
  
  Widget _buildStockInfoTabs() {
    return Card(
      elevation: 1,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(8),
      ),
      child: Padding(
        padding: EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Stock Information',
              style: TextStyle(
                fontSize: 18,
                fontWeight: FontWeight.w600,
              ),
            ),
            SizedBox(height: 16),
            Row(
              children: [
                _buildTabButton('overview', 'Overview'),
                SizedBox(width: 8),
                _buildTabButton('fundamentals', 'Fundamentals'),
                SizedBox(width: 8),
                _buildTabButton('news', 'News'),
              ],
            ),
            SizedBox(height: 16),
            if (activeTab == 'overview')
              _buildOverviewTab()
            else if (activeTab == 'fundamentals')
              _buildFundamentalsTab()
            else
              _buildNewsTab(),
          ],
        ),
      ),
    );
  }
  
  Widget _buildTabButton(String tab, String label) {
    final isActive = activeTab == tab;
    
    return OutlinedButton(
      onPressed: () {
        setState(() {
          activeTab = tab;
        });
      },
      style: OutlinedButton.styleFrom(
        backgroundColor: isActive ? Theme.of(context).primaryColor : Colors.white,
        foregroundColor: isActive ? Colors.white : Colors.grey[700],
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(4),
        ),
      ),
      child: Text(label),
    );
  }
  
  Widget _buildOverviewTab() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Wrap(
          spacing: 24,
          runSpacing: 16,
          children: [
            _buildInfoItem('Open', '₹${(stock!.previousClose * 0.995).toFixed(2)}'),
            _buildInfoItem('Previous Close', '₹${stock!.previousClose.toFixed(2)}'),
            _buildInfoItem('Day High', '₹${(stock!.currentPrice * 1.02).toFixed(2)}'),
            _buildInfoItem('Day Low', '₹${(stock!.currentPrice * 0.98).toFixed(2)}'),
            _buildInfoItem('52W High', '₹${(stock!.currentPrice * 1.25).toFixed(2)}'),
            _buildInfoItem('52W Low', '₹${(stock!.currentPrice * 0.85).toFixed(2)}'),
          ],
        ),
        SizedBox(height: 16),
        Divider(),
        SizedBox(height: 16),
        Text(
          'About ${stock!.name}',
          style: TextStyle(
            fontSize: 16,
            fontWeight: FontWeight.w500,
          ),
        ),
        SizedBox(height: 8),
        Text(
          '${stock!.name} is a leading company in its sector, providing innovative solutions to customers worldwide. The company has shown consistent growth over the years and is known for its strong market presence and reliable performance.',
          style: TextStyle(
            color: Colors.grey[600],
          ),
        ),
      ],
    );
  }
  
  Widget _buildFundamentalsTab() {
    return Wrap(
      spacing: 24,
      runSpacing: 16,
      children: [
        _buildInfoItem(
          'Market Cap',
          '₹${(stock!.currentPrice * 1000000000).toExponential(2)}',
        ),
        _buildInfoItem(
          'P/E Ratio',
          '${(30 * (DateTime.now().millisecondsSinceEpoch % 1000) / 1000 + 10).toFixed(2)}',
        ),
        _buildInfoItem(
          'EPS (TTM)',
          '₹${(stock!.currentPrice / (15 * (DateTime.now().millisecondsSinceEpoch % 1000) / 1000 + 10)).toFixed(2)}',
        ),
        _buildInfoItem(
          'Dividend Yield',
          '${(4 * (DateTime.now().millisecondsSinceEpoch % 1000) / 1000).toFixed(2)}%',
        ),
        _buildInfoItem(
          'Beta',
          '${(2 * (DateTime.now().millisecondsSinceEpoch % 1000) / 1000).toFixed(2)}',
        ),
        _buildInfoItem(
          'Volume',
          '${(10000000 * (DateTime.now().millisecondsSinceEpoch % 1000) / 1000).floor().toString().replaceAll(RegExp(r'\B(?=(\d{3})+(?!\d))'), ',')}',
        ),
      ],
    );
  }
  
  Widget _buildNewsTab() {
    final newsItems = [
      {
        'title': '${stock!.name} Reports Strong Q2 Results',
        'description': 'The company reported a 15% increase in revenue compared to the previous quarter.',
        'time': '2 hours ago',
      },
      {
        'title': 'Analysts Raise Target Price for ${stock!.symbol}',
        'description': 'Leading analysts have increased their target price following positive quarterly results.',
        'time': '5 hours ago',
      },
      {
        'title': '${stock!.name} Announces New Product Launch',
        'description': 'The company is set to introduce innovative products in the coming quarter.',
        'time': '1 day ago',
      },
    ];
    
    return Column(
      children: newsItems.map((news) {
        return Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              news['title']!,
              style: TextStyle(
                fontWeight: FontWeight.w500,
                fontSize: 16,
              ),
            ),
            SizedBox(height: 4),
            Text(
              news['description']!,
              style: TextStyle(
                color: Colors.grey[600],
                fontSize: 14,
              ),
            ),
            SizedBox(height: 4),
            Text(
              news['time']!,
              style: TextStyle(
                color: Colors.grey[400],
                fontSize: 12,
              ),
            ),
            SizedBox(height: 12),
            Divider(),
            SizedBox(height: 12),
          ],
        );
      }).toList(),
    );
  }
  
  Widget _buildInfoItem(String label, String value) {
    return SizedBox(
      width: 140,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            label,
            style: TextStyle(
              fontSize: 12,
              color: Colors.grey[600],
              fontWeight: FontWeight.w500,
            ),
          ),
          SizedBox(height: 4),
          Text(
            value,
            style: TextStyle(
              fontSize: 14,
            ),
          ),
        ],
      ),
    );
  }
  
  Widget _buildTradingModule() {
    return Card(
      elevation: 1,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(8),
      ),
      child: Padding(
        padding: EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Place Order',
              style: TextStyle(
                fontSize: 18,
                fontWeight: FontWeight.w600,
              ),
            ),
            SizedBox(height: 16),
            
            // Buy/Sell Tabs
            Row(
              children: [
                Expanded(
                  child: ElevatedButton(
                    onPressed: () {},
                    style: ElevatedButton.styleFrom(
                      backgroundColor: Colors.green[600],
                      foregroundColor: Colors.white,
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(4),
                      ),
                      padding: EdgeInsets.symmetric(vertical: 12),
                    ),
                    child: Text('BUY'),
                  ),
                ),
                SizedBox(width: 8),
                Expanded(
                  child: OutlinedButton(
                    onPressed: () {},
                    style: OutlinedButton.styleFrom(
                      foregroundColor: Colors.red[600],
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(4),
                      ),
                      side: BorderSide(color: Colors.red[600]!),
                      padding: EdgeInsets.symmetric(vertical: 12),
                    ),
                    child: Text('SELL'),
                  ),
                ),
              ],
            ),
            SizedBox(height: 16),
            
            // Order Type
            Text(
              'Order Type',
              style: TextStyle(
                fontWeight: FontWeight.w500,
                fontSize: 14,
              ),
            ),
            SizedBox(height: 8),
            DropdownButtonFormField<String>(
              value: 'market',
              decoration: InputDecoration(
                border: OutlineInputBorder(),
                contentPadding: EdgeInsets.symmetric(
                  horizontal: 12,
                  vertical: 12,
                ),
              ),
              items: [
                DropdownMenuItem(
                  value: 'market',
                  child: Text('Market'),
                ),
                DropdownMenuItem(
                  value: 'limit',
                  child: Text('Limit'),
                ),
                DropdownMenuItem(
                  value: 'stopLoss',
                  child: Text('Stop Loss'),
                ),
              ],
              onChanged: (_) {},
            ),
            SizedBox(height: 16),
            
            // Quantity
            Text(
              'Quantity',
              style: TextStyle(
                fontWeight: FontWeight.w500,
                fontSize: 14,
              ),
            ),
            SizedBox(height: 8),
            TextFormField(
              initialValue: '1',
              keyboardType: TextInputType.number,
              decoration: InputDecoration(
                border: OutlineInputBorder(),
                contentPadding: EdgeInsets.symmetric(
                  horizontal: 12,
                  vertical: 12,
                ),
              ),
            ),
            SizedBox(height: 16),
            
            // Price (if limit order)
            Text(
              'Price',
              style: TextStyle(
                fontWeight: FontWeight.w500,
                fontSize: 14,
              ),
            ),
            SizedBox(height: 8),
            TextFormField(
              initialValue: stock!.currentPrice.toString(),
              keyboardType: TextInputType.number,
              decoration: InputDecoration(
                border: OutlineInputBorder(),
                contentPadding: EdgeInsets.symmetric(
                  horizontal: 12,
                  vertical: 12,
                ),
              ),
            ),
            SizedBox(height: 24),
            
            // Order Value
            Container(
              padding: EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: Colors.grey[100],
                borderRadius: BorderRadius.circular(4),
              ),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text(
                    'Order Value:',
                    style: TextStyle(
                      color: Colors.grey[700],
                      fontWeight: FontWeight.w500,
                    ),
                  ),
                  Text(
                    '₹${stock!.currentPrice.toStringAsFixed(2)}',
                    style: TextStyle(
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ],
              ),
            ),
            SizedBox(height: 24),
            
            // Place Order Button
            SizedBox(
              width: double.infinity,
              height: 48,
              child: ElevatedButton(
                onPressed: () {},
                style: ElevatedButton.styleFrom(
                  backgroundColor: Colors.green[600],
                  foregroundColor: Colors.white,
                ),
                child: Text(
                  'Place Order',
                  style: TextStyle(
                    fontWeight: FontWeight.bold,
                    fontSize: 16,
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

extension DoubleExtensions on double {
  String toFixed(int fractionDigits) {
    return toStringAsFixed(fractionDigits);
  }
  
  String toExponential(int fractionDigits) {
    return toStringAsExponential(fractionDigits);
  }
}
