import React from "react";

const Editor = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Editor Workspace</h1>
        <p className="text-gray-500">
          Manage and update vehicle SIM card assignments
        </p>
      </div>

      {/* Content Area */}
      <div className="bg-white rounded shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>

        <div className="flex flex-wrap gap-4">
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Add Assignment
          </button>

          <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
            Edit Assignment
          </button>

          <button className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">
            View Assignments
          </button>
        </div>
      </div>

      {/* Table Placeholder */}
      <div className="mt-6 bg-white rounded shadow p-6">
        <h2 className="text-lg font-semibold mb-2">Recent Assignments</h2>
        <p className="text-gray-500 text-sm">
          (This will later show your assignment table)
        </p>
      </div>
    </div>
  );
};

export default Editor;
