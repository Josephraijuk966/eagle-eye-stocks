
import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';
import '../models/stock.dart';

class AngelOneService {
  // Angel One API base URL
  final String baseUrl = 'https://apiconnect.angelbroking.com/rest/secure/angelbroking/';
  
  // Store the JWT token
  String? _authToken;
  
  // Device information
  final String _localIp = "192.168.1.1"; // This should be dynamically retrieved
  final String _publicIp = "0.0.0.0"; // This should be dynamically retrieved
  final String _macAddress = "XX:XX:XX:XX:XX:XX"; // This should be dynamically retrieved
  
  // API Key from Angel One
  final String _apiKey = "YOUR_ANGEL_ONE_API_KEY"; // Replace with your API key
  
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
  
  // Build headers for API requests
  Future<Map<String, String>> _getHeaders({bool withAuth = true}) async {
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
  
  // Login method
  Future<Map<String, dynamic>> login(String username, String password) async {
    try {
      final url = Uri.parse('${baseUrl}user/v1/loginByPassword');
      final headers = await _getHeaders(withAuth: false);
      
      final response = await http.post(
        url,
        headers: headers,
        body: jsonEncode({
          'clientcode': username,
          'password': password
        }),
      );
      
      final data = jsonDecode(response.body);
      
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
      // Handle network errors and exceptions
      rethrow;
    }
  }
  
  // Get user profile
  Future<Map<String, dynamic>> getProfile() async {
    try {
      final url = Uri.parse('${baseUrl}user/v1/getProfile');
      final headers = await _getHeaders();
      
      final response = await http.get(url, headers: headers);
      final data = jsonDecode(response.body);
      
      if (data['status'] == true) {
        return data['data'];
      } else {
        throw Exception(data['message'] ?? 'Failed to fetch profile');
      }
    } catch (e) {
      rethrow;
    }
  }
  
  // Get market data (quotes)
  Future<List<Stock>> getMarketData(List<String> symbols) async {
    try {
      final url = Uri.parse('${baseUrl}market/v1/quote/');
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
      
      final data = jsonDecode(response.body);
      
      if (data['status'] == true && data['data'] != null) {
        // Parse market data into Stock objects
        final List<dynamic> quotes = data['data'];
        return quotes.map((quote) {
          return Stock(
            id: quote['symbolToken'],
            symbol: quote['tradingSymbol'],
            name: quote['symbolName'],
            currentPrice: double.tryParse(quote['lastPrice'].toString()) ?? 0.0,
            previousClose: double.tryParse(quote['previousClose'].toString()) ?? 0.0,
            change: double.tryParse(quote['change'].toString()) ?? 0.0,
            changePercent: double.tryParse(quote['pChange'].toString()) ?? 0.0,
          );
        }).toList();
      } else {
        throw Exception(data['message'] ?? 'Failed to fetch market data');
      }
    } catch (e) {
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
      final url = Uri.parse('${baseUrl}order/v1/placeOrder');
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
      
      final data = jsonDecode(response.body);
      
      if (data['status'] == true) {
        return data['data'];
      } else {
        throw Exception(data['message'] ?? 'Order placement failed');
      }
    } catch (e) {
      rethrow;
    }
  }
  
  // Get order history
  Future<List<dynamic>> getOrderHistory() async {
    try {
      final url = Uri.parse('${baseUrl}order/v1/getOrderHistory');
      final headers = await _getHeaders();
      
      final response = await http.get(url, headers: headers);
      final data = jsonDecode(response.body);
      
      if (data['status'] == true && data['data'] != null) {
        return data['data'];
      } else {
        throw Exception(data['message'] ?? 'Failed to fetch order history');
      }
    } catch (e) {
      rethrow;
    }
  }
  
  // Get holdings
  Future<List<dynamic>> getHoldings() async {
    try {
      final url = Uri.parse('${baseUrl}portfolio/v1/getRMSHoldings');
      final headers = await _getHeaders();
      
      final response = await http.get(url, headers: headers);
      final data = jsonDecode(response.body);
      
      if (data['status'] == true && data['data'] != null) {
        return data['data'];
      } else {
        throw Exception(data['message'] ?? 'Failed to fetch holdings');
      }
    } catch (e) {
      rethrow;
    }
  }
  
  // Logout method
  Future<bool> logout() async {
    try {
      final url = Uri.parse('${baseUrl}user/v1/logout');
      final headers = await _getHeaders();
      
      final response = await http.post(url, headers: headers);
      final data = jsonDecode(response.body);
      
      // Clear local token regardless of response
      await clearToken();
      
      return data['status'] == true;
    } catch (e) {
      // Still clear token on error
      await clearToken();
      return false;
    }
  }
}
