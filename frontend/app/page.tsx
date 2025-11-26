// pages/inventory.js atau app/inventory/page.js

import React from 'react';
import {
  Search, Grid, List, Plus, Settings, Bell, ChevronDown, CheckCircle,
  XCircle, Filter, ShoppingBag, Truck, FileText, BarChart2,
  Bookmark, Sliders, Box, Tag, DollarSign, RefreshCw, Layers
} from 'lucide-react';
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Navbar } from "./components/Navbar";
import { InventoryMain } from "./components/InventoryMain";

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
      <Navbar />

      <InventoryMain />
    </div>
  );
};

export default InventoryPage;