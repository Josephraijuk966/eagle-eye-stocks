
import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navigation/Navbar";
import { Card, CardContent, CardHeader, CardDescription, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { angelOneService } from "@/services/angelOneService";
import { toast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { AlertCircle, CheckCircle2 } from "lucide-react";

const ApiConfig = () => {
  const [apiKey, setApiKey] = useState("");
  const [isConfigured, setIsConfigured] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [testStatus, setTestStatus] = useState<"idle" | "testing" | "success" | "error">("idle");
  const navigate = useNavigate();

  useEffect(() => {
    // Check if API key is already configured
    const checkApiKey = async () => {
      setIsLoading(true);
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
      setIsLoading(false);
    };
    
    checkApiKey();
  }, []);

  const testConnection = async () => {
    setTestStatus("testing");
    try {
      // Try to fetch market indices as a test
      const indices = await angelOneService.getMarketIndices();
      if (indices && indices.length > 0) {
        setTestStatus("success");
        toast({
          title: "Connection successful",
          description: "Successfully connected to Angel One API",
        });
      } else {
        throw new Error("No data returned");
      }
    } catch (error) {
      setTestStatus("error");
      toast({
        title: "Connection failed",
        description: "Could not connect to Angel One API",
        variant: "destructive",
      });
    }
  };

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
    
    setIsLoading(true);
    
    // Save API key
    angelOneService.setApiKey(apiKey);
    
    toast({
      title: "Success",
      description: "Angel One API key has been configured successfully",
    });
    
    setIsConfigured(true);
    setIsLoading(false);
    
    // Test the connection
    testConnection();
  };

  const handleReset = () => {
    localStorage.removeItem('angelone_api_key');
    localStorage.removeItem('angelone_token');
    setApiKey("");
    setIsConfigured(false);
    setTestStatus("idle");
    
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
            {isLoading ? (
              <div className="flex justify-center items-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-trading-primary"></div>
              </div>
            ) : (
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
                    <>
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={testConnection}
                        disabled={testStatus === "testing"}
                        className="flex items-center gap-2"
                      >
                        {testStatus === "testing" ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-current"></div>
                            Testing...
                          </>
                        ) : "Test Connection"}
                      </Button>
                      <Button type="button" variant="destructive" onClick={handleReset}>
                        Reset API Key
                      </Button>
                    </>
                  ) : (
                    <Button type="submit" disabled={!apiKey.trim() || isLoading}>
                      {isLoading ? "Saving..." : "Save API Key"}
                    </Button>
                  )}
                </div>
                
                {testStatus === "success" && (
                  <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-md flex items-start">
                    <CheckCircle2 className="text-green-500 mr-2 h-5 w-5 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-green-800">Connection Successful</h4>
                      <p className="text-sm text-green-700">Your API key is working correctly.</p>
                    </div>
                  </div>
                )}
                
                {testStatus === "error" && (
                  <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md flex items-start">
                    <AlertCircle className="text-red-500 mr-2 h-5 w-5 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-red-800">Connection Failed</h4>
                      <p className="text-sm text-red-700">Unable to connect to Angel One API. Please check your API key.</p>
                    </div>
                  </div>
                )}
                
                {!isConfigured && (
                  <div className="mt-4">
                    <h3 className="font-medium text-sm mb-2">How to get your API Key:</h3>
                    <ol className="list-decimal list-inside text-sm space-y-1 text-gray-600">
                      <li>Log in to your Angel One account</li>
                      <li>Navigate to Settings &gt; API Keys</li>
                      <li>Generate a new API key if you don't have one</li>
                      <li>Copy and paste the API key here</li>
                    </ol>
                  </div>
                )}
              </form>
            )}
          </CardContent>
          {isConfigured && (
            <CardFooter className="flex justify-center border-t pt-4">
              <Button 
                onClick={() => navigate('/dashboard')}
                variant="link"
              >
                Go to Dashboard
              </Button>
            </CardFooter>
          )}
        </Card>
      </main>
    </div>
  );
};

export default ApiConfig;
