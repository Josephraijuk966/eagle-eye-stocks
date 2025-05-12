
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../models/stock.dart';
import '../utils/formatters.dart';

class WatchlistCard extends StatelessWidget {
  final List<WatchlistItem> watchlist;
  
  const WatchlistCard({Key? key, required this.watchlist}) : super(key: key);
  
  @override
  Widget build(BuildContext context) {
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
            Text(
              'My Watchlist',
              style: TextStyle(
                fontSize: 18,
                fontWeight: FontWeight.w600,
              ),
            ),
            SizedBox(height: 16),
            SingleChildScrollView(
              scrollDirection: Axis.horizontal,
              child: DataTable(
                columnSpacing: 24,
                columns: [
                  DataColumn(
                    label: Text(
                      'Symbol',
                      style: TextStyle(
                        fontWeight: FontWeight.w500,
                        color: Colors.grey[600],
                      ),
                    ),
                  ),
                  DataColumn(
                    label: Text(
                      'LTP',
                      style: TextStyle(
                        fontWeight: FontWeight.w500,
                        color: Colors.grey[600],
                      ),
                    ),
                  ),
                  DataColumn(
                    label: Text(
                      'Change',
                      style: TextStyle(
                        fontWeight: FontWeight.w500,
                        color: Colors.grey[600],
                      ),
                      textAlign: TextAlign.end,
                    ),
                    numeric: true,
                  ),
                ],
                rows: watchlist.isNotEmpty
                    ? watchlist.map((item) {
                        return DataRow(
                          onSelectChanged: (_) {
                            Navigator.pushNamed(
                              context,
                              '/stock',
                              arguments: {'id': item.id},
                            );
                            HapticFeedback.lightImpact();
                          },
                          cells: [
                            DataCell(
                              Column(
                                mainAxisAlignment: MainAxisAlignment.center,
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(
                                    item.symbol,
                                    style: TextStyle(fontWeight: FontWeight.w500),
                                  ),
                                  SizedBox(height: 2),
                                  Text(
                                    item.name,
                                    style: TextStyle(
                                      fontSize: 12,
                                      color: Colors.grey[600],
                                    ),
                                  ),
                                ],
                              ),
                            ),
                            DataCell(
                              Text(item.currentPrice.toStringAsFixed(2)),
                            ),
                            DataCell(
                              Text(
                                '${item.change.toStringAsFixed(2)} (${formatShortPercentage(item.changePercent)})',
                                style: TextStyle(
                                  color: item.change >= 0
                                      ? Colors.green[700]
                                      : Colors.red[700],
                                ),
                                textAlign: TextAlign.end,
                              ),
                            ),
                          ],
                        );
                      }).toList()
                    : [
                        DataRow(
                          cells: [
                            DataCell(
                              Center(
                                child: Text(
                                  'Your watchlist is empty. Add stocks to track them here.',
                                  style: TextStyle(
                                    color: Colors.grey[500],
                                  ),
                                ),
                              ),
                            ),
                            DataCell(Container()),
                            DataCell(Container()),
                          ],
                        ),
                      ],
              ),
            ),
            if (watchlist.isNotEmpty)
              Padding(
                padding: EdgeInsets.only(top: 12),
                child: Align(
                  alignment: Alignment.centerRight,
                  child: TextButton(
                    onPressed: () {},
                    style: TextButton.styleFrom(
                      padding: EdgeInsets.zero,
                      minimumSize: Size(0, 0),
                      tapTargetSize: MaterialTapTargetSize.shrinkWrap,
                    ),
                    child: Text(
                      'View all',
                      style: TextStyle(
                        fontSize: 14,
                        fontWeight: FontWeight.w500,
                      ),
                    ),
                  ),
                ),
              ),
          ],
        ),
      ),
    );
  }
}
