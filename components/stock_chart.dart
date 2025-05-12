
import 'package:flutter/material.dart';
import 'package:syncfusion_flutter_charts/charts.dart';
import '../models/stock.dart';
import '../utils/formatters.dart';
import '../utils/mock_data.dart';

class StockChart extends StatefulWidget {
  final String stockName;
  final String stockSymbol;
  final double currentPrice;
  final double change;
  final double changePercent;
  
  const StockChart({
    Key? key,
    required this.stockName,
    required this.stockSymbol,
    required this.currentPrice,
    required this.change,
    required this.changePercent,
  }) : super(key: key);
  
  @override
  _StockChartState createState() => _StockChartState();
}

class _StockChartState extends State<StockChart> {
  String timeRange = '1M';
  List<ChartData> chartData = [];
  
  @override
  void initState() {
    super.initState();
    chartData = generateChartData(30); // Default to 1 month
  }
  
  void _handleTimeRangeChange(String range) {
    setState(() {
      timeRange = range;
      
      // Generate chart data based on range
      int days;
      switch (range) {
        case '1D':
          days = 1;
          break;
        case '1W':
          days = 7;
          break;
        case '1M':
          days = 30;
          break;
        case '3M':
          days = 90;
          break;
        case '1Y':
          days = 365;
          break;
        case '5Y':
          days = 365 * 5;
          break;
        default:
          days = 30;
      }
      
      chartData = generateChartData(days);
    });
  }
  
  @override
  Widget build(BuildContext context) {
    final bool isPositive = widget.change >= 0;
    final Color chartColor = isPositive ? Colors.green[700]! : Colors.red[700]!;
    
    return Card(
      elevation: 1,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(8),
      ),
      child: Padding(
        padding: EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      '${widget.stockName} (${widget.stockSymbol})',
                      style: TextStyle(
                        fontSize: 20,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                    SizedBox(height: 4),
                    Row(
                      children: [
                        Text(
                          '₹${widget.currentPrice.toStringAsFixed(2)}',
                          style: TextStyle(
                            fontSize: 24,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                        SizedBox(width: 12),
                        Container(
                          padding: EdgeInsets.symmetric(
                            horizontal: 8,
                            vertical: 4,
                          ),
                          decoration: BoxDecoration(
                            color: isPositive
                                ? Colors.green[100]
                                : Colors.red[100],
                            borderRadius: BorderRadius.circular(4),
                          ),
                          child: Text(
                            '${widget.change.toStringAsFixed(2)} (${widget.changePercent.toStringAsFixed(2)}%)',
                            style: TextStyle(
                              fontWeight: FontWeight.w500,
                              color: isPositive
                                  ? Colors.green[700]
                                  : Colors.red[700],
                            ),
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
                Wrap(
                  spacing: 4,
                  children: chartTimeRanges.map((range) {
                    final bool isActive = timeRange == range['value'];
                    return ChoiceChip(
                      label: Text(range['label']!),
                      selected: isActive,
                      selectedColor: Theme.of(context).primaryColor.withOpacity(0.2),
                      labelStyle: TextStyle(
                        color: isActive
                            ? Theme.of(context).primaryColor
                            : Colors.grey[700],
                        fontWeight: isActive ? FontWeight.w500 : FontWeight.normal,
                      ),
                      onSelected: (_) => _handleTimeRangeChange(range['value']!),
                    );
                  }).toList(),
                ),
              ],
            ),
            SizedBox(height: 16),
            SizedBox(
              height: 250,
              child: SfCartesianChart(
                primaryXAxis: CategoryAxis(
                  majorGridLines: MajorGridLines(width: 0),
                  labelIntersectAction: AxisLabelIntersectAction.hide,
                  labelRotation: 0,
                  labelStyle: TextStyle(
                    color: Colors.grey[600],
                    fontSize: 10,
                  ),
                ),
                primaryYAxis: NumericAxis(
                  majorGridLines: MajorGridLines(width: 0.5, color: Colors.grey[300]),
                  axisLine: AxisLine(width: 0),
                  labelFormat: '{value}',
                  labelStyle: TextStyle(
                    color: Colors.grey[600],
                    fontSize: 10,
                  ),
                ),
                series: <ChartSeries>[
                  AreaSeries<ChartData, String>(
                    dataSource: chartData,
                    xValueMapper: (ChartData data, _) => data.time,
                    yValueMapper: (ChartData data, _) => data.value,
                    borderColor: chartColor,
                    borderWidth: 2,
                    gradient: LinearGradient(
                      begin: Alignment.topCenter,
                      end: Alignment.bottomCenter,
                      colors: [
                        chartColor.withOpacity(0.3),
                        chartColor.withOpacity(0.0),
                      ],
                    ),
                  ),
                ],
                tooltipBehavior: TooltipBehavior(
                  enable: true,
                  format: 'Date: point.x\nValue: ₹point.y',
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
