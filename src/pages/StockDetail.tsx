
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "@/components/Navigation/Navbar";
import StockChart from "@/components/Charts/StockChart";
import TradingModule from "@/components/StockDetails/TradingModule";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Stock } from "@/types";
import { popularStocks } from "@/utils/mockData";

const StockDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [stock, setStock] = useState<Stock | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch stock details
    setTimeout(() => {
      const foundStock = popularStocks.find(s => s.id === id);
      if (foundStock) {
        setStock(foundStock);
      }
      setLoading(false);
    }, 500);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-trading-background">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <div className="flex justify-center items-center h-64">
            <div className="text-lg">Loading stock details...</div>
          </div>
        </main>
      </div>
    );
  }

  if (!stock) {
    return (
      <div className="min-h-screen bg-trading-background">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <div className="flex justify-center items-center h-64">
            <div className="text-lg">Stock not found</div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-trading-background">
      <Navbar />
      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Stock Chart */}
            <StockChart 
              stockName={stock.name}
              stockSymbol={stock.symbol}
              currentPrice={stock.currentPrice}
              change={stock.change}
              changePercent={stock.changePercent}
            />
            
            {/* Stock Info Tabs */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Stock Information</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="overview">
                  <TabsList className="grid grid-cols-3 mb-4">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="fundamentals">Fundamentals</TabsTrigger>
                    <TabsTrigger value="news">News</TabsTrigger>
                  </TabsList>
                  <TabsContent value="overview">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="text-sm font-medium text-gray-500 mb-1">Open</h4>
                        <p>₹{(stock.previousClose * 0.995).toFixed(2)}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-gray-500 mb-1">Previous Close</h4>
                        <p>₹{stock.previousClose.toFixed(2)}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-gray-500 mb-1">Day High</h4>
                        <p>₹{(stock.currentPrice * 1.02).toFixed(2)}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-gray-500 mb-1">Day Low</h4>
                        <p>₹{(stock.currentPrice * 0.98).toFixed(2)}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-gray-500 mb-1">52W High</h4>
                        <p>₹{(stock.currentPrice * 1.25).toFixed(2)}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-gray-500 mb-1">52W Low</h4>
                        <p>₹{(stock.currentPrice * 0.85).toFixed(2)}</p>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <h4 className="font-medium mb-2">About {stock.name}</h4>
                      <p className="text-sm text-gray-600">
                        {stock.name} is a leading company in its sector, providing innovative solutions to customers worldwide. 
                        The company has shown consistent growth over the years and is known for its strong market presence and reliable performance.
                      </p>
                    </div>
                  </TabsContent>
                  <TabsContent value="fundamentals">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="text-sm font-medium text-gray-500 mb-1">Market Cap</h4>
                        <p>₹{(stock.currentPrice * 1000000000).toExponential(2)}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-gray-500 mb-1">P/E Ratio</h4>
                        <p>{(Math.random() * 30 + 10).toFixed(2)}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-gray-500 mb-1">EPS (TTM)</h4>
                        <p>₹{(stock.currentPrice / (Math.random() * 15 + 10)).toFixed(2)}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-gray-500 mb-1">Dividend Yield</h4>
                        <p>{(Math.random() * 4).toFixed(2)}%</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-gray-500 mb-1">Beta</h4>
                        <p>{(Math.random() * 2).toFixed(2)}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-gray-500 mb-1">Volume</h4>
                        <p>{Math.floor(Math.random() * 10000000).toLocaleString()}</p>
                      </div>
                    </div>
                  </TabsContent>
                  <TabsContent value="news">
                    <div className="space-y-4">
                      <div className="pb-3 border-b border-gray-100">
                        <h4 className="font-medium mb-1">{stock.name} Reports Strong Q2 Results</h4>
                        <p className="text-sm text-gray-600 mb-1">
                          The company reported a 15% increase in revenue compared to the previous quarter.
                        </p>
                        <span className="text-xs text-gray-400">2 hours ago</span>
                      </div>
                      <div className="pb-3 border-b border-gray-100">
                        <h4 className="font-medium mb-1">Analysts Raise Target Price for {stock.symbol}</h4>
                        <p className="text-sm text-gray-600 mb-1">
                          Leading analysts have increased their target price following positive quarterly results.
                        </p>
                        <span className="text-xs text-gray-400">5 hours ago</span>
                      </div>
                      <div>
                        <h4 className="font-medium mb-1">{stock.name} Announces New Product Launch</h4>
                        <p className="text-sm text-gray-600 mb-1">
                          The company is set to introduce innovative products in the coming quarter.
                        </p>
                        <span className="text-xs text-gray-400">1 day ago</span>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
          
          {/* Trading Module */}
          <div>
            <TradingModule 
              stockName={stock.name}
              stockSymbol={stock.symbol}
              currentPrice={stock.currentPrice}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default StockDetail;
