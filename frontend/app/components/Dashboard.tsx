import { Chart } from './Charts'
import { OrdersTable } from './OrdersTable'

export function Dashboard() {
  return (
    <main className="flex-1 p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-700">Good Morning, Arthur!</h1>
        <p className="text-sm text-gray-500">Here's your dashboard overview</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-sm text-gray-500">Revenue from Orders</h2>
          <p className="text-2xl font-bold text-gray-700">$45,819</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-sm text-gray-500">Pending Orders</h2>
          <p className="text-2xl font-bold text-gray-700">71</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-sm text-gray-500">Orders Trend</h2>
          <Chart />
        </div>
      </div>
      <OrdersTable />
    </main>
  )
}