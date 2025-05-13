
import 'dart:convert';
import 'package:http/http.dart' as http;
import 'base_service.dart';

class AuthApiService extends BaseService {
  // Login method
  Future<Map<String, dynamic>> login(String username, String password) async {
    try {
      await initNetworkInfo(); // Ensure network info is up-to-date
      
      final url = Uri.parse('$baseUrl/rest/auth/angelbroking/user/v1/loginByPassword');
      final headers = await getHeaders(withAuth: false);
      
      final response = await http.post(
        url,
        headers: headers,
        body: jsonEncode({
          'clientcode': username,
          'password': password
        }),
      );
      
      final data = handleResponse(response);
      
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
      final headers = await getHeaders();
      
      final response = await http.get(url, headers: headers);
      final data = handleResponse(response);
      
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
  
  // Logout method
  Future<bool> logout() async {
    try {
      final url = Uri.parse('$baseUrl/rest/secure/angelbroking/user/v1/logout');
      final headers = await getHeaders();
      
      final response = await http.post(
        url,
        headers: headers,
        body: jsonEncode({}),
      );
      
      final data = handleResponse(response);
      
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
