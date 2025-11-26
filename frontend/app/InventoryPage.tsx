// pages/inventory.js atau app/inventory/page.js

import React from 'react';
import {
  Search, Grid, List, Plus, Settings, Bell, ChevronDown, CheckCircle,
  XCircle, Filter, ShoppingBag, Truck, FileText, BarChart2,
  Bookmark, Sliders, Box, Tag, DollarSign, RefreshCw, Layers
} from 'lucide-react';

const InventoryPage = () => {
  // Data dummy untuk produk
  const products = [
    { name: 'Adidas NEO Light Green 36', category: 'Man Shoes', stock: 12, retailPrice: 280.00, wholesalePrice: 300.00, tags: ['low'], image: '/images/neo.png' },
    { name: 'Adidas SAMBA Salsa 39', category: 'Man Shoes', stock: 120, retailPrice: 250.00, wholesalePrice: 280.00, tags: ['Serialized'], image: '/images/samba.png' },
    { name: 'Adidas ULTRABOOST 1.0 DNA Running Speed', category: 'Man Shoes', stock: 120, retailPrice: '180.00-220.00', wholesalePrice: '100.00-170.00', tags: ['8 variants', 'Stocked'], image: '/images/ultraboost.png' },
    { name: 'Adidas ADICOLOR SST TRACK JACKET', category: 'Man Shoes', stock: 120, retailPrice: '180.00-220.00', wholesalePrice: '100.00-170.00', tags: ['2 variants', 'Stocked'], image: '/images/trackjacket.png' },
    { name: 'Adidas LOGO FULL-ZIP HOODIE Red', category: 'Woman Clothes', stock: 0, retailPrice: 180.00, wholesalePrice: 200.00, tags: ['Serialized', 'out of stock'], image: '/images/hoodie.png' },
    { name: 'Adidas HEAT.RDY SPORT SHORTS', category: 'Man Shoes', stock: 20, retailPrice: 220.00, wholesalePrice: 300.00, tags: ['Consumable', 'low'], image: '/images/shorts.png' },
    { name: 'Adidas Superstar Shoes', category: 'Man Shoes', stock: 120, retailPrice: 130.00, wholesalePrice: 280.00, tags: ['Serialized', 'Stocked'], image: '/images/superstar.png' },
  ];

  // Komponen Product Row (untuk digunakan dalam list produk)
  const ProductRow = ({ product }) => (
    <div className="flex items-center p-3 border-b border-gray-700 hover:bg-gray-800 transition duration-150">
      <div className="w-1/12">
        <img
          src={product.image || 'https://via.placeholder.com/60'}
          alt={product.name}
          className="w-14 h-14 object-cover rounded-md"
        />
      </div>
      <div className="w-6/12 pl-4">
        <p className="text-white font-medium">{product.name}</p>
        <p className="text-sm text-gray-400 mt-1">
          {product.tags.map((tag, index) => (
            <span key={index} className={`mr-2 ${tag.includes('variants') || tag === 'Serialized' || tag === 'Stocked' ? 'text-blue-400' : tag === 'low' || tag === 'out of stock' ? 'text-red-400' : 'text-gray-400'}`}>
              {tag}
              {index < product.tags.length - 1 && ' - '}
            </span>
          ))}
          <span className="text-gray-400">
            {product.stock !== 0 ? `Stocked: ${product.stock} in stock` : 'O in stock'}
          </span>
        </p>
      </div>
      <div className="w-2/12 text-right">
        <p className="text-white">${product.retailPrice}</p>
      </div>
      <div className="w-3/12 text-right">
        <p className="text-white">${product.wholesalePrice}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900 text-gray-300">
      {/* 1. Navbar */}
      <nav className="bg-gray-800 p-3 flex justify-between items-center shadow-lg sticky top-0 z-50">
        <div className="flex items-center">
          <img src="/inventar_logo.png" alt="inventar logo" className="h-6 mr-3" /> {/* Ganti dengan logo Anda */}
          <span className="text-white text-xl font-semibold">inventar</span>
        </div>
        <div className="flex items-center space-x-6 text-sm font-medium">
          {['Dashboard', 'Inventory', 'Sales', 'Order', 'Report', 'Document'].map((item, index) => (
            <div key={item} className={`flex items-center space-x-1 cursor-pointer p-2 rounded-lg ${item === 'Inventory' ? 'bg-blue-600 text-white' : 'hover:bg-gray-700 text-gray-300'}`}>
              {item === 'Dashboard' && <BarChart2 size={16} />}
              {item === 'Inventory' && <Layers size={16} />}
              {item === 'Sales' && <ShoppingBag size={16} />}
              {item === 'Order' && <Truck size={16} />}
              {item === 'Report' && <FileText size={16} />}
              {item === 'Document' && <Bookmark size={16} />}
              <span>{item}</span>
              {item === 'Inventory' || item === 'Sales' || item === 'Order' ? <ChevronDown size={14} /> : null}
            </div>
          ))}
        </div>
        <div className="flex items-center space-x-4">
          <button className="p-2 rounded-full hover:bg-gray-700">
            <Settings size={20} className="text-gray-300" />
          </button>
          <button className="p-2 rounded-full hover:bg-gray-700 relative">
            <Bell size={20} className="text-gray-300" />
            <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full border-2 border-gray-800"></span>
          </button>
          <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center text-white font-bold">A</div>
        </div>
      </nav>

      <main className="p-4 md:p-6">
        {/* Header Konten (Product Title & Add Button) */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-baseline space-x-2">
            <h1 className="text-3xl font-bold text-white">Product</h1>
            <p className="text-sm text-gray-500">
              <span className="text-white font-semibold">1708</span> total products
            </p>
          </div>
          <button className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center space-x-2 transition duration-150">
            <Plus size={20} />
            <span>Add Product</span>
          </button>
        </div>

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

          {/* 3. Product List (Kanan) */}
          <section className="w-full lg:w-3/4 xl:w-4/5 bg-gray-800 rounded-xl shadow-inner border border-gray-700 overflow-hidden">
            {/* Table Header */}
            <div className="flex items-center p-3 border-b border-gray-700 font-semibold text-gray-400 text-sm sticky top-0 bg-gray-800">
              <div className="w-1/12"></div> {/* Image Column */}
              <div className="w-6/12 pl-4">PRODUCT</div>
              <div className="w-2/12 text-right">RETAIL PRICE</div>
              <div className="w-3/12 text-right">WHOLESALE PRICE</div>
            </div>

            {/* Product Rows */}
            <div className="divide-y divide-gray-700 max-h-[70vh] overflow-y-auto">
              {products.map((product, index) => (
                <ProductRow key={index} product={product} />
              ))}
              {/* Tambahkan baris lagi agar scrollbar muncul dan menyerupai gambar */}
              {products.map((product, index) => (
                <ProductRow key={`repeat-${index}`} product={{...product, name: `${product.name} (Repeat)`}} />
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default InventoryPage;