import {
  Search, Grid, List, Plus, Settings, Bell, ChevronDown, CheckCircle,
  XCircle, Filter, ShoppingBag, Truck, FileText, BarChart2,
  Bookmark, Sliders, Box, Tag, DollarSign, RefreshCw, Layers
} from 'lucide-react';
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Navbar } from "../components/Navbar";
import { FilterSidebarProduct } from "../components/FilterSidebarProduct";
import { ProductList } from './ProductList';  
import { ContentHeader } from './ContentHeader';  

export function InventoryMain() {
    return (
        <main className="p-4 md:p-6">
        {/* Header Konten (Product Title & Add Button) */}
        <ContentHeader />

        {/* Search Bar & View/Scan Options */}
        <div className="flex items-center space-x-4 mb-6">
          <div className="relative flex-grow">
            <input
              type="text"
              placeholder="Search product..."
              className="w-full bg-gray-800 text-white py-2 pl-10 pr-4 rounded-lg border border-gray-700 focus:ring-blue-500 focus:border-blue-500"
            />
            <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
          </div>
          <button className="bg-gray-800 p-2 rounded-lg border border-gray-700 hover:bg-gray-700 flex items-center space-x-1">
            <Grid size={20} className="text-gray-400" />
            <span className="text-gray-400">Scan</span>
          </button>
          <div className="flex bg-gray-800 rounded-lg border border-gray-700 divide-x divide-gray-700">
            <button className="p-2 hover:bg-gray-700">
              <List size={20} className="text-gray-400" />
            </button>
            <button className="p-2 bg-blue-600">
              <Grid size={20} className="text-white" />
            </button>
          </div>
        </div>

        {/* Konten Utama: Filter Sidebar (Kiri) dan Product List (Kanan) */}
        <div className="flex flex-col lg:flex-row space-y-6 lg:space-y-0 lg:space-x-6">

          {/* 2. Filter Sidebar (Kiri) */}
          <FilterSidebarProduct />

          {/* 3. Product List (Kanan) */}
          <ProductList />
        </div>
      </main>
    )
}