import { logout } from "api/authService";
import { ShieldAlert } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const UnAuthorized = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md text-center">
        {/* Icon */}
        <div className="flex justify-center mb-4">
          <ShieldAlert size={60} className="text-red-500" />
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Access Denied</h1>

        {/* Message */}
        <p className="text-gray-600 mb-6">
          You do not have permission to view this page. Please contact an
          administrator if you believe this is a mistake.
        </p>

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <button
            onClick={() => navigate("/", { replace: true })}
            className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Go to Home
          </button>

          <button
            onClick={() => navigate(-1)}
            className="border border-gray-300 py-2 rounded hover:bg-gray-100 transition"
          >
            Go Back
          </button>

          <button
            onClick={handleLogout}
            className="text-red-600 text-sm hover:underline mt-2"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default UnAuthorized;
