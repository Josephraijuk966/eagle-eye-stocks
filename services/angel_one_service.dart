
import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';
import '../models/stock.dart';
import '../utils/network_utils.dart';

class AngelOneService {
  // SmartAPI base URL
  final String baseUrl = 'https://apiconnect.angelone.in';
  
  // Store the JWT token
  String? _authToken;
  
  // Device information
  String _localIp = "127.0.0.1";
  String _publicIp = "0.0.0.0";
  String _macAddress = "00:00:00:00:00:00";
  
  // API Key from Angel One
  final String _apiKey = "YOUR_SMARTAPI_KEY"; // Replace with your API key
  
  // Initialize network info
  Future<void> initNetworkInfo() async {
    final networkInfo = await NetworkUtils.getNetworkInfo();
    _localIp = networkInfo['localIp'] ?? "127.0.0.1";
    _publicIp = networkInfo['publicIp'] ?? "0.0.0.0";
    _macAddress = networkInfo['macAddress'] ?? "00:00:00:00:00:00";
  }
  
  // Get stored token
  Future<String?> getToken() async {
    if (_authToken != null) return _authToken;
    
    final prefs = await SharedPreferences.getInstance();
    _authToken = prefs.getString('angel_one_token');
    return _authToken;
  }
  
  // Store token
  Future<void> setToken(String token) async {
    _authToken = token;
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('angel_one_token', token);
  }
  
  // Clear token (for logout)
  Future<void> clearToken() async {
    _authToken = null;
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('angel_one_token');
  }
  
  // Build headers for API requests as per SmartAPI specs
  Future<Map<String, String>> _getHeaders({bool withAuth = true}) async {
    // Ensure network info is initialized
    if (_localIp == "127.0.0.1" && _publicIp == "0.0.0.0") {
      await initNetworkInfo();
    }
    
    Map<String, String> headers = {
      'Content-Type': 'application/json',
      'X-ClientLocalIP': _localIp,
      'X-ClientPublicIP': _publicIp,
      'X-MACAddress': _macAddress,
      'Accept': 'application/json',
      'X-PrivateKey': _apiKey,
      'X-UserType': 'USER',
      'X-SourceID': 'WEB'
    };
    
    if (withAuth) {
      final token = await getToken();
      if (token != null) {
        headers['Authorization'] = 'Bearer $token';
      }
    }
    
    return headers;
  }
  
  // Handle API response
  Map<String, dynamic> _handleResponse(http.Response response) {
    final data = jsonDecode(response.body);
    
    if (response.statusCode == 200 && data['status'] == true) {
      return data;
    } else {
      throw Exception(data['message'] ?? 'API request failed: ${response.statusCode}');
    }
  }
  
  // Login method
  Future<Map<String, dynamic>> login(String username, String password) async {
    try {
      await initNetworkInfo(); // Ensure network info is up-to-date
      
      final url = Uri.parse('$baseUrl/rest/auth/angelbroking/user/v1/loginByPassword');
      final headers = await _getHeaders(withAuth: false);
      
      final response = await http.post(
        url,
        headers: headers,
        body: jsonEncode({
          'clientcode': username,
          'password': password
        }),
      );
      
      final data = _handleResponse(response);
      
      if (data['status'] == true && data['data'] != null) {
        // Store the token
        if (data['data']['jwtToken'] != null) {
          await setToken(data['data']['jwtToken']);
        }
        return data;
      } else {
        throw Exception(data['message'] ?? 'Login failed');
      }
    } catch (e) {
      print("Login error: $e");
      rethrow;
    }
  }
  
  // Get user profile
  Future<Map<String, dynamic>> getProfile() async {
    try {
      final url = Uri.parse('$baseUrl/rest/secure/angelbroking/user/v1/getProfile');
      final headers = await _getHeaders();
      
      final response = await http.get(url, headers: headers);
      final data = _handleResponse(response);
      
      if (data['status'] == true) {
        return data['data'];
      } else {
        throw Exception(data['message'] ?? 'Failed to fetch profile');
      }
    } catch (e) {
      print("Get profile error: $e");
      rethrow;
    }
  }
  
  // Get market data (quotes)
  Future<List<Stock>> getMarketData(List<String> symbols) async {
    try {
      final url = Uri.parse('$baseUrl/rest/secure/angelbroking/market/v1/quote');
      final headers = await _getHeaders();
      
      final response = await http.post(
        url,
        headers: headers,
        body: jsonEncode({
          'mode': 'FULL',
          'exchangeTokens': {
            'NSE': symbols
          }
        }),
      );
      
      final data = _handleResponse(response);
      
      if (data['status'] == true && data['data'] != null) {
        List<Stock> stocks = [];
        for (var quote in data['data']) {
          stocks.add(Stock(
            id: quote['symbolToken'],
            symbol: quote['tradingSymbol'],
            name: quote['symbolName'] ?? quote['tradingSymbol'],
            currentPrice: double.tryParse(quote['lastPrice'].toString()) ?? 0.0,
            previousClose: double.tryParse(quote['previousClose'].toString()) ?? 0.0,
            change: double.tryParse(quote['change'].toString()) ?? 0.0,
            changePercent: double.tryParse(quote['pChange'].toString()) ?? 0.0,
          ));
        }
        return stocks;
      } else {
        throw Exception(data['message'] ?? 'Failed to fetch market data');
      }
    } catch (e) {
      print("Get market data error: $e");
      rethrow;
    }
  }
  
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
      final headers = await _getHeaders();
      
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
      
      return _handleResponse(response);
    } catch (e) {
      print("Place order error: $e");
      rethrow;
    }
  }
  
  // Get order history
  Future<List<dynamic>> getOrderHistory() async {
    try {
      final url = Uri.parse('$baseUrl/rest/secure/angelbroking/order/v1/getOrderHistory');
      final headers = await _getHeaders();
      
      final response = await http.get(url, headers: headers);
      final data = _handleResponse(response);
      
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
  
  // Get holdings
  Future<List<dynamic>> getHoldings() async {
    try {
      final url = Uri.parse('$baseUrl/rest/secure/angelbroking/portfolio/v1/holdings');
      final headers = await _getHeaders();
      
      final response = await http.get(url, headers: headers);
      final data = _handleResponse(response);
      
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
      final headers = await _getHeaders();
      
      final response = await http.get(url, headers: headers);
      final data = _handleResponse(response);
      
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
  
  // Logout method
  Future<bool> logout() async {
    try {
      final url = Uri.parse('$baseUrl/rest/secure/angelbroking/user/v1/logout');
      final headers = await _getHeaders();
      
      final response = await http.post(
        url,
        headers: headers,
        body: jsonEncode({}),
      );
      
      final data = _handleResponse(response);
      
      // Clear local token
      await clearToken();
      
      return data['status'] == true;
    } catch (e) {
      // Still clear token on error
      print("Logout error: $e");
      await clearToken();
      return false;
    }
  }
}
