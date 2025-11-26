export function OrdersTable() {
    const orders = [
      { id: 971481, name: 'Jacob Peralta', status: 'Processing', total: 199.99 },
      { id: 971482, name: 'Rosa Diaz', status: 'In transit', total: 199.99 },
      { id: 971483, name: 'Amy Santiago', status: 'In transit', total: 199.99 },
      { id: 971484, name: 'Terrance Crews', status: 'Shipped', total: 199.99 },
      { id: 971485, name: 'Charles Boyle', status: 'Cancelled', total: 199.99 },
    ]
  
    return (
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-lg font-semibold mb-4 text-gray-700">Recent Orders</h2>
        <table className="w-full text-sm text-left">
          <thead className="text-gray-500 border-b">
            <tr>
              <th>ID</th>
              <th>Customer</th>
              <th>Status</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b hover:bg-gray-50">
                <td className="text-gray-600">{order.id}</td>
                <td className="text-gray-600">{order.name}</td>
                <td>
                  <span className={`px-2 py-1 rounded text-white text-xs ${
                    order.status === 'Processing'
                      ? 'bg-yellow-500'
                      : order.status === 'In transit'
                      ? 'bg-blue-500'
                      : order.status === 'Shipped'
                      ? 'bg-green-600'
                      : 'bg-red-500'
                  }`}>
                    {order.status}
                  </span>
                </td>
                <td className="text-gray-700">${order.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }