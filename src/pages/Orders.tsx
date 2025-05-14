
import React, { useState } from "react";
import Navbar from "@/components/Navigation/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatCurrency } from "@/utils/formatters";

// Mock data for orders
const openOrders = [
  {
    id: "ord-001",
    symbol: "RELIANCE",
    name: "Reliance Industries",
    quantity: 10,
    price: 2456.75,
    type: "buy",
    status: "open",
    date: "2023-06-15T09:30:00",
  },
  {
    id: "ord-002",
    symbol: "TCS",
    name: "Tata Consultancy Services",
    quantity: 5,
    price: 3500.50,
    type: "sell",
    status: "open",
    date: "2023-06-15T11:45:00",
  },
];

const completedOrders = [
  {
    id: "ord-003",
    symbol: "INFY",
    name: "Infosys",
    quantity: 15,
    price: 1456.25,
    type: "buy",
    status: "completed",
    date: "2023-06-14T14:20:00",
  },
  {
    id: "ord-004",
    symbol: "HDFCBANK",
    name: "HDFC Bank",
    quantity: 8,
    price: 1680.00,
    type: "buy",
    status: "completed",
    date: "2023-06-13T10:15:00",
  },
  {
    id: "ord-005",
    symbol: "WIPRO",
    name: "Wipro",
    quantity: 20,
    price: 410.75,
    type: "sell",
    status: "completed",
    date: "2023-06-10T15:30:00",
  },
];

const Orders = () => {
  const [activeTab, setActiveTab] = useState("open");
  
  return (
    <div className="min-h-screen bg-trading-background">
      <Navbar />
      <main className="container mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold mb-6">Orders</h1>
        
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-xl font-semibold">Order History</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="w-full mb-4">
                <TabsTrigger value="open" className="flex-1">Open Orders</TabsTrigger>
                <TabsTrigger value="completed" className="flex-1">Completed Orders</TabsTrigger>
              </TabsList>
              
              <TabsContent value="open">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left pb-2 font-medium text-gray-600">Symbol</th>
                        <th className="text-left pb-2 font-medium text-gray-600">Type</th>
                        <th className="text-left pb-2 font-medium text-gray-600">Quantity</th>
                        <th className="text-right pb-2 font-medium text-gray-600">Price</th>
                        <th className="text-right pb-2 font-medium text-gray-600">Date</th>
                        <th className="text-right pb-2 font-medium text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {openOrders.length > 0 ? (
                        openOrders.map((order) => (
                          <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="py-3">
                              <div className="font-medium">{order.symbol}</div>
                              <div className="text-sm text-gray-500">{order.name}</div>
                            </td>
                            <td className="py-3">
                              <span className={`px-2 py-1 rounded text-xs font-medium ${
                                order.type === "buy" 
                                  ? "bg-green-100 text-green-800" 
                                  : "bg-red-100 text-red-800"
                              }`}>
                                {order.type.toUpperCase()}
                              </span>
                            </td>
                            <td className="py-3">{order.quantity}</td>
                            <td className="py-3 text-right">{formatCurrency(order.price)}</td>
                            <td className="py-3 text-right">{new Date(order.date).toLocaleDateString()}</td>
                            <td className="py-3 text-right">
                              <button className="text-sm text-red-500 font-medium">Cancel</button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={6} className="py-8 text-center text-gray-500">
                            You have no open orders.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </TabsContent>
              
              <TabsContent value="completed">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left pb-2 font-medium text-gray-600">Symbol</th>
                        <th className="text-left pb-2 font-medium text-gray-600">Type</th>
                        <th className="text-left pb-2 font-medium text-gray-600">Quantity</th>
                        <th className="text-right pb-2 font-medium text-gray-600">Price</th>
                        <th className="text-right pb-2 font-medium text-gray-600">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {completedOrders.length > 0 ? (
                        completedOrders.map((order) => (
                          <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="py-3">
                              <div className="font-medium">{order.symbol}</div>
                              <div className="text-sm text-gray-500">{order.name}</div>
                            </td>
                            <td className="py-3">
                              <span className={`px-2 py-1 rounded text-xs font-medium ${
                                order.type === "buy" 
                                  ? "bg-green-100 text-green-800" 
                                  : "bg-red-100 text-red-800"
                              }`}>
                                {order.type.toUpperCase()}
                              </span>
                            </td>
                            <td className="py-3">{order.quantity}</td>
                            <td className="py-3 text-right">{formatCurrency(order.price)}</td>
                            <td className="py-3 text-right">{new Date(order.date).toLocaleDateString()}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="py-8 text-center text-gray-500">
                            You have no completed orders.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Orders;
