
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../services/auth_service.dart';
import '../components/navbar.dart';

class IndexPage extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    final size = MediaQuery.of(context).size;
    
    return Scaffold(
      body: Column(
        children: [
          Navbar(),
          Expanded(
            child: SingleChildScrollView(
              child: Column(
                children: [
                  // Hero Section
                  Container(
                    decoration: BoxDecoration(
                      gradient: LinearGradient(
                        begin: Alignment.topCenter,
                        end: Alignment.bottomCenter,
                        colors: [Color(0xFFF9FAFB), Colors.white],
                      ),
                    ),
                    padding: EdgeInsets.symmetric(
                      horizontal: 24,
                      vertical: 40,
                    ),
                    child: Row(
                      children: [
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                'Trade Smarter with StockTrade',
                                style: TextStyle(
                                  fontSize: 32,
                                  fontWeight: FontWeight.bold,
                                ),
                              ),
                              SizedBox(height: 16),
                              Text(
                                'Real-time market data, advanced analytics, and intelligent trading strategies at your fingertips.',
                                style: TextStyle(
                                  fontSize: 18,
                                  color: Colors.grey[700],
                                ),
                              ),
                              SizedBox(height: 24),
                              Row(
                                children: [
                                  ElevatedButton(
                                    onPressed: () {
                                      Navigator.pushNamed(context, '/signup');
                                    },
                                    style: ElevatedButton.styleFrom(
                                      backgroundColor: Theme.of(context).primaryColor,
                                      padding: EdgeInsets.symmetric(
                                        horizontal: 24,
                                        vertical: 16,
                                      ),
                                    ),
                                    child: Text(
                                      'Get Started',
                                      style: TextStyle(
                                        fontSize: 18,
                                        fontWeight: FontWeight.bold,
                                      ),
                                    ),
                                  ),
                                  SizedBox(width: 16),
                                  OutlinedButton(
                                    onPressed: () {
                                      Navigator.pushNamed(context, '/login');
                                    },
                                    style: OutlinedButton.styleFrom(
                                      side: BorderSide(color: Theme.of(context).primaryColor),
                                      padding: EdgeInsets.symmetric(
                                        horizontal: 24,
                                        vertical: 16,
                                      ),
                                    ),
                                    child: Text(
                                      'Log In',
                                      style: TextStyle(
                                        fontSize: 18,
                                        color: Theme.of(context).primaryColor,
                                      ),
                                    ),
                                  ),
                                ],
                              ),
                            ],
                          ),
                        ),
                        if (size.width > 800)
                          Expanded(
                            child: Stack(
                              children: [
                                Positioned(
                                  top: 32,
                                  left: 32,
                                  child: _buildChartCard(context, 3),
                                ),
                                _buildChartCard(context, 0),
                              ],
                            ),
                          ),
                      ],
                    ),
                  ),
                  
                  // Features Section
                  Container(
                    padding: EdgeInsets.symmetric(vertical: 64, horizontal: 24),
                    color: Colors.white,
                    child: Column(
                      children: [
                        Text(
                          'Why Choose StockTrade?',
                          style: TextStyle(
                            fontSize: 24,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                        SizedBox(height: 48),
                        LayoutBuilder(
                          builder: (context, constraints) {
                            return constraints.maxWidth > 800
                                ? Row(
                                    mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                                    crossAxisAlignment: CrossAxisAlignment.start,
                                    children: _buildFeatureItems(),
                                  )
                                : Column(
                                    children: _buildFeatureItems(),
                                  );
                          },
                        ),
                      ],
                    ),
                  ),
                  
                  // CTA Section
                  Container(
                    padding: EdgeInsets.symmetric(vertical: 64, horizontal: 24),
                    color: Theme.of(context).primaryColor,
                    child: Column(
                      children: [
                        Text(
                          'Ready to start trading?',
                          style: TextStyle(
                            fontSize: 28,
                            fontWeight: FontWeight.bold,
                            color: Colors.white,
                          ),
                        ),
                        SizedBox(height: 16),
                        Text(
                          'Join thousands of traders who have already discovered the StockTrade advantage.',
                          textAlign: TextAlign.center,
                          style: TextStyle(
                            fontSize: 18,
                            color: Colors.white.withOpacity(0.9),
                          ),
                        ),
                        SizedBox(height: 24),
                        ElevatedButton(
                          onPressed: () {
                            Navigator.pushNamed(context, '/signup');
                          },
                          style: ElevatedButton.styleFrom(
                            backgroundColor: Colors.white,
                            foregroundColor: Theme.of(context).primaryColor,
                            padding: EdgeInsets.symmetric(
                              horizontal: 32,
                              vertical: 16,
                            ),
                          ),
                          child: Text(
                            'Create Free Account',
                            style: TextStyle(
                              fontSize: 16,
                              fontWeight: FontWeight.bold,
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                  
                  // Footer
                  _buildFooter(context),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
  
  Widget _buildChartCard(BuildContext context, double rotation) {
    return Transform.rotate(
      angle: rotation * 0.05,
      child: Container(
        width: 280,
        height: 180,
        padding: EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(12),
          boxShadow: [
            BoxShadow(
              color: Colors.black.withOpacity(0.1),
              blurRadius: 10,
              offset: Offset(0, 4),
            ),
          ],
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              height: 120,
              decoration: BoxDecoration(
                gradient: LinearGradient(
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                  colors: [
                    Colors.blue.shade50,
                    Colors.grey.shade50,
                  ],
                ),
                borderRadius: BorderRadius.circular(8),
              ),
              child: Center(
                child: Icon(
                  rotation == 0 ? Icons.bar_chart : Icons.show_chart,
                  size: 64,
                  color: Theme.of(context).primaryColor.withOpacity(0.7),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
  
  List<Widget> _buildFeatureItems() {
    final features = [
      {
        'icon': Icons.bar_chart,
        'title': 'Real-Time Data',
        'description': 'Access live market data for Nifty 50, Sensex, and Bank Nifty with minimal delay.',
      },
      {
        'icon': Icons.insights,
        'title': 'Advanced Analytics',
        'description': 'Technical indicators like EMA, RSI, and MACD to help you make informed decisions.',
      },
      {
        'icon': Icons.auto_graph,
        'title': 'Algorithmic Trading',
        'description': 'Create and deploy automated trading strategies based on predefined rules.',
      },
    ];
    
    return features.map((feature) {
      return Container(
        width: 300,
        margin: EdgeInsets.all(16),
        padding: EdgeInsets.all(24),
        decoration: BoxDecoration(
          color: Color(0xFFF9FAFB).withOpacity(0.7),
          borderRadius: BorderRadius.circular(12),
          boxShadow: [
            BoxShadow(
              color: Colors.black.withOpacity(0.05),
              blurRadius: 5,
              offset: Offset(0, 2),
            ),
          ],
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              padding: EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: Color(0xFF1E40AF).withOpacity(0.1),
                borderRadius: BorderRadius.circular(30),
              ),
              child: Icon(
                feature['icon'] as IconData,
                color: Color(0xFF1E40AF),
                size: 24,
              ),
            ),
            SizedBox(height: 16),
            Text(
              feature['title'] as String,
              style: TextStyle(
                fontSize: 18,
                fontWeight: FontWeight.bold,
              ),
            ),
            SizedBox(height: 8),
            Text(
              feature['description'] as String,
              style: TextStyle(
                color: Colors.grey[600],
              ),
            ),
          ],
        ),
      );
    }).toList();
  }
  
  Widget _buildFooter(BuildContext context) {
    return Container(
      padding: EdgeInsets.all(48),
      color: Color(0xFF111827),
      child: Column(
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        Icon(
                          Icons.bar_chart,
                          color: Theme.of(context).primaryColor,
                          size: 24,
                        ),
                        SizedBox(width: 8),
                        Text(
                          'StockTrade',
                          style: TextStyle(
                            color: Colors.white,
                            fontSize: 18,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                      ],
                    ),
                    SizedBox(height: 16),
                    Text(
                      'Advanced stock trading platform with real-time data and algorithmic trading capabilities.',
                      style: TextStyle(
                        color: Colors.grey[400],
                      ),
                    ),
                  ],
                ),
              ),
              SizedBox(width: 24),
              Expanded(
                flex: 2,
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisAlignment: MainAxisAlignment.spaceAround,
                  children: [
                    _buildFooterLinkColumn('Platform', [
                      'Features',
                      'Pricing',
                      'Security',
                    ]),
                    _buildFooterLinkColumn('Company', [
                      'About',
                      'Careers',
                      'Contact',
                    ]),
                    _buildFooterLinkColumn('Resources', [
                      'Blog',
                      'Help Center',
                      'API',
                    ]),
                  ],
                ),
              ),
            ],
          ),
          SizedBox(height: 48),
          Divider(color: Color(0xFF1F2937)),
          SizedBox(height: 24),
          Text(
            '© ${DateTime.now().year} StockTrade. All rights reserved.',
            style: TextStyle(
              color: Colors.grey[400],
              fontSize: 14,
            ),
          ),
        ],
      ),
    );
  }
  
  Widget _buildFooterLinkColumn(String title, List<String> links) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          title,
          style: TextStyle(
            color: Colors.white,
            fontSize: 16,
            fontWeight: FontWeight.bold,
          ),
        ),
        SizedBox(height: 16),
        ...links.map((link) => Padding(
          padding: EdgeInsets.symmetric(vertical: 4),
          child: Text(
            link,
            style: TextStyle(
              color: Colors.grey[400],
            ),
          ),
        )).toList(),
      ],
    );
  }
}
