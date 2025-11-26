import {
  Search, Grid, List, Plus, Settings, Bell, ChevronDown, CheckCircle,
  XCircle, Filter, ShoppingBag, Truck, FileText, BarChart2,
  Bookmark, Sliders, Box, Tag, DollarSign, RefreshCw, Layers
} from 'lucide-react';

export function FilterSidebarProduct() {
    return (
        <aside className="w-full lg:w-1/4 xl:w-1/5 bg-gray-800 p-4 rounded-xl shadow-inner border border-gray-700">
            <div className="space-y-6">

              {/* Product Status */}
              <div>
                <h3 className="uppercase text-xs font-semibold text-gray-500 mb-2">Product Status</h3>
                <div className="flex space-x-2 text-sm">
                  <button className="bg-blue-600 text-white px-3 py-1 rounded-full font-semibold">
                    All <span className="ml-1 text-xs">1708</span>
                  </button>
                  <button className="bg-gray-700 text-white px-3 py-1 rounded-full hover:bg-gray-600">
                    Active <span className="ml-1 text-xs">1232</span>
                  </button>
                </div>
                <div className="flex space-x-2 mt-2 text-sm">
                  <button className="bg-gray-700 text-white px-3 py-1 rounded-full hover:bg-gray-600">
                    Inactive <span className="ml-1 text-xs">250</span>
                  </button>
                  <button className="bg-gray-700 text-white px-3 py-1 rounded-full hover:bg-gray-600">
                    Draft <span className="ml-1 text-xs">36</span>
                  </button>
                </div>
              </div>

              <div className="h-px bg-gray-700"></div>

              {/* Product Type */}
              <div>
                <h3 className="uppercase text-xs font-semibold text-gray-500 mb-2">Product Type</h3>
                <div className="flex bg-gray-700 rounded-lg p-1">
                  <button className="w-1/2 text-sm bg-blue-600 text-white py-1 rounded-md font-semibold">Retail</button>
                  <button className="w-1/2 text-sm text-gray-300 py-1 rounded-md">Wholesale</button>
                </div>
              </div>

              <div className="h-px bg-gray-700"></div>

              {/* Sort By (Dropdown) */}
              <div>
                <h3 className="uppercase text-xs font-semibold text-gray-500 mb-2">Sort By</h3>
                <div className="flex items-center justify-between bg-gray-700 p-2 rounded-lg cursor-pointer">
                  <div className="flex items-center space-x-2">
                    <Sliders size={18} />
                    <span className="font-medium">Alphabetical: A-Z</span>
                  </div>
                  <ChevronDown size={18} />
                </div>
              </div>

              <div className="h-px bg-gray-700"></div>

              {/* Stock Alert (Dropdown) */}
              <div>
                <h3 className="uppercase text-xs font-semibold text-gray-500 mb-2">Stock Alert</h3>
                <div className="flex items-center justify-between bg-gray-700 p-2 rounded-lg cursor-pointer">
                  <div className="flex items-center space-x-2">
                    <Box size={18} />
                    <span className="font-medium">All stock</span>
                  </div>
                  <ChevronDown size={18} />
                </div>
              </div>

              <div className="h-px bg-gray-700"></div>

              {/* Category (Dropdown) */}
              <div>
                <h3 className="uppercase text-xs font-semibold text-gray-500 mb-2">Category</h3>
                <div className="flex items-center justify-between bg-gray-700 p-2 rounded-lg cursor-pointer">
                  <div className="flex items-center space-x-2">
                    <Tag size={18} />
                    <span className="font-medium">All stock</span>
                  </div>
                  <ChevronDown size={18} />
                </div>
              </div>

              <div className="h-px bg-gray-700"></div>

              {/* Price Range */}
              <div>
                <h3 className="uppercase text-xs font-semibold text-gray-500 mb-2">Price</h3>
                <div className="space-y-3">
                  <div className="flex items-center bg-gray-700 p-2 rounded-lg">
                    <DollarSign size={18} className="text-gray-400 mr-2" />
                    <input
                      type="text"
                      placeholder="Minimum price"
                      className="bg-transparent w-full focus:outline-none placeholder-gray-500"
                    />
                  </div>
                  <div className="flex items-center bg-gray-700 p-2 rounded-lg">
                    <DollarSign size={18} className="text-gray-400 mr-2" />
                    <input
                      type="text"
                      placeholder="Maximum price"
                      className="bg-transparent w-full focus:outline-none placeholder-gray-500"
                    />
                  </div>
                </div>
              </div>

              <div className="h-px bg-gray-700"></div>

              {/* Reset Filters Button */}
              <button className="w-full flex items-center justify-center space-x-2 text-blue-400 hover:text-blue-300 font-semibold py-2">
                <RefreshCw size={18} />
                <span>Reset Filters</span>
              </button>

            </div>
          </aside>
    )
}