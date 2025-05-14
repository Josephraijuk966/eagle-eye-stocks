
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MarketIndex } from "@/types";
import { formatShortPercentage } from "@/utils/formatters";
import { Skeleton } from "@/components/ui/skeleton";

interface MarketOverviewProps {
  indices: MarketIndex[];
  isLoading?: boolean;
}

const MarketOverview: React.FC<MarketOverviewProps> = ({ indices, isLoading = false }) => {
  return (
    <div className="mb-6">
      <h2 className="text-xl font-semibold mb-4">Market Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {isLoading ? (
          // Loading skeletons
          Array(3).fill(0).map((_, i) => (
            <Card key={`skeleton-${i}`} className="bg-white">
              <CardHeader className="pb-2">
                <Skeleton className="h-5 w-32" />
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center">
                  <Skeleton className="h-8 w-24" />
                  <Skeleton className="h-6 w-20" />
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          // Actual index cards
          indices.map((index) => (
            <Card key={index.id} className="bg-white">
              <CardHeader className="pb-2">
                <CardTitle className="text-md font-medium">{index.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold">{index.value.toFixed(2)}</span>
                  <div 
                    className={`px-2 py-1 rounded-md text-sm font-medium ${
                      index.change >= 0 
                        ? "bg-trading-gain/10 text-trading-gain" 
                        : "bg-trading-loss/10 text-trading-loss"
                    }`}
                  >
                    {index.change.toFixed(2)} ({formatShortPercentage(index.changePercent)})
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default MarketOverview;
