
import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navigation/Navbar";
import { Card, CardContent, CardHeader, CardDescription, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { angelOneService } from "@/services/angelOneService";
import { toast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

const ApiConfig = () => {
  const [apiKey, setApiKey] = useState("");
  const [isConfigured, setIsConfigured] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if API key is already configured
    const checkApiKey = async () => {
      const initialized = await angelOneService.initialize();
      setIsConfigured(initialized);
      
      if (initialized) {
        // If already configured, get the key from local storage for display
        const storedKey = localStorage.getItem('angelone_api_key');
        if (storedKey) {
          // Only show last 4 characters
          setApiKey("•".repeat(8) + storedKey.slice(-4));
        }
      }
    };
    
    checkApiKey();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!apiKey.trim()) {
      toast({
        title: "Error",
        description: "API key cannot be empty",
        variant: "destructive",
      });
      return;
    }
    
    // Save API key
    angelOneService.setApiKey(apiKey);
    
    toast({
      title: "Success",
      description: "Angel One API key has been configured successfully",
    });
    
    setIsConfigured(true);
    
    // Redirect to dashboard
    navigate("/dashboard");
  };

  const handleReset = () => {
    localStorage.removeItem('angelone_api_key');
    setApiKey("");
    setIsConfigured(false);
    
    toast({
      title: "API Key Reset",
      description: "Angel One API key has been removed",
    });
  };

  return (
    <div className="min-h-screen bg-trading-background">
      <Navbar />
      <main className="container mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold mb-6">API Configuration</h1>
        
        <Card className="bg-white max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Angel One API Setup</CardTitle>
            <CardDescription>
              Configure your Angel One API credentials to enable real-time market data
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="apiKey" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  API Key
                </label>
                <Input
                  id="apiKey"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  type={isConfigured ? "text" : "password"}
                  placeholder="Enter your Angel One API key"
                  disabled={isConfigured}
                />
              </div>
              
              <div className="pt-4 flex justify-end space-x-2">
                {isConfigured ? (
                  <Button type="button" variant="destructive" onClick={handleReset}>
                    Reset API Key
                  </Button>
                ) : (
                  <Button type="submit">
                    Save API Key
                  </Button>
                )}
              </div>
              
              {!isConfigured && (
                <div className="mt-4">
                  <h3 className="font-medium text-sm mb-2">How to get your API Key:</h3>
                  <ol className="list-decimal list-inside text-sm space-y-1 text-gray-600">
                    <li>Log in to your Angel One account</li>
                    <li>Navigate to Settings {'>'} API Keys</li>
                    <li>Generate a new API key if you don't have one</li>
                    <li>Copy and paste the API key here</li>
                  </ol>
                </div>
              )}
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default ApiConfig;
