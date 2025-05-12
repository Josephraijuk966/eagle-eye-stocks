
import Navbar from "@/components/Navigation/Navbar";
import MarketOverview from "@/components/Dashboard/MarketOverview";
import WatchlistCard from "@/components/Dashboard/WatchlistCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { marketIndices, popularStocks, watchlistItems } from "@/utils/mockData";
import { BarChart2, TrendingUp, DollarSign } from "lucide-react";
import { formatCurrency } from "@/utils/formatters";

const Dashboard = () => {
  // Mock account data
  const accountValue = 1250000;
  const portfolioValue = 876500;
  const availableCash = accountValue - portfolioValue;
  
  return (
    <div className="min-h-screen bg-trading-background">
      <Navbar />
      <main className="container mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold mb-6">Welcome, Trader</h1>
        
        {/* Account Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="bg-white">
            <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-medium text-gray-500">Account Value</CardTitle>
              <DollarSign className="h-4 w-4 text-trading-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(accountValue)}</div>
            </CardContent>
          </Card>
          <Card className="bg-white">
            <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-medium text-gray-500">Portfolio Value</CardTitle>
              <BarChart2 className="h-4 w-4 text-trading-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(portfolioValue)}</div>
            </CardContent>
          </Card>
          <Card className="bg-white">
            <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-medium text-gray-500">Available Cash</CardTitle>
              <TrendingUp className="h-4 w-4 text-trading-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(availableCash)}</div>
            </CardContent>
          </Card>
        </div>
        
        {/* Market Overview */}
        <MarketOverview indices={marketIndices} />
        
        {/* Two Column Layout for Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Watchlist */}
          <div className="lg:col-span-2">
            <WatchlistCard watchlist={watchlistItems} />
          </div>
          
          {/* Top Gainers */}
          <div>
            <Card className="bg-white">
              <CardHeader className="pb-2">
                <CardTitle className="text-xl font-semibold">Top Movers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {popularStocks
                    .sort((a, b) => Math.abs(b.changePercent) - Math.abs(a.changePercent))
                    .slice(0, 4)
                    .map((stock) => (
                    <div key={stock.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                      <div>
                        <div className="font-medium">{stock.symbol}</div>
                        <div className="text-sm text-gray-500">{stock.name}</div>
                      </div>
                      <div>
                        <div className="font-medium text-right">{stock.currentPrice.toFixed(2)}</div>
                        <div className={`text-sm ${
                          stock.change >= 0 ? "text-trading-gain" : "text-trading-loss"
                        }`}>
                          {stock.changePercent >= 0 ? "+" : ""}{stock.changePercent.toFixed(2)}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex justify-end">
                  <button className="text-sm text-trading-primary font-medium">View all</button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
