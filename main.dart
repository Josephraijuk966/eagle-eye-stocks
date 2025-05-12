
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'pages/index_page.dart';
import 'pages/login_page.dart';
import 'pages/signup_page.dart';
import 'pages/dashboard_page.dart';
import 'pages/stock_detail_page.dart';
import 'pages/watchlist_page.dart';
import 'pages/orders_page.dart';
import 'pages/not_found_page.dart';
import 'services/auth_service.dart';

void main() {
  runApp(
    MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => AuthService()),
      ],
      child: StockTradeApp(),
    ),
  );
}

class StockTradeApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'StockTrade',
      theme: ThemeData(
        primaryColor: Color(0xFF1E40AF), // trading-primary
        scaffoldBackgroundColor: Color(0xFFF9FAFB), // trading-background
        appBarTheme: AppBarTheme(
          backgroundColor: Colors.white,
          foregroundColor: Colors.black,
          elevation: 1,
        ),
        colorScheme: ColorScheme.light(
          primary: Color(0xFF1E40AF), // trading-primary
          secondary: Color(0xFF2563EB), // trading-secondary
        ),
      ),
      initialRoute: '/',
      onGenerateRoute: (settings) {
        switch (settings.name) {
          case '/':
            return MaterialPageRoute(builder: (_) => IndexPage());
          case '/login':
            return MaterialPageRoute(builder: (_) => LoginPage());
          case '/signup':
            return MaterialPageRoute(builder: (_) => SignUpPage());
          case '/dashboard':
            return MaterialPageRoute(builder: (_) => DashboardPage());
          case '/watchlist':
            return MaterialPageRoute(builder: (_) => WatchlistPage());
          case '/orders':
            return MaterialPageRoute(builder: (_) => OrdersPage());
          case '/stock':
            final arguments = settings.arguments as Map<String, dynamic>;
            return MaterialPageRoute(
              builder: (_) => StockDetailPage(stockId: arguments['id']),
            );
          default:
            return MaterialPageRoute(builder: (_) => NotFoundPage());
        }
      },
    );
  }
}
