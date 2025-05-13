import 'package:flutter/foundation.dart';
import 'dart:convert';
import 'package:shared_preferences/shared_preferences.dart';
import '../models/user.dart';
import 'angel_one_service.dart';

class AuthService extends ChangeNotifier {
  User? _currentUser;
  bool _isLoading = false;
  
  final AngelOneService _angelOneService = AngelOneService();
  
  User? get currentUser => _currentUser;
  bool get isLoading => _isLoading;
  bool get isLoggedIn => _currentUser != null;
  
  Future<bool> login(String email, String password) async {
    _isLoading = true;
    notifyListeners();
    
    try {
      // Login using Angel One API
      final response = await _angelOneService.login(email, password);
      
      if (response['status'] == true && response['data'] != null) {
        // Get user profile data
        final profileData = await _angelOneService.getProfile();
        
        _currentUser = User(
          id: profileData['clientcode'] ?? 'user123',
          name: profileData['name'] ?? 'Demo User',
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
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }
  
  Future<bool> register(String name, String email, String password) async {
    // Note: Angel One API might not provide direct registration
    // This is just a placeholder for potential future implementation
    _isLoading = true;
    notifyListeners();
    
    try {
      // In a real app with Angel One, you might need to direct users to their website for registration
      // For now, we'll keep the mock implementation
      if (name.isNotEmpty && email.isNotEmpty && password.isNotEmpty) {
        _currentUser = User(
          id: 'user123',
          name: name,
          email: email,
        );
        
        // Store auth token in shared prefs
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
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }
  
  Future<void> logout() async {
    try {
      // Logout from Angel One API
      await _angelOneService.logout();
    } catch (e) {
      // Continue with local logout even if API logout fails
    }
    
    _currentUser = null;
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('user');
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
          notifyListeners();
          return true;
        }
      }
      return false;
    } catch (e) {
      return false;
    }
  }
}
