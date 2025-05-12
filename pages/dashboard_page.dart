
import 'package:flutter/material.dart';
import '../components/navbar.dart';
import '../components/market_overview.dart';
import '../components/watchlist_card.dart';
import '../models/stock.dart';
import '../utils/formatters.dart';
import '../utils/mock_data.dart';

class DashboardPage extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    // Mock account data
    final accountValue = 1250000.0;
    final portfolioValue = 876500.0;
    final availableCash = accountValue - portfolioValue;
    
    return Scaffold(
      backgroundColor: Color(0xFFF9FAFB),
      body: Column(
        children: [
          Navbar(),
          Expanded(
            child: SingleChildScrollView(
              child: Padding(
                padding: EdgeInsets.all(16),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'Welcome, Trader',
                      style: TextStyle(
                        fontSize: 24,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                    SizedBox(height: 24),
                    
                    // Account Summary
                    GridView.count(
                      crossAxisCount: MediaQuery.of(context).size.width > 768 ? 3 : 1,
                      crossAxisSpacing: 16,
                      mainAxisSpacing: 16,
                      shrinkWrap: true,
                      physics: NeverScrollableScrollPhysics(),
                      children: [
                        _buildAccountCard(
                          context,
                          'Account Value',
                          formatCurrency(accountValue),
                          Icons.account_balance_wallet,
                        ),
                        _buildAccountCard(
                          context,
                          'Portfolio Value',
                          formatCurrency(portfolioValue),
                          Icons.bar_chart,
                        ),
                        _buildAccountCard(
                          context,
                          'Available Cash',
                          formatCurrency(availableCash),
                          Icons.trending_up,
                        ),
                      ],
                    ),
                    SizedBox(height: 24),
                    
                    // Market Overview
                    MarketOverview(indices: marketIndices),
                    SizedBox(height: 24),
                    
                    // Two Column Layout
                    LayoutBuilder(
                      builder: (context, constraints) {
                        if (constraints.maxWidth > 900) {
                          return Row(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Expanded(
                                flex: 2,
                                child: WatchlistCard(watchlist: watchlistItems),
                              ),
                              SizedBox(width: 16),
                              Expanded(
                                flex: 1,
                                child: _buildTopMovers(),
                              ),
                            ],
                          );
                        } else {
                          return Column(
                            children: [
                              WatchlistCard(watchlist: watchlistItems),
                              SizedBox(height: 16),
                              _buildTopMovers(),
                            ],
                          );
                        }
                      },
                    ),
                  ],
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
  
  Widget _buildAccountCard(BuildContext context, String title, String value, IconData icon) {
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
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  title,
                  style: TextStyle(
                    fontSize: 14,
                    color: Colors.grey[600],
                  ),
                ),
                Icon(
                  icon,
                  color: Theme.of(context).primaryColor,
                  size: 16,
                ),
              ],
            ),
            SizedBox(height: 8),
            Text(
              value,
              style: TextStyle(
                fontSize: 22,
                fontWeight: FontWeight.bold,
              ),
            ),
          ],
        ),
      ),
    );
  }
  
  Widget _buildTopMovers() {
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
              'Top Movers',
              style: TextStyle(
                fontSize: 18,
                fontWeight: FontWeight.w600,
              ),
            ),
            SizedBox(height: 16),
            ...List.generate(
              4,
              (index) {
                final stock = popularStocks
                  .toList()
                  ..sort((a, b) => b.changePercent.abs().compareTo(a.changePercent.abs()));
                
                final topStock = stock[index];
                
                return Container(
                  padding: EdgeInsets.symmetric(vertical: 12),
                  decoration: BoxDecoration(
                    border: Border(
                      bottom: BorderSide(
                        color: index < 3 ? Colors.grey[200]! : Colors.transparent,
                        width: 1,
                      ),
                    ),
                  ),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            topStock.symbol,
                            style: TextStyle(
                              fontWeight: FontWeight.w500,
                            ),
                          ),
                          Text(
                            topStock.name,
                            style: TextStyle(
                              fontSize: 12,
                              color: Colors.grey[600],
                            ),
                          ),
                        ],
                      ),
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.end,
                        children: [
                          Text(
                            topStock.currentPrice.toStringAsFixed(2),
                            style: TextStyle(
                              fontWeight: FontWeight.w500,
                            ),
                          ),
                          Text(
                            formatShortPercentage(topStock.changePercent),
                            style: TextStyle(
                              fontSize: 12,
                              color: topStock.changePercent >= 0
                                  ? Colors.green[700]
                                  : Colors.red[700],
                            ),
                          ),
                        ],
                      ),
                    ],
                  ),
                );
              },
            ),
            SizedBox(height: 12),
            Align(
              alignment: Alignment.centerRight,
              child: TextButton(
                onPressed: () {},
                style: TextButton.styleFrom(
                  padding: EdgeInsets.zero,
                  minimumSize: Size(0, 0),
                  tapTargetSize: MaterialTapTargetSize.shrinkWrap,
                ),
                child: Text(
                  'View all',
                  style: TextStyle(
                    fontSize: 14,
                    fontWeight: FontWeight.w500,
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
