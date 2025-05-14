
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  ResponsiveContainer, 
  Tooltip,
  Cell
} from "recharts";

// Mock data for sector performance
const sectorData = [
  { name: "IT", value: 3.2 },
  { name: "Pharma", value: -1.5 },
  { name: "Auto", value: 2.1 },
  { name: "Banking", value: 0.8 },
  { name: "Energy", value: -0.7 },
  { name: "FMCG", value: 1.3 },
];

// Mock data for market breadth
const breadthData = [
  { date: "Jun 10", advancing: 1250, declining: 750 },
  { date: "Jun 11", advancing: 1100, declining: 900 },
  { date: "Jun 12", advancing: 850, declining: 1150 },
  { date: "Jun 13", advancing: 950, declining: 1050 },
  { date: "Jun 14", advancing: 1300, declining: 700 },
  { date: "Jun 15", advancing: 1450, declining: 550 },
];

const MarketAnalysis = () => {
  const [activeTab, setActiveTab] = useState("sectors");
  
  return (
    <Card className="bg-white">
      <CardHeader className="pb-2">
        <CardTitle className="text-xl font-semibold">Market Analysis</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full mb-4">
            <TabsTrigger value="sectors" className="flex-1">Sector Performance</TabsTrigger>
            <TabsTrigger value="breadth" className="flex-1">Market Breadth</TabsTrigger>
          </TabsList>
          <TabsContent value="sectors" className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sectorData} layout="vertical">
                <XAxis 
                  type="number"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#6B7280' }}
                  domain={[-4, 4]}
                  tickFormatter={(value) => `${value}%`}
                />
                <YAxis 
                  dataKey="name" 
                  type="category"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#6B7280' }}
                  width={60}
                />
                <Tooltip 
                  formatter={(value: number) => [`${value}%`, "Change"]}
                />
                <Bar dataKey="value" minPointSize={2} barSize={20}>
                  {sectorData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.value >= 0 ? "#10B981" : "#EF4444"} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </TabsContent>
          <TabsContent value="breadth" className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={breadthData}>
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#6B7280' }}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#6B7280' }}
                />
                <Tooltip />
                <Line 
                  name="Advancing" 
                  type="monotone" 
                  dataKey="advancing" 
                  stroke="#10B981" 
                  strokeWidth={2}
                  dot={false}
                />
                <Line 
                  name="Declining" 
                  type="monotone" 
                  dataKey="declining" 
                  stroke="#EF4444" 
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </TabsContent>
        </Tabs>
        <div className="mt-3 flex justify-end">
          <button className="text-sm text-trading-primary font-medium">View detailed analysis</button>
        </div>
      </CardContent>
    </Card>
  );
};

export default MarketAnalysis;
