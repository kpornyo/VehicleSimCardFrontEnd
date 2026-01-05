import React from 'react'

const Admin = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-sm text-gray-500">Total Users</h3>
          <p className="text-2xl font-semibold">24</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-sm text-gray-500">Active Assignments</h3>
          <p className="text-2xl font-semibold">18</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-sm text-gray-500">System Status</h3>
          <p className="text-green-600 font-semibold">Healthy</p>
        </div>
      </div>

      {/* Admin Actions */}
      <div className="bg-white rounded shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Admin Actions</h2>

        <div className="flex flex-wrap gap-4">
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Manage Users
          </button>

          <button className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-800">
            System Settings
          </button>

          <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
            View Logs
          </button>
        </div>
      </div>
    </div>
  )
}

export default Admin
