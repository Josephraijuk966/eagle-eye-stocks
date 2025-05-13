
import 'dart:convert';
import 'package:http/http.dart' as http;
import 'base_service.dart';

class PortfolioApiService extends BaseService {
  // Get holdings
  Future<List<dynamic>> getHoldings() async {
    try {
      final url = Uri.parse('$baseUrl/rest/secure/angelbroking/portfolio/v1/holdings');
      final headers = await getHeaders();
      
      final response = await http.get(url, headers: headers);
      final data = handleResponse(response);
      
      if (data['status'] == true && data['data'] != null) {
        return data['data'];
      } else {
        throw Exception(data['message'] ?? 'Failed to fetch holdings');
      }
    } catch (e) {
      print("Get holdings error: $e");
      rethrow;
    }
  }
  
  // Get positions
  Future<List<dynamic>> getPositions() async {
    try {
      final url = Uri.parse('$baseUrl/rest/secure/angelbroking/order/v1/getPosition');
      final headers = await getHeaders();
      
      final response = await http.get(url, headers: headers);
      final data = handleResponse(response);
      
      if (data['status'] == true && data['data'] != null) {
        return data['data'];
      } else {
        throw Exception(data['message'] ?? 'Failed to fetch positions');
      }
    } catch (e) {
      print("Get positions error: $e");
      rethrow;
    }
  }
}
