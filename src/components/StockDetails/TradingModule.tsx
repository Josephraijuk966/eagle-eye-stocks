
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { orderTypes } from "@/utils/mockData";
import { formatCurrency } from "@/utils/formatters";

interface TradingModuleProps {
  stockName: string;
  stockSymbol: string;
  currentPrice: number;
}

const TradingModule: React.FC<TradingModuleProps> = ({
  stockName,
  stockSymbol,
  currentPrice
}) => {
  const { toast } = useToast();
  const [action, setAction] = useState<"buy" | "sell">("buy");
  const [quantity, setQuantity] = useState(1);
  const [orderType, setOrderType] = useState("market");
  const [limitPrice, setLimitPrice] = useState(currentPrice);
  const [stopLossPrice, setStopLossPrice] = useState(currentPrice * 0.95);

  const estimatedValue = currentPrice * quantity;
  
  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    if (value > 0) setQuantity(value);
    else setQuantity(1);
  };

  const handleSubmit = () => {
    const orderDetails = {
      action,
      stockSymbol,
      quantity,
      orderType,
      price: orderType === "market" ? currentPrice : orderType === "limit" ? limitPrice : stopLossPrice
    };
    
    console.log("Order submitted:", orderDetails);
    
    toast({
      title: "Order Placed Successfully",
      description: `${action === "buy" ? "Bought" : "Sold"} ${quantity} ${stockSymbol} at ${formatCurrency(currentPrice)}`,
    });
  };

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold">Place Order</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="buy" className="mb-4">
          <TabsList className="grid grid-cols-2 mb-4">
            <TabsTrigger 
              value="buy"
              className="data-[state=active]:bg-trading-gain data-[state=active]:text-white"
              onClick={() => setAction("buy")}
            >
              Buy
            </TabsTrigger>
            <TabsTrigger 
              value="sell"
              className="data-[state=active]:bg-trading-loss data-[state=active]:text-white"
              onClick={() => setAction("sell")}
            >
              Sell
            </TabsTrigger>
          </TabsList>

          {/* Common form content for both tabs */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity</Label>
                <Input
                  id="quantity"
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={handleQuantityChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="orderType">Order Type</Label>
                <Select value={orderType} onValueChange={setOrderType}>
                  <SelectTrigger id="orderType">
                    <SelectValue placeholder="Select order type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Order Types</SelectLabel>
                      {orderTypes.map(type => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {orderType === "limit" && (
              <div className="space-y-2">
                <Label htmlFor="limitPrice">Limit Price</Label>
                <Input
                  id="limitPrice"
                  type="number"
                  step="0.01"
                  value={limitPrice}
                  onChange={(e) => setLimitPrice(parseFloat(e.target.value))}
                />
              </div>
            )}

            {orderType === "stopLoss" && (
              <div className="space-y-2">
                <Label htmlFor="stopLossPrice">Stop Loss Price</Label>
                <Input
                  id="stopLossPrice"
                  type="number"
                  step="0.01"
                  value={stopLossPrice}
                  onChange={(e) => setStopLossPrice(parseFloat(e.target.value))}
                />
              </div>
            )}

            <div className="pt-2 border-t border-gray-100">
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Market Price:</span>
                <span className="font-medium">{formatCurrency(currentPrice)}</span>
              </div>
              <div className="flex justify-between mb-4">
                <span className="text-gray-600">Total Value:</span>
                <span className="font-bold">{formatCurrency(estimatedValue)}</span>
              </div>

              <Button 
                className={`w-full ${
                  action === "buy" 
                    ? "bg-trading-gain hover:bg-trading-gain/90" 
                    : "bg-trading-loss hover:bg-trading-loss/90"
                }`}
                onClick={handleSubmit}
              >
                {action === "buy" ? "Buy" : "Sell"} {stockSymbol}
              </Button>
            </div>
          </div>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default TradingModule;
