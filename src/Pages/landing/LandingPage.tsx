import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { isAuthenticated } from 'utils/auth';

const LandingPage = () => {
    const navigate = useNavigate();
    const handleProtectedNav = (path: string) => {
        if(!isAuthenticated()) {
            navigate("/login", {state: {from: path}});
        }else{
            navigate(path);
        }

    }
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 to-indigo-700 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-xl w-[450px] p-8 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Vehicle SIM Card Assignment
        </h1>
        <p className="text-gray-600 mb-6">
          Manage vehicle SIMs, trackers, and assignments securely.
        </p>

        {/* LOGIN BUTTON */}
        <Link
          to="/login"
          className="block w-full bg-blue-600 text-white py-2 rounded-lg mb-4 hover:bg-blue-700 transition"
        >
          Login
        </Link>

        <div className="border-t pt-4 mt-4">
          <p className="text-sm text-gray-500 mb-3">
            Quick Access (Login Required)
          </p>

          <button
            onClick={() => handleProtectedNav("/admin")}
            className="w-full border border-gray-300 py-2 rounded-lg mb-2 hover:bg-gray-100"
          >
            Admin Panel
          </button>

          <button
            onClick={() => handleProtectedNav("/editor")}
            className="w-full border border-gray-300 py-2 rounded-lg hover:bg-gray-100"
          >
            Editor Page
          </button>
        </div>
      </div>
    </div>
  )
}

export default LandingPage
