
import 'dart:convert';
import 'package:http/http.dart' as http;
import 'base_service.dart';

class OrderApiService extends BaseService {
  // Place order
  Future<Map<String, dynamic>> placeOrder({
    required String symbol,
    required String exchange,
    required String transactionType, // BUY or SELL
    required int quantity,
    required String orderType, // MARKET, LIMIT, etc.
    double? price,
    String? productType, // DELIVERY, INTRADAY, etc.
    String? validity, // DAY, IOC, etc.
  }) async {
    try {
      final url = Uri.parse('$baseUrl/rest/secure/angelbroking/order/v1/placeOrder');
      final headers = await getHeaders();
      
      final Map<String, dynamic> body = {
        'variety': 'NORMAL',
        'tradingsymbol': symbol,
        'exchange': exchange,
        'transactiontype': transactionType,
        'ordertype': orderType,
        'quantity': quantity,
        'producttype': productType ?? 'DELIVERY',
        'duration': validity ?? 'DAY',
      };
      
      // Add price for LIMIT orders
      if (orderType == 'LIMIT' && price != null) {
        body['price'] = price;
      }
      
      final response = await http.post(
        url,
        headers: headers,
        body: jsonEncode(body),
      );
      
      return handleResponse(response);
    } catch (e) {
      print("Place order error: $e");
      rethrow;
    }
  }
  
  // Get order history
  Future<List<dynamic>> getOrderHistory() async {
    try {
      final url = Uri.parse('$baseUrl/rest/secure/angelbroking/order/v1/getOrderHistory');
      final headers = await getHeaders();
      
      final response = await http.get(url, headers: headers);
      final data = handleResponse(response);
      
      if (data['status'] == true && data['data'] != null) {
        return data['data'];
      } else {
        throw Exception(data['message'] ?? 'Failed to fetch order history');
      }
    } catch (e) {
      print("Get order history error: $e");
      rethrow;
    }
  }
}
