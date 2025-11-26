'use client'
// Next.js + TailwindCSS UI layout mirroring the provided design
// File: app/page.tsx

import Image from "next/image";
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Search } from "lucide-react";

export default function Page() {
  return (
    <div className="min-h-screen w-full bg-[#111827] text-white flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-64 hidden md:block bg-[#1F2937] p-6 space-y-6 border-r border-gray-700">
        <h1 className="text-2xl font-bold">Product</h1>

        <div>
          <p className="text-sm uppercase tracking-wide text-gray-400 mb-2">Product Status</p>
          <div className="flex flex-wrap gap-2">
            {[
              { label: "All", count: 1708, active: true },
              { label: "Active", count: 1232 },
              { label: "Inactive", count: 250 },
              { label: "Draft", count: 36 },
            ].map((item) => (
              <button
                key={item.label}
                className={`px-3 py-1 rounded-xl border border-gray-600 text-sm ${
                  item.active ? "bg-green-600 border-green-500" : ""
                }`}
              >
                {item.label} {item.count}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm uppercase tracking-wide text-gray-400 mb-2">Product Type</p>
          <div className="flex gap-3">
            <button className="px-4 py-1 border border-green-500 rounded-xl">Retail</button>
            <button className="px-4 py-1 border border-gray-600 rounded-xl">Wholesale</button>
          </div>
        </div>

        <div>
          <p className="text-sm uppercase tracking-wide text-gray-400 mb-2">Sort By</p>
          <select className="w-full bg-[#111827] border border-gray-700 rounded-lg p-2 text-sm">
            <option>Alphabetical A-Z</option>
          </select>
        </div>

        <div>
          <p className="text-sm uppercase tracking-wide text-gray-400 mb-2">Stock Alert</p>
          <select className="w-full bg-[#111827] border border-gray-700 rounded-lg p-2 text-sm">
            <option>All stock</option>
          </select>
        </div>

        <div>
          <p className="text-sm uppercase tracking-wide text-gray-400 mb-2">Category</p>
          <select className="w-full bg-[#111827] border border-gray-700 rounded-lg p-2 text-sm">
            <option>All stock</option>
          </select>
        </div>

        <div>
          <p className="text-sm uppercase tracking-wide text-gray-400 mb-2">Price</p>
          <input className="w-full bg-[#111827] border border-gray-700 rounded-lg p-2 text-sm mb-2" placeholder="Minimum price" />
          <input className="w-full bg-[#111827] border border-gray-700 rounded-lg p-2 text-sm" placeholder="Maximum price" />
        </div>

        <button className="text-sm underline mt-4">Reset Filters</button>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-4 md:p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex gap-4 text-gray-300">
            <span>Dashboard</span>
            <span className="text-green-400">Inventory</span>
            <span>Sales</span>
            <span>Order</span>
            <span>Report</span>
            <span>Document</span>
          </div>

          <div className="flex items-center gap-3">
            <button className="w-9 h-9 rounded-full bg-gray-700" />
            <div className="w-9 h-9 rounded-full bg-orange-400 flex items-center justify-center font-bold">A</div>
          </div>
        </div>

        {/* Search + Add Product */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center bg-[#1F2937] px-4 py-2 rounded-xl border border-gray-700 w-full md:w-[400px]">
            <Search className="w-5 h-5 text-gray-400" />
            <input
              type="text"
              className="bg-transparent outline-none ml-3 text-sm w-full"
              placeholder="Search product..."
            />
          </div>

          <Button className="bg-green-600 px-4 py-2 rounded-xl">Add Product</Button>
        </div>

        {/* Product List */}
        <div className="space-y-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i} className="bg-[#1F2937] border border-gray-700">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gray-600 rounded-lg" />
                  <div>
                    <p className="font-semibold">Sample Product {i}</p>
                    <p className="text-sm text-gray-400">Man Shoes · Stocked Product · 120 in stock</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-sm text-gray-400">Retail Price</p>
                  <p className="font-bold">$250.00</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
