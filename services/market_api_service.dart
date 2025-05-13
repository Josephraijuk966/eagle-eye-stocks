
import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/stock.dart';
import 'base_service.dart';

class MarketApiService extends BaseService {
  // Get market data (quotes)
  Future<List<Stock>> getMarketData(List<String> symbols) async {
    try {
      final url = Uri.parse('$baseUrl/rest/secure/angelbroking/market/v1/quote');
      final headers = await getHeaders();
      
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
      
      final data = handleResponse(response);
      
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
}
