
import React from "react";
import Navbar from "@/components/Navigation/Navbar";
import PortfolioSummary from "@/components/Portfolio/PortfolioSummary";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency, formatShortPercentage } from "@/utils/formatters";

// Mock data for portfolio holdings
const holdings = [
  {
    symbol: "RELIANCE",
    name: "Reliance Industries",
    quantity: 100,
    averagePrice: 2350.75,
    currentPrice: 2456.75,
    value: 245675,
    pnl: 10600,
    pnlPercent: 4.51,
  },
  {
    symbol: "TCS",
    name: "Tata Consultancy Services",
    quantity: 45,
    averagePrice: 3450.50,
    currentPrice: 3500.50,
    value: 157522.5,
    pnl: 2250,
    pnlPercent: 1.45,
  },
  {
    symbol: "INFY",
    name: "Infosys",
    quantity: 150,
    averagePrice: 1520.75,
    currentPrice: 1456.25,
    value: 218437.5,
    pnl: -9675,
    pnlPercent: -4.24,
  },
  {
    symbol: "HDFCBANK",
    name: "HDFC Bank",
    quantity: 80,
    averagePrice: 1620.25,
    currentPrice: 1680.00,
    value: 134400,
    pnl: 4780,
    pnlPercent: 3.69,
  }
];

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-trading-background">
      <Navbar />
      <main className="container mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold mb-6">Portfolio</h1>
        
        {/* Portfolio Summary */}
        <div className="mb-6">
          <PortfolioSummary />
        </div>
        
        {/* Holdings Table */}
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-xl font-semibold">Holdings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left pb-2 font-medium text-gray-600">Symbol</th>
                    <th className="text-right pb-2 font-medium text-gray-600">Quantity</th>
                    <th className="text-right pb-2 font-medium text-gray-600">Avg Price</th>
                    <th className="text-right pb-2 font-medium text-gray-600">LTP</th>
                    <th className="text-right pb-2 font-medium text-gray-600">Value</th>
                    <th className="text-right pb-2 font-medium text-gray-600">P&L</th>
                  </tr>
                </thead>
                <tbody>
                  {holdings.map((holding) => (
                    <tr key={holding.symbol} className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer">
                      <td className="py-3">
                        <div className="font-medium">{holding.symbol}</div>
                        <div className="text-sm text-gray-500">{holding.name}</div>
                      </td>
                      <td className="py-3 text-right">{holding.quantity}</td>
                      <td className="py-3 text-right">{formatCurrency(holding.averagePrice)}</td>
                      <td className="py-3 text-right">{formatCurrency(holding.currentPrice)}</td>
                      <td className="py-3 text-right">{formatCurrency(holding.value)}</td>
                      <td className={`py-3 text-right ${
                        holding.pnl >= 0 ? "text-trading-gain" : "text-trading-loss"
                      }`}>
                        {formatCurrency(holding.pnl)} ({formatShortPercentage(holding.pnlPercent)})
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Portfolio;
