
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navigation/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, Search, X, Edit2, Save } from "lucide-react";

interface WatchlistItem {
  id: string;
  symbol: string;
  exchange: string;
  added_at: string;
  watchlist_id: string;
}

interface Watchlist {
  id: string;
  name: string;
  created_at: string;
  updated_at: string;
}

const WatchlistPage = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [watchlists, setWatchlists] = useState<Watchlist[]>([]);
  const [currentWatchlist, setCurrentWatchlist] = useState<Watchlist | null>(null);
  const [watchlistItems, setWatchlistItems] = useState<WatchlistItem[]>([]);
  const [symbolInput, setSymbolInput] = useState("");
  const [exchangeInput, setExchangeInput] = useState("NSE");
  const [searchQuery, setSearchQuery] = useState("");
  const [editingWatchlist, setEditingWatchlist] = useState<string | null>(null);
  const [newWatchlistName, setNewWatchlistName] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  // Fetch user's watchlists
  useEffect(() => {
    async function fetchWatchlists() {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          navigate("/login");
          return;
        }

        const { data, error } = await supabase
          .from("watchlists")
          .select("*")
          .order("created_at");

        if (error) throw error;
        
        if (data && data.length > 0) {
          setWatchlists(data);
          setCurrentWatchlist(data[0]);
        }
        
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching watchlists:", error);
        toast({
          title: "Error",
          description: "Failed to load watchlists",
          variant: "destructive"
        });
        setIsLoading(false);
      }
    }

    fetchWatchlists();
  }, [navigate, toast]);

  // Fetch watchlist items when current watchlist changes
  useEffect(() => {
    async function fetchWatchlistItems() {
      if (!currentWatchlist) return;
      
      try {
        const { data, error } = await supabase
          .from("watchlist_items")
          .select("*")
          .eq("watchlist_id", currentWatchlist.id)
          .order("added_at");

        if (error) throw error;
        setWatchlistItems(data || []);
      } catch (error) {
        console.error("Error fetching watchlist items:", error);
        toast({
          title: "Error",
          description: "Failed to load watchlist items",
          variant: "destructive"
        });
      }
    }

    fetchWatchlistItems();
  }, [currentWatchlist, toast]);

  const handleAddSymbol = async () => {
    if (!symbolInput.trim() || !currentWatchlist) return;
    
    try {
      const { data, error } = await supabase
        .from("watchlist_items")
        .insert({
          watchlist_id: currentWatchlist.id,
          symbol: symbolInput.toUpperCase().trim(),
          exchange: exchangeInput
        })
        .select();

      if (error) throw error;
      
      setWatchlistItems([...watchlistItems, data[0]]);
      setSymbolInput("");
      
      toast({
        title: "Success",
        description: `Added ${symbolInput.toUpperCase()} to your watchlist`,
      });
    } catch (error) {
      console.error("Error adding symbol:", error);
      toast({
        title: "Error",
        description: "Failed to add symbol to watchlist",
        variant: "destructive"
      });
    }
  };

  const handleRemoveSymbol = async (id: string) => {
    try {
      const { error } = await supabase
        .from("watchlist_items")
        .delete()
        .eq("id", id);

      if (error) throw error;
      
      setWatchlistItems(watchlistItems.filter(item => item.id !== id));
      
      toast({
        title: "Success",
        description: "Symbol removed from watchlist",
      });
    } catch (error) {
      console.error("Error removing symbol:", error);
      toast({
        title: "Error",
        description: "Failed to remove symbol",
        variant: "destructive"
      });
    }
  };

  const handleCreateWatchlist = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      
      const newName = `New Watchlist ${watchlists.length + 1}`;
      const { data, error } = await supabase
        .from("watchlists")
        .insert({
          user_id: user.id,
          name: newName
        })
        .select();

      if (error) throw error;
      
      const newWatchlist = data[0];
      setWatchlists([...watchlists, newWatchlist]);
      setCurrentWatchlist(newWatchlist);
      
      toast({
        title: "Success",
        description: "New watchlist created",
      });
    } catch (error) {
      console.error("Error creating watchlist:", error);
      toast({
        title: "Error",
        description: "Failed to create watchlist",
        variant: "destructive"
      });
    }
  };

  const handleRenameWatchlist = async () => {
    if (!editingWatchlist || !newWatchlistName.trim()) return;
    
    try {
      const { error } = await supabase
        .from("watchlists")
        .update({ name: newWatchlistName, updated_at: new Date().toISOString() })
        .eq("id", editingWatchlist);

      if (error) throw error;
      
      setWatchlists(watchlists.map(w => 
        w.id === editingWatchlist ? {...w, name: newWatchlistName} : w
      ));
      
      if (currentWatchlist?.id === editingWatchlist) {
        setCurrentWatchlist({...currentWatchlist, name: newWatchlistName});
      }
      
      setEditingWatchlist(null);
      setNewWatchlistName("");
      
      toast({
        title: "Success",
        description: "Watchlist renamed",
      });
    } catch (error) {
      console.error("Error renaming watchlist:", error);
      toast({
        title: "Error",
        description: "Failed to rename watchlist",
        variant: "destructive"
      });
    }
  };

  const filteredWatchlistItems = watchlistItems.filter(item => 
    item.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleViewStock = (symbol: string) => {
    navigate(`/stock/${symbol}`);
  };

  return (
    <div className="min-h-screen bg-trading-background">
      <Navbar />
      <main className="container mx-auto px-4 py-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Watchlists</h1>
          <Button onClick={handleCreateWatchlist} className="flex items-center gap-1">
            <Plus className="h-4 w-4" /> New Watchlist
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Watchlist Selector */}
          <div className="lg:col-span-1">
            <Card className="bg-white">
              <CardHeader className="pb-2">
                <CardTitle className="text-xl font-semibold">My Watchlists</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-1">
                  {watchlists.map(watchlist => (
                    <li key={watchlist.id} className="relative">
                      {editingWatchlist === watchlist.id ? (
                        <div className="flex gap-2 items-center">
                          <Input 
                            value={newWatchlistName} 
                            onChange={e => setNewWatchlistName(e.target.value)}
                            className="flex-grow"
                          />
                          <Button 
                            size="icon" 
                            variant="ghost" 
                            onClick={handleRenameWatchlist}
                            className="h-8 w-8"
                          >
                            <Save className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="icon" 
                            variant="ghost" 
                            onClick={() => {
                              setEditingWatchlist(null);
                              setNewWatchlistName("");
                            }}
                            className="h-8 w-8"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <div 
                          className={`flex justify-between items-center p-2 rounded-md cursor-pointer ${
                            currentWatchlist?.id === watchlist.id 
                              ? "bg-trading-primary text-white" 
                              : "hover:bg-gray-100"
                          }`}
                          onClick={() => setCurrentWatchlist(watchlist)}
                        >
                          <span>{watchlist.name}</span>
                          <Button 
                            size="icon" 
                            variant="ghost" 
                            onClick={(e) => {
                              e.stopPropagation();
                              setEditingWatchlist(watchlist.id);
                              setNewWatchlistName(watchlist.name);
                            }}
                            className={`h-8 w-8 ${
                              currentWatchlist?.id === watchlist.id 
                                ? "text-white hover:bg-trading-secondary" 
                                : "text-gray-500 hover:bg-gray-200"
                            }`}
                          >
                            <Edit2 className="h-4 w-4" />
                          </Button>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Watchlist Items */}
          <div className="lg:col-span-3">
            <Card className="bg-white">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-xl font-semibold">
                    {currentWatchlist ? currentWatchlist.name : "Watchlist"}
                  </CardTitle>
                  <div className="relative">
                    <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <Input 
                      placeholder="Search symbols" 
                      className="pl-9" 
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {/* Add new symbol form */}
                <div className="flex gap-2 mb-4">
                  <Input
                    placeholder="Add symbol (e.g., RELIANCE)"
                    value={symbolInput}
                    onChange={e => setSymbolInput(e.target.value)}
                    className="flex-grow"
                  />
                  <select 
                    className="border border-gray-300 rounded-md px-3" 
                    value={exchangeInput}
                    onChange={e => setExchangeInput(e.target.value)}
                  >
                    <option value="NSE">NSE</option>
                    <option value="BSE">BSE</option>
                  </select>
                  <Button onClick={handleAddSymbol}>Add</Button>
                </div>

                {/* Watchlist items */}
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left pb-2 font-medium text-gray-600">Symbol</th>
                        <th className="text-left pb-2 font-medium text-gray-600">Exchange</th>
                        <th className="text-left pb-2 font-medium text-gray-600">Added On</th>
                        <th className="text-right pb-2 font-medium text-gray-600">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredWatchlistItems.length > 0 ? (
                        filteredWatchlistItems.map((item) => (
                          <tr 
                            key={item.id} 
                            className="border-b border-gray-100 hover:bg-gray-50"
                          >
                            <td 
                              className="py-3 cursor-pointer text-trading-primary font-medium"
                              onClick={() => handleViewStock(item.symbol)}
                            >
                              {item.symbol}
                            </td>
                            <td className="py-3">{item.exchange}</td>
                            <td className="py-3">{new Date(item.added_at).toLocaleDateString()}</td>
                            <td className="py-3 text-right">
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="h-8 w-8 text-red-500 hover:text-red-700 hover:bg-red-50"
                                onClick={() => handleRemoveSymbol(item.id)}
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={4} className="py-8 text-center text-gray-500">
                            {isLoading 
                              ? "Loading watchlist items..." 
                              : "Your watchlist is empty. Add symbols to track them here."}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default WatchlistPage;
