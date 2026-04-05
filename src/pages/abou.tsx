import React from "react";

const stats = [
  { title: "Sales", value: "$152k", bg: "bg-red-100" },
  { title: "Cost", value: "$99.7k", bg: "bg-yellow-100" },
  { title: "Profit", value: "$32.1k", bg: "bg-green-100" },
];

const products = new Array(5).fill({
  name: "Healthcare Erobology",
  category: "in Accessories",
  sales: "13,153",
});

export default function Dashboard() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {stats.map((item, i) => (
          <div key={i} className={`p-4 rounded-xl ${item.bg}`}>
            <p className="text-gray-500">{item.title}</p>
            <h2 className="text-xl font-bold">{item.value}</h2>
          </div>
        ))}

        {/* Top selling */}
        <div className="bg-white p-4 rounded-xl col-span-1 md:col-span-1">
          <div className="flex justify-between mb-4">
            <h2 className="font-semibold">Top selling products</h2>
            <span className="text-sm text-gray-500 cursor-pointer">See All →</span>
          </div>

          {products.map((p, i) => (
            <div key={i} className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-200 rounded"></div>
                <div>
                  <p className="text-sm font-medium">{p.name}</p>
                  <p className="text-xs text-gray-500">{p.category}</p>
                </div>
              </div>
              <p className="text-green-500 text-sm">{p.sales}</p>
            </div>
          ))}
        </div>
      </div>

      
      <div className="bg-white p-4 rounded-xl">
        <h2 className="font-semibold mb-4">Sales Revenue</h2>

        <div className="w-full h-64 flex items-end gap-2">
          {[10, 5, 15, 10, 25, 35, 30, 35, 50, 45, 25, 25].map((h, i) => (
            <div
              key={i}
              className="bg-blue-500 w-full rounded"
              style={{ height: `${h * 3}px` }}
            ></div>
          ))}
        </div>

        <div className="flex justify-between text-xs text-gray-400 mt-2">
          {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map(
            (m) => (
              <span key={m}>{m}</span>
            )
          )}
        </div>
      </div>
    </div>
  );
}
