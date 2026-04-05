import { useState } from "react";

const initialOrders = [
  { id: "#12512B", date: "May 5, 4:20 PM", customer: "Tom Anderson", payment: "Paid", status: "Ready", total: 49.9 },
  { id: "#12523C", date: "May 5, 4:15 PM", customer: "Jayden Walker", payment: "Paid", status: "Ready", total: 34.36 },
  { id: "#51232A", date: "May 5, 4:15 PM", customer: "Inez Kim", payment: "Paid", status: "Ready", total: 5.51 },
  { id: "#23534D", date: "May 5, 4:12 PM", customer: "Francisco Henry", payment: "Paid", status: "Shipped", total: 29.74 },
  { id: "#51323C", date: "May 5, 4:12 PM", customer: "Violet Phillips", payment: "Paid", status: "Shipped", total: 23.06 },
  { id: "#35622A", date: "May 5, 4:12 PM", customer: "Rosetta Becker", payment: "Paid", status: "Shipped", total: 87.44 },
  { id: "#34232D", date: "May 5, 4:10 PM", customer: "Dean Love", payment: "Paid", status: "Ready", total: 44.55 },
  { id: "#56212D", date: "May 5, 4:08 PM", customer: "Nettie Tyler", payment: "Paid", status: "Ready", total: 36.79 },
  { id: "#23534D2", date: "May 5, 4:04 PM", customer: "Miguel Harris", payment: "Pending", status: "Ready", total: 50.54 },
  { id: "#12523C2", date: "May 5, 4:04 PM", customer: "Angel Conner", payment: "Pending", status: "Ready", total: 63.47 },
  { id: "#51232A2", date: "May 5, 4:03 PM", customer: "Rosalie Singleton", payment: "Pending", status: "Received", total: 91.63 },
];

export default function Orders() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("newest");
  const [selected, setSelected] = useState([]);
  const [page, setPage] = useState(1);

  const perPage = 5;


  const filtered = initialOrders.filter(
    (o) =>
      o.customer.toLowerCase().includes(search.toLowerCase()) ||
      o.id.toLowerCase().includes(search.toLowerCase())
  );

  
  const sorted = [...filtered].sort((a, b) =>
    filter === "newest" ? b.id.localeCompare(a.id) : a.id.localeCompare(b.id)
  );

  
  const totalPages = Math.ceil(sorted.length / perPage);
  const paginated = sorted.slice((page - 1) * perPage, page * perPage);

  const toggleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((i) => i !== id)
        : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (selected.length === paginated.length) {
      setSelected([]);
    } else {
      setSelected(paginated.map((o) => o.id));
    }
  };

  const badge = (type) => {
    switch (type) {
      case "Paid":
        return "bg-green-100 text-green-600";
      case "Pending":
        return "bg-gray-200 text-gray-600";
      case "Ready":
        return "bg-orange-100 text-orange-600";
      case "Shipped":
        return "bg-gray-300 text-gray-700";
      case "Received":
        return "bg-blue-100 text-blue-600";
      default:
        return "";
    }
  };

  return (
    <div className="bg-[#F5F6FA] p-6 min-h-screen">
      <div className="bg-white rounded-2xl p-6 w-[100%]">

       
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-semibold">Orders</h1>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">
            + Add order
          </button>
        </div>

        
        <div className="flex gap-3 mb-4">
          <input
            type="text"
            placeholder="Search..."
            className="border rounded-lg px-3 py-2 text-sm w-60"
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="border rounded-lg px-3 py-2 text-sm"
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </select>
        </div>

      
        <div>
          <div className="grid grid-cols-6 text-sm text-gray-400 border-b pb-2">
            <input type="checkbox" onChange={toggleAll} />
            <span>Order</span>
            <span>Date</span>
            <span>Customer</span>
            <span>Payment</span>
            <span>Status</span>
          </div>

          <div className="space-y-3 mt-3">
            {paginated.map((o) => (
              <div
                key={o.id}
                className="grid grid-cols-6 items-center text-sm"
              >
                <input
                  type="checkbox"
                  checked={selected.includes(o.id)}
                  onChange={() => toggleSelect(o.id)}
                />

                <span className="font-medium">{o.id}</span>
                <span>{o.date}</span>
                <span>{o.customer}</span>

                <span className={`px-2 py-1 rounded text-xs ${badge(o.payment)}`}>
                  {o.payment}
                </span>

                <span className={`px-2 py-1 rounded text-xs ${badge(o.status)}`}>
                  {o.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* PAGINATION */}
        <div className="flex justify-between items-center mt-6 text-sm">
          <span>
            Page {page} of {totalPages}
          </span>

          <div className="flex gap-2">
            <button
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              className="px-3 py-1 border rounded"
            >
              ←
            </button>

            <button
              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
              className="px-3 py-1 border rounded"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 