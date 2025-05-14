
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/utils/formatters";

// Mock data for recent orders
const recentOrders = [
  {
    id: "ord-001",
    symbol: "RELIANCE",
    name: "Reliance Industries",
    quantity: 10,
    price: 2456.75,
    type: "buy",
    status: "completed",
    date: "2023-06-15T09:30:00",
  },
  {
    id: "ord-002",
    symbol: "TCS",
    name: "Tata Consultancy Services",
    quantity: 5,
    price: 3500.50,
    type: "sell",
    status: "completed",
    date: "2023-06-14T11:45:00",
  },
  {
    id: "ord-003",
    symbol: "INFY",
    name: "Infosys",
    quantity: 15,
    price: 1456.25,
    type: "buy",
    status: "pending",
    date: "2023-06-15T14:20:00",
  },
];

const RecentOrders = () => {
  return (
    <Card className="bg-white">
      <CardHeader className="pb-2">
        <CardTitle className="text-xl font-semibold">Recent Orders</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left pb-2 font-medium text-gray-600">Symbol</th>
                <th className="text-left pb-2 font-medium text-gray-600">Type</th>
                <th className="text-left pb-2 font-medium text-gray-600">Quantity</th>
                <th className="text-right pb-2 font-medium text-gray-600">Price</th>
                <th className="text-right pb-2 font-medium text-gray-600">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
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
                  <td className="py-3 text-right">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      order.status === "completed" 
                        ? "bg-blue-100 text-blue-800" 
                        : "bg-yellow-100 text-yellow-800"
                    }`}>
                      {order.status.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-3 flex justify-end">
          <button className="text-sm text-trading-primary font-medium">View all orders</button>
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentOrders;
