import React from "react";

export default function Dashboard() {
  const transactions = [
    { name: "Jagarnath S.", date: "24.05.2023", amount: "$124.97", status: "Paid" },
    { name: "Anand G.", date: "23.05.2023", amount: "$55.42", status: "Pending" },
    { name: "Kartik S.", date: "23.05.2023", amount: "$89.90", status: "Paid" },
    { name: "Rakesh S.", date: "22.05.2023", amount: "$144.94", status: "Pending" },
    { name: "Anup S.", date: "22.05.2023", amount: "$70.52", status: "Paid" },
    { name: "Jimmy P.", date: "22.05.2023", amount: "$70.52", status: "Paid" },
  ];

  const products = [
    { name: "Men Grey Hoodie", price: "$49.90", units: 204 },
    { name: "Women Striped T-Shirt", price: "$34.90", units: 155 },
    { name: "Women White T-Shirt", price: "$40.90", units: 120 },
    { name: "Men White T-Shirt", price: "$49.90", units: 204 },
    { name: "Women Red T-Shirt", price: "$34.90", units: 155 },
  ];
  const stats = [
    {
      title: "Sales",
      value: "$152k",
      bg: "bg-[#FDECEC]",
      icon: "",
    },
    {
      title: "Cost",
      value: "$99.7k",
      bg: "bg-[#FFF6E5]",
      icon: "",
    },
    {
      title: "Profit",
      value: "$32.1k",
      bg: "bg-[#EAF7F0]",
      icon: "",
    },
  ];

  const products1 = Array(5).fill({
    name: "Healthcare Erbology",
    category: "in Accessories",
    sales: "13,153",
  });

  const chart = [10, 5, 15, 10, 25, 35, 30, 50, 45, 25, 25, 35];

  return (
    <div className="bg-[#F5F6FA] min-h-screen p-6 font-sans">
      <h1 className="text-2xl font-semibold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* LEFT SIDE */}
        <div className="lg:col-span-3 space-y-6">
          {/* STATS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {stats.map((item, i) => (
              <div
                key={i}
                className={`${item.bg} rounded-2xl p-5 flex items-center justify-between`}
              >
                <div>
                  <p className="text-gray-500 text-sm">{item.title}</p>
                  <h2 className="text-xl font-bold mt-1">
                    {item.value}
                  </h2>
                </div>
                <div className="text-2xl">{item.icon}</div>
              </div>
            ))}
          </div>

          {/* CHART */}
          <div className="bg-white rounded-2xl p-5">
            <h2 className="font-semibold mb-4">Sales Revenue</h2>

            <div className="relative h-64 flex items-end gap-2">
              {chart.map((h, i) => (
                <div
                  key={i}
                  className="bg-blue-600 w-full rounded-md"
                  style={{ height: `${h * 3}px` }}
                ></div>
              ))}
            </div>

            <div className="flex justify-between text-xs text-gray-400 mt-3">
              {[
                "Jan",
                "Feb",
                "Mar",
                "Apr",
                "May",
                "Jun",
                "Jul",
                "Aug",
                "Sep",
                "Oct",
                "Nov",
                "Dec",
              ].map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-white rounded-2xl p-5 h-fit">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold">Top selling products</h2>
            <span className="text-sm text-gray-500 cursor-pointer">
              See All →
            </span>
          </div>

          <div className="space-y-4">
            {products.map((p, i) => (
              <div
                key={i}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                  <div>
                    <p className="text-sm font-medium">{p.name}</p>
                    <p className="text-xs text-gray-400">
                      {p.category}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-green-500 text-sm font-medium">
                    {p.sales}
                  </p>
                  <p className="text-xs text-gray-400">in sales</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="bg-[#F5F6FA] p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* LEFT: Transactions */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-semibold mb-5">Recent Transactions</h2>

          <div className="grid grid-cols-4 text-sm text-gray-400 border-b pb-2 mb-3">
            <span>Name</span>
            <span>Date</span>
            <span>Amount</span>
            <span>Status</span>
          </div>

          <div className="space-y-4">
            {transactions.map((t, i) => (
              <div key={i} className="grid grid-cols-4 items-center text-sm">
                <span className="font-medium text-gray-700">{t.name}</span>
                <span className="text-gray-500">{t.date}</span>
                <span className="text-gray-700">{t.amount}</span>

                <span>
                  <span
                    className={`px-3 py-1 rounded-lg text-xs font-medium ${
                      t.status === "Paid"
                        ? "bg-green-100 text-green-600"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {t.status}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Products */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-semibold mb-5">
            Top Products by Units Sold
          </h2>

          <div className="grid grid-cols-3 text-sm text-gray-400 border-b pb-2 mb-3">
            <span>Name</span>
            <span>Price</span>
            <span className="text-right">Units</span>
          </div>

          <div className="space-y-4">
            {products1.map((p, i) => (
              <div key={i} className="grid grid-cols-3 items-center text-sm">
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-md"></div>
                  <span className="text-gray-700">{p.name}</span>
                </div>

                <span className="text-gray-700">{p.price}</span>

                <span className="text-right text-gray-700">
                  {p.units}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
    </div>
  );
}
