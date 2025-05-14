
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency, formatShortPercentage } from "@/utils/formatters";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

// Mock data for portfolio performance chart
const portfolioData = [
  { date: "Jan", value: 1820000 },
  { date: "Feb", value: 1760000 },
  { date: "Mar", value: 1850000 },
  { date: "Apr", value: 1950000 },
  { date: "May", value: 1905000 },
  { date: "Jun", value: 2250000 },
];

const PortfolioSummary = () => {
  // Mock portfolio data
  const portfolioValue = 2250000;
  const dayChange = 58000;
  const dayChangePercent = 2.65;
  
  return (
    <Card className="bg-white">
      <CardHeader className="pb-2">
        <CardTitle className="text-xl font-semibold">Portfolio Summary</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Current Value</p>
              <p className="text-2xl font-bold">{formatCurrency(portfolioValue)}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Day Change</p>
              <p className={`text-xl font-semibold ${dayChange >= 0 ? 'text-trading-gain' : 'text-trading-loss'}`}>
                {dayChange >= 0 ? '+' : ''}{formatCurrency(dayChange)} ({formatShortPercentage(dayChangePercent)})
              </p>
            </div>
          </div>
          
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={portfolioData}>
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#6B7280' }}
                />
                <YAxis 
                  hide={true}
                />
                <Tooltip
                  formatter={(value: number) => [formatCurrency(value), "Value"]}
                  labelFormatter={(label) => `${label}`}
                />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#9b87f5" 
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          
          <div className="flex justify-end">
            <button className="text-sm text-trading-primary font-medium">View details</button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PortfolioSummary;
