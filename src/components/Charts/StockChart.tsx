
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartData, ChartTimeRange } from "@/types";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Button } from "@/components/ui/button";
import { generateChartData, chartTimeRanges } from "@/utils/mockData";

interface StockChartProps {
  stockName: string;
  stockSymbol: string;
  currentPrice: number;
  change: number;
  changePercent: number;
}

const StockChart = ({ 
  stockName, 
  stockSymbol, 
  currentPrice,
  change,
  changePercent
}: StockChartProps) => {
  const [timeRange, setTimeRange] = useState<string>("1M");
  const [chartData, setChartData] = useState<ChartData[]>(() => {
    // Generate random chart data based on time range
    return generateChartData(30); // Default to 1 month
  });

  const isPositive = change >= 0;

  const handleTimeRangeChange = (range: string) => {
    setTimeRange(range);
    
    // Generate random chart data based on time range
    let days: number;
    switch (range) {
      case "1D": days = 1; break;
      case "1W": days = 7; break;
      case "1M": days = 30; break;
      case "3M": days = 90; break;
      case "1Y": days = 365; break;
      case "5Y": days = 365 * 5; break;
      default: days = 30;
    }
    
    setChartData(generateChartData(days));
  };

  return (
    <Card className="bg-white">
      <CardHeader className="pb-0">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-xl font-bold">{stockName} ({stockSymbol})</CardTitle>
            <div className="mt-1 flex items-center">
              <span className="text-2xl font-bold mr-3">₹{currentPrice.toFixed(2)}</span>
              <span className={`px-2 py-1 rounded-md text-sm font-medium ${
                isPositive 
                  ? "bg-trading-gain/10 text-trading-gain" 
                  : "bg-trading-loss/10 text-trading-loss"
              }`}>
                {change.toFixed(2)} ({changePercent.toFixed(2)}%)
              </span>
            </div>
          </div>
          <div className="flex space-x-1">
            {chartTimeRanges.map((range) => (
              <Button 
                key={range.value}
                size="sm" 
                variant={timeRange === range.value ? "default" : "outline"}
                className={timeRange === range.value ? "bg-trading-primary" : ""}
                onClick={() => handleTimeRangeChange(range.value)}
              >
                {range.label}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="h-64 md:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={chartData}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop 
                    offset="5%" 
                    stopColor={isPositive ? "#4CAF50" : "#F44336"} 
                    stopOpacity={0.8}
                  />
                  <stop 
                    offset="95%" 
                    stopColor={isPositive ? "#4CAF50" : "#F44336"} 
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="time" 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => {
                  if (timeRange === "1D") return value.split("T")[1]?.substring(0, 5) || value;
                  if (timeRange === "1W" || timeRange === "1M") return value.split("-").slice(1).join("/");
                  return value.split("-")[0];
                }}
              />
              <YAxis 
                domain={['auto', 'auto']} 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12 }}
                orientation="right"
              />
              <Tooltip 
                formatter={(value: number) => [`₹${value.toFixed(2)}`, 'Price']}
                labelFormatter={(label) => `Date: ${label}`}
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e0e0e0',
                  borderRadius: '4px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke={isPositive ? "#4CAF50" : "#F44336"} 
                fillOpacity={1}
                fill="url(#colorValue)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default StockChart;
