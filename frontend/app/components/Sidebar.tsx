export function Sidebar() {
    return (
      <aside className="w-64 bg-white shadow-md p-6">
        <div className="text-2xl font-bold text-green-600 mb-8">Sales Trooper</div>
        <nav className="space-y-4">
          <button className="flex items-center text-gray-700 hover:text-green-600">
            📊 Dashboard
          </button>
          <button className="flex items-center text-gray-700 hover:text-green-600">
            📦 Orders
          </button>
          <button className="flex items-center text-gray-700 hover:text-green-600">
            👥 Customers
          </button>
          <button className="flex items-center text-gray-700 hover:text-green-600">
            🛠 Products
          </button>
          <button className="flex items-center text-gray-700 hover:text-green-600">
            🔌 Integrations
          </button>
          <button className="flex items-center text-gray-700 hover:text-green-600">
            📈 Analytics
          </button>
        </nav>
      </aside>
    )
  }
  