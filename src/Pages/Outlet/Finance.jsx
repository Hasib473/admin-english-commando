import { useState } from "react";
import { FaDownload, FaPrint } from "react-icons/fa";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";

const transactionsData = [
  { id: "#TRX-90821", user: "Sanjida Rahman", amount: "TK 499", date: "Oct 24, 2023 10:45 AM", method: "bKash", status: "completed" },
  { id: "#TRX-90820", user: "Rafiqul Islam", amount: "TK 499", date: "Oct 24, 2023 09:12 AM", method: "Bank Transfer", status: "pending" },
  { id: "#TRX-90819", user: "Ayesha Siddiqua", amount: "TK 499", date: "Oct 23, 2023 04:30 PM", method: "Rocket", status: "completed" },
  { id: "#TRX-90818", user: "Mahmud Hasan", amount: "TK 499", date: "Oct 23, 2023 02:15 PM", method: "Credit Card", status: "failed" },
  { id: "#TRX-90817", user: "Nadia Haque", amount: "TK 499", date: "Oct 22, 2023 11:00 AM", method: "bKash", status: "completed" },
];

const statusStyles = {
  completed: "bg-green-100 text-green-600",
  pending: "bg-yellow-100 text-yellow-600",
  failed: "bg-red-100 text-red-600",
};

export default function Financials() {
  const [data] = useState(transactionsData);

  return (
    <div className="min-h-screen bg-[#eaf2f9] p-4 sm:p-6 lg:p-8 font-sans">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#1a2e4a]">
            Financials & Payments
          </h1>
          <p className="text-sm text-gray-500">Manage transactions</p>
        </div>

        <button className="bg-[#1084B9] hover:bg-blue-700 text-white text-xs sm:text-sm px-4 py-2 rounded-md flex items-center gap-2">
          + RECORD MANUAL PAYMENT
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white border border-blue-200 rounded-xl p-4 mb-5 flex flex-col lg:flex-row gap-3 lg:items-end">
        
        <div className="flex flex-col w-full lg:w-auto">
          <label className="text-[11px] text-gray-500 mb-1">DATE RANGE</label>
          <select className="border border-blue-200 rounded-md px-3 py-2 text-sm">
            <option>Last 7 Days</option>
          </select>
        </div>

        <div className="flex flex-col w-full lg:w-auto">
          <label className="text-[11px] text-gray-500 mb-1">PAYMENT STATUS</label>
          <select className="border border-blue-200 rounded-md px-3 py-2 text-sm">
            <option>All Status</option>
          </select>
        </div>

        <div className="flex flex-col w-full lg:w-auto">
          <label className="text-[11px] text-gray-500 mb-1">PAYMENT METHOD</label>
          <select className="border border-blue-200 rounded-md px-3 py-2 text-sm">
            <option>All Methods</option>
          </select>
        </div>

        <div className="flex gap-2 mt-2 lg:mt-0">
          <button className="px-3 py-2 text-sm border border-blue-200 rounded-md">
            CLEAR
          </button>
          <button className="px-3 py-2 text-sm bg-[#1084B9] text-white rounded-md">
            APPLY FILTERS
          </button>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-white border border-blue-200 rounded-xl overflow-hidden">

        {/* Search + actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 border-b border-blue-100">
          <input
            type="text"
            placeholder="Search transactions..."
            className="w-full sm:w-64 px-3 py-2 border border-blue-200 rounded-md text-sm"
          />

          <div className="flex gap-2">
            <button className="p-2 border border-blue-200 rounded-md text-gray-500 hover:bg-gray-50">
              <FaDownload size={14} />
            </button>
            <button className="p-2 border border-blue-200 rounded-md text-gray-500 hover:bg-gray-50">
              <FaPrint size={14} />
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[700px]">
            <thead>
              <tr className="bg-blue-50 text-gray-500 text-[11px] uppercase tracking-wider">
                <th className="text-left px-4 py-3">Transaction ID</th>
                <th className="text-left px-4 py-3">User</th>
                <th className="text-left px-4 py-3">Amount</th>
                <th className="text-left px-4 py-3">Date</th>
                <th className="text-left px-4 py-3">Method</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-right px-4 py-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {data.map((trx) => (
                <tr key={trx.id} className="border-b border-blue-50 hover:bg-blue-50/40">
                  <td className="px-4 py-3 text-blue-600 font-medium">{trx.id}</td>
                  <td className="px-4 py-3">{trx.user}</td>
                  <td className="px-4 py-3">{trx.amount}</td>
                  <td className="px-4 py-3 text-gray-500">{trx.date}</td>
                  <td className="px-4 py-3">{trx.method}</td>
                  <td className="px-4 py-3">
                    <span className={`text-[11px] px-2 py-1 rounded-full font-medium ${statusStyles[trx.status]}`}>
                      {trx.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">⋮</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between px-4 py-3 text-sm text-gray-500 gap-3">
          <p>Showing 1 to 5 of 1,245 entries</p>

          <div className="flex items-center gap-1">
            <button className="w-7 h-7 flex items-center justify-center border rounded-md">
              <MdKeyboardArrowLeft />
            </button>
            <button className="w-7 h-7 bg-blue-600 text-white rounded-md">1</button>
            <button className="w-7 h-7 border rounded-md">2</button>
            <button className="w-7 h-7 border rounded-md">3</button>
            <button className="w-7 h-7 flex items-center justify-center border rounded-md">
              <MdKeyboardArrowRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}