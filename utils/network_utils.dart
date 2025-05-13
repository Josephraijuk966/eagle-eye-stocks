
import 'dart:io';
import 'package:connectivity_plus/connectivity_plus.dart';
import 'package:http/http.dart' as http;

class NetworkUtils {
  // Get the local IP address
  static Future<String> getLocalIpAddress() async {
    try {
      final interfaces = await NetworkInterface.list();
      for (var interface in interfaces) {
        for (var addr in interface.addresses) {
          if (addr.type == InternetAddressType.IPv4) {
            return addr.address;
          }
        }
      }
      return "127.0.0.1";
    } catch (e) {
      print("Error getting local IP: $e");
      return "127.0.0.1";
    }
  }
  
  // Get public IP address using a service
  static Future<String> getPublicIpAddress() async {
    try {
      final response = await http.get(Uri.parse('https://api.ipify.org'));
      if (response.statusCode == 200) {
        return response.body.trim();
      }
      return "0.0.0.0";
    } catch (e) {
      print("Error getting public IP: $e");
      return "0.0.0.0";
    }
  }
  
  // Check if the device has internet connection
  static Future<bool> hasInternetConnection() async {
    try {
      final connectivityResult = await Connectivity().checkConnectivity();
      return connectivityResult != ConnectivityResult.none;
    } catch (e) {
      return false;
    }
  }
  
  // Get MAC address (Note: This is a placeholder - getting actual MAC address 
  // requires platform-specific implementations and has privacy implications)
  static Future<String> getMacAddress() async {
    try {
      // This is a simplified approach as getting actual MAC address
      // has become restricted on modern platforms due to privacy concerns
      final interfaces = await NetworkInterface.list();
      for (var interface in interfaces) {
        if (interface.name.contains('wlan0') || interface.name.contains('en0')) {
          // Format MAC address to standard format
          return interface.hardwareAddress
              .map((e) => e.toRadixString(16).padLeft(2, '0'))
              .join(':')
              .toUpperCase();
        }
      }
      return "00:00:00:00:00:00";
    } catch (e) {
      print("Error getting MAC address: $e");
      return "00:00:00:00:00:00";
    }
  }
  
  // Get all network information needed for SmartAPI headers
  static Future<Map<String, String>> getNetworkInfo() async {
    final localIp = await getLocalIpAddress();
    final publicIp = await getPublicIpAddress();
    final macAddress = await getMacAddress();
    
    return {
      'localIp': localIp,
      'publicIp': publicIp,
      'macAddress': macAddress,
    };
  }
}
