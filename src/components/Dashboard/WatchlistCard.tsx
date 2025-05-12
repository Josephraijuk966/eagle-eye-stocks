
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WatchlistItem } from "@/types";
import { formatShortPercentage } from "@/utils/formatters";
import { useNavigate } from "react-router-dom";

interface WatchlistCardProps {
  watchlist: WatchlistItem[];
}

const WatchlistCard: React.FC<WatchlistCardProps> = ({ watchlist }) => {
  const navigate = useNavigate();

  const handleStockClick = (stockId: string) => {
    navigate(`/stock/${stockId}`);
  };

  return (
    <Card className="bg-white">
      <CardHeader className="pb-2">
        <CardTitle className="text-xl font-semibold">My Watchlist</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left pb-2 font-medium text-gray-600">Symbol</th>
                <th className="text-left pb-2 font-medium text-gray-600">LTP</th>
                <th className="text-right pb-2 font-medium text-gray-600">Change</th>
              </tr>
            </thead>
            <tbody>
              {watchlist.length > 0 ? (
                watchlist.map((item) => (
                  <tr 
                    key={item.id} 
                    className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                    onClick={() => handleStockClick(item.id)}
                  >
                    <td className="py-3">
                      <div className="font-medium">{item.symbol}</div>
                      <div className="text-sm text-gray-500">{item.name}</div>
                    </td>
                    <td className="py-3">{item.currentPrice.toFixed(2)}</td>
                    <td className={`py-3 text-right ${
                      item.change >= 0 ? "text-trading-gain" : "text-trading-loss"
                    }`}>
                      {item.change.toFixed(2)} ({formatShortPercentage(item.changePercent)})
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="py-8 text-center text-gray-500">
                    Your watchlist is empty. Add stocks to track them here.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {watchlist.length > 0 && (
          <div className="mt-3 flex justify-end">
            <button className="text-sm text-trading-primary font-medium">View all</button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default WatchlistCard;
