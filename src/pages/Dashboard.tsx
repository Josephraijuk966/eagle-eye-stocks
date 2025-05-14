
import { useState, useEffect } from "react";
import Navbar from "@/components/Navigation/Navbar";
import MarketOverview from "@/components/Dashboard/MarketOverview";
import WatchlistCard from "@/components/Dashboard/WatchlistCard";
import PortfolioSummary from "@/components/Portfolio/PortfolioSummary";
import RecentOrders from "@/components/Orders/RecentOrders";
import MarketAnalysis from "@/components/Analysis/MarketAnalysis";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { angelOneService } from "@/services/angelOneService";
import { watchlistItems } from "@/utils/mockData";
import { BarChart2, TrendingUp, DollarSign } from "lucide-react";
import { formatCurrency } from "@/utils/formatters";
import { MarketIndex } from "@/types";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";

const Dashboard = () => {
  const navigate = useNavigate();
  const [isApiConfigured, setIsApiConfigured] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [marketIndices, setMarketIndices] = useState<MarketIndex[]>([]);
  const [accountValue, setAccountValue] = useState(0);
  const [portfolioValue, setPortfolioValue] = useState(0);
  
  // Check API configuration and load data
  useEffect(() => {
    const checkApiAndLoadData = async () => {
      setIsLoading(true);
      
      try {
        // Check if Angel One API is configured
        const initialized = await angelOneService.initialize();
        setIsApiConfigured(initialized);
        
        if (initialized) {
          // Load market indices
          const indices = await angelOneService.getMarketIndices();
          setMarketIndices(indices);
          
          // Load portfolio data
          const portfolio = await angelOneService.getPortfolio();
          setPortfolioValue(portfolio.value);
          
          // Set account value (portfolio + available cash)
          setAccountValue(portfolio.value + 375000); // Simulated available cash
        }
      } catch (error) {
        console.error("Failed to load dashboard data:", error);
        toast({
          title: "Data Load Error",
          description: "Failed to load market data. Please check your API configuration.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };
    
    checkApiAndLoadData();
  }, []);
  
  // Available cash (account value - portfolio value)
  const availableCash = accountValue - portfolioValue;
  
  // If API is not configured, show a setup prompt
  if (!isApiConfigured && !isLoading) {
    return (
      <div className="min-h-screen bg-trading-background">
        <Navbar />
        <main className="container mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold mb-6">Welcome to StockTrader Pro</h1>
          
          <Card className="bg-white mb-6 p-6">
            <div className="flex flex-col items-center text-center py-8">
              <div className="mb-6 p-4 bg-blue-50 rounded-full">
                <TrendingUp size={48} className="text-trading-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Configure Angel One API</h2>
              <p className="text-gray-600 mb-6 max-w-lg">
                To access real-time market data and trading features, you need to configure your Angel One API credentials.
              </p>
              <Button 
                onClick={() => navigate('/api-config')}
                size="lg"
                className="bg-trading-primary hover:bg-blue-700"
              >
                Set Up API Connection
              </Button>
            </div>
          </Card>
        </main>
      </div>
    );
  }
  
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
        <div className="mb-8">
          <MarketOverview indices={marketIndices} isLoading={isLoading} />
        </div>
        
        {/* Three Column Layout for Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Watchlist */}
          <div className="lg:col-span-1">
            <WatchlistCard watchlist={watchlistItems} />
          </div>
          
          {/* Portfolio Summary */}
          <div className="lg:col-span-1">
            <PortfolioSummary />
          </div>
          
          {/* Recent Orders */}
          <div className="lg:col-span-1">
            <RecentOrders />
          </div>
        </div>
        
        {/* Market Analysis */}
        <div className="mb-8">
          <MarketAnalysis />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
