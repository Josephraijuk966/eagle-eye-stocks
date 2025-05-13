
import '../models/stock.dart';
import 'base_service.dart';
import 'auth_api_service.dart';
import 'market_api_service.dart';
import 'order_api_service.dart';
import 'portfolio_api_service.dart';

class AngelOneService {
  final BaseService _baseService = BaseService();
  final AuthApiService _authService = AuthApiService();
  final MarketApiService _marketService = MarketApiService();
  final OrderApiService _orderService = OrderApiService();
  final PortfolioApiService _portfolioService = PortfolioApiService();
  
  // Base service methods
  Future<void> initNetworkInfo() => _baseService.initNetworkInfo();
  Future<String?> getToken() => _baseService.getToken();
  Future<void> setToken(String token) => _baseService.setToken(token);
  Future<void> clearToken() => _baseService.clearToken();
  
  // Auth service methods
  Future<Map<String, dynamic>> login(String username, String password) => 
      _authService.login(username, password);
  Future<Map<String, dynamic>> getProfile() => 
      _authService.getProfile();
  Future<bool> logout() => 
      _authService.logout();
  
  // Market service methods
  Future<List<Stock>> getMarketData(List<String> symbols) => 
      _marketService.getMarketData(symbols);
  
  // Order service methods
  Future<Map<String, dynamic>> placeOrder({
    required String symbol,
    required String exchange,
    required String transactionType,
    required int quantity,
    required String orderType,
    double? price,
    String? productType,
    String? validity,
  }) => _orderService.placeOrder(
    symbol: symbol,
    exchange: exchange,
    transactionType: transactionType,
    quantity: quantity,
    orderType: orderType,
    price: price,
    productType: productType,
    validity: validity,
  );
  Future<List<dynamic>> getOrderHistory() => 
      _orderService.getOrderHistory();
  
  // Portfolio service methods
  Future<List<dynamic>> getHoldings() => 
      _portfolioService.getHoldings();
  Future<List<dynamic>> getPositions() => 
      _portfolioService.getPositions();
}
