
import 'package:intl/intl.dart';

String formatCurrency(double value) {
  return NumberFormat.currency(
    locale: 'en_IN',
    symbol: '₹',
    decimalDigits: 2,
  ).format(value);
}

String formatNumber(double value) {
  return NumberFormat('#,##0', 'en_IN').format(value);
}

String formatPercentage(double value) {
  return NumberFormat.percentPattern('en_IN')
    .format(value / 100);
}

String formatShortPercentage(double value) {
  final formattedValue = value.abs().toStringAsFixed(2);
  return '${value >= 0 ? '+' : '-'}$formattedValue%';
}

String truncateText(String text, int maxLength) {
  if (text.length <= maxLength) return text;
  return '${text.substring(0, maxLength)}...';
}
