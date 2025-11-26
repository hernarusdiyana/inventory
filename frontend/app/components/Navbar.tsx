import React from 'react';
import {
  Search, Grid, List, Plus, Settings, Bell, ChevronDown, CheckCircle,
  XCircle, Filter, ShoppingBag, Truck, FileText, BarChart2,
  Bookmark, Sliders, Box, Tag, DollarSign, RefreshCw, Layers
} from 'lucide-react';

export function Navbar() {
    
    return (
        <nav className="bg-gray-800 p-3 flex justify-between items-center shadow-lg sticky top-0 z-50">
            <div className="flex items-center">
                <img src="/images/kloosr-icon-dark.png" alt="kloosr logo" className="h-6 mr-3" />
                <span className="text-white text-xl font-semibold">Kloosr</span>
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
    )
  }

  