import { Plus } from 'lucide-react';

export function ContentHeader() {
    return (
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
    )
}