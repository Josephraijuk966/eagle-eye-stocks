
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navigation/Navbar";
import { BarChart2, LineChart, TrendingUp } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-trading-background to-white py-20">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Trade Smarter with <span className="text-trading-primary">StockTrade</span>
            </h1>
            <p className="text-xl mb-8 text-gray-700">
              Real-time market data, advanced analytics, and intelligent trading strategies at your fingertips.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={() => navigate("/signup")}
                className="bg-trading-primary hover:bg-trading-secondary text-lg px-8 py-6"
              >
                Get Started
              </Button>
              <Button 
                variant="outline" 
                onClick={() => navigate("/login")}
                className="border-trading-primary text-trading-primary hover:bg-trading-primary/10 text-lg px-8 py-6"
              >
                Log In
              </Button>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="bg-white rounded-xl shadow-xl p-4 transform rotate-3 z-10 relative">
                <div className="h-52 bg-gradient-to-r from-blue-50 to-gray-50 rounded-lg flex items-center justify-center">
                  <BarChart2 className="h-32 w-32 text-trading-primary opacity-70" />
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-xl p-4 transform -rotate-3 absolute top-8 left-8 z-0">
                <div className="h-52 bg-gradient-to-r from-blue-50 to-gray-50 rounded-lg flex items-center justify-center">
                  <LineChart className="h-32 w-32 text-trading-primary opacity-50" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose StockTrade?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-trading-background/30 rounded-xl p-6 shadow-sm">
              <div className="bg-trading-primary/10 rounded-full w-14 h-14 flex items-center justify-center mb-6">
                <TrendingUp className="h-7 w-7 text-trading-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Real-Time Data</h3>
              <p className="text-gray-600">
                Access live market data for Nifty 50, Sensex, and Bank Nifty with minimal delay.
              </p>
            </div>
            <div className="bg-trading-background/30 rounded-xl p-6 shadow-sm">
              <div className="bg-trading-primary/10 rounded-full w-14 h-14 flex items-center justify-center mb-6">
                <BarChart2 className="h-7 w-7 text-trading-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Advanced Analytics</h3>
              <p className="text-gray-600">
                Technical indicators like EMA, RSI, and MACD to help you make informed decisions.
              </p>
            </div>
            <div className="bg-trading-background/30 rounded-xl p-6 shadow-sm">
              <div className="bg-trading-primary/10 rounded-full w-14 h-14 flex items-center justify-center mb-6">
                <LineChart className="h-7 w-7 text-trading-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Algorithmic Trading</h3>
              <p className="text-gray-600">
                Create and deploy automated trading strategies based on predefined rules.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-trading-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to start trading?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of traders who have already discovered the StockTrade advantage.
          </p>
          <Button 
            onClick={() => navigate("/signup")}
            variant="secondary"
            size="lg"
            className="text-trading-primary bg-white hover:bg-gray-100"
          >
            Create Free Account
          </Button>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between">
            <div className="mb-8 md:mb-0">
              <div className="flex items-center mb-4">
                <BarChart2 className="h-8 w-8 text-trading-primary mr-2" />
                <span className="text-xl font-bold">StockTrade</span>
              </div>
              <p className="text-gray-400 max-w-xs">
                Advanced stock trading platform with real-time data and algorithmic trading capabilities.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">Platform</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white">Features</a></li>
                  <li><a href="#" className="hover:text-white">Pricing</a></li>
                  <li><a href="#" className="hover:text-white">Security</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4">Company</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white">About</a></li>
                  <li><a href="#" className="hover:text-white">Careers</a></li>
                  <li><a href="#" className="hover:text-white">Contact</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4">Resources</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white">Blog</a></li>
                  <li><a href="#" className="hover:text-white">Help Center</a></li>
                  <li><a href="#" className="hover:text-white">API</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} StockTrade. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
