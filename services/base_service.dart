
import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';
import '../utils/network_utils.dart';

class BaseService {
  // SmartAPI base URL
  final String baseUrl = 'https://apiconnect.angelone.in';
  
  // Store the JWT token
  String? _authToken;
  
  // Device information
  String _localIp = "127.0.0.1";
  String _publicIp = "0.0.0.0";
  String _macAddress = "00:00:00:00:00:00";
  
  // API Key from Angel One
  final String _apiKey = "6dMtspkM"; // Updated with provided API key
  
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
  Future<Map<String, String>> getHeaders({bool withAuth = true}) async {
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
  Map<String, dynamic> handleResponse(http.Response response) {
    final data = jsonDecode(response.body);
    
    if (response.statusCode == 200 && data['status'] == true) {
      return data;
    } else {
      throw Exception(data['message'] ?? 'API request failed: ${response.statusCode}');
    }
  }
}
