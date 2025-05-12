
import 'package:flutter/foundation.dart';
import 'dart:convert';
import 'package:shared_preferences/shared_preferences.dart';
import '../models/user.dart';

class AuthService extends ChangeNotifier {
  User? _currentUser;
  bool _isLoading = false;
  
  User? get currentUser => _currentUser;
  bool get isLoading => _isLoading;
  bool get isLoggedIn => _currentUser != null;
  
  Future<bool> login(String email, String password) async {
    _isLoading = true;
    notifyListeners();
    
    try {
      // Mock API call with delay
      await Future.delayed(Duration(seconds: 1));
      
      // In a real app, this would validate credentials with API
      if (email.isNotEmpty && password.isNotEmpty) {
        _currentUser = User(
          id: 'user123',
          name: 'Demo User',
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
  
  Future<bool> register(String name, String email, String password) async {
    _isLoading = true;
    notifyListeners();
    
    try {
      // Mock API call with delay
      await Future.delayed(Duration(seconds: 1));
      
      // In a real app, this would register user with API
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
    _currentUser = null;
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('user');
    notifyListeners();
  }
  
  Future<bool> checkLogin() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final userStr = prefs.getString('user');
      
      if (userStr != null && userStr.isNotEmpty) {
        final userData = jsonDecode(userStr);
        _currentUser = User.fromJson(userData);
        notifyListeners();
        return true;
      }
      return false;
    } catch (e) {
      return false;
    }
  }
}
