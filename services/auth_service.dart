
import 'package:flutter/foundation.dart';
import 'dart:convert';
import 'package:shared_preferences/shared_preferences.dart';
import '../models/user.dart';
import 'angel_one_service.dart';

class AuthService extends ChangeNotifier {
  User? _currentUser;
  bool _isLoading = false;
  String? _lastError;
  
  final AngelOneService _angelOneService = AngelOneService();
  
  User? get currentUser => _currentUser;
  bool get isLoading => _isLoading;
  bool get isLoggedIn => _currentUser != null;
  String? get lastError => _lastError;
  
  // Clear last error message
  void clearLastError() {
    _lastError = null;
    notifyListeners();
  }
  
  Future<bool> login(String email, String password) async {
    _isLoading = true;
    _lastError = null;
    notifyListeners();
    
    try {
      // Initialize network info before login
      await _angelOneService.initNetworkInfo();
      
      // Login using Angel One API
      final response = await _angelOneService.login(email, password);
      
      if (response['status'] == true && response['data'] != null) {
        // Get user profile data
        final profileData = await _angelOneService.getProfile();
        
        _currentUser = User(
          id: profileData['clientcode'] ?? '',
          name: profileData['name'] ?? '',
          email: email,
        );
        
        // Store user data in shared prefs
        final prefs = await SharedPreferences.getInstance();
        await prefs.setString('user', jsonEncode(_currentUser!.toJson()));
        
        _isLoading = false;
        notifyListeners();
        return true;
      }
      
      _isLoading = false;
      notifyListeners();
      return false;
    } catch (e) {
      _lastError = e.toString();
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }
  
  Future<bool> register(String name, String email, String password) async {
    // Note: SmartAPI might not provide direct registration
    // You may need to direct users to the Angel One website for registration
    _isLoading = true;
    _lastError = null;
    notifyListeners();
    
    try {
      _lastError = "Registration must be done on the Angel One website.";
      _isLoading = false;
      notifyListeners();
      return false;
    } catch (e) {
      _lastError = e.toString();
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }
  
  Future<void> logout() async {
    _isLoading = true;
    notifyListeners();
    
    try {
      // Logout from Angel One API
      await _angelOneService.logout();
    } catch (e) {
      _lastError = e.toString();
      // Continue with local logout even if API logout fails
    }
    
    _currentUser = null;
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('user');
    
    _isLoading = false;
    notifyListeners();
  }
  
  Future<bool> checkLogin() async {
    try {
      // Check if token exists in Angel One service
      final token = await _angelOneService.getToken();
      
      if (token != null && token.isNotEmpty) {
        final prefs = await SharedPreferences.getInstance();
        final userStr = prefs.getString('user');
        
        if (userStr != null && userStr.isNotEmpty) {
          final userData = jsonDecode(userStr);
          _currentUser = User.fromJson(userData);
          
          // Validate token by attempting to fetch profile
          try {
            await _angelOneService.getProfile();
            notifyListeners();
            return true;
          } catch (e) {
            // Token might be expired, clear session
            await logout();
            return false;
          }
        }
      }
      return false;
    } catch (e) {
      _lastError = e.toString();
      return false;
    }
  }
}
