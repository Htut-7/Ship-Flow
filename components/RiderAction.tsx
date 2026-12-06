import React from "react";

function RiderAction() {
  return (
    <div>
      <div className="flex items-center gap-3">
        <button className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700">
          Approve
        </button>

        <button className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">
          Reject
        </button>
      </div>
    </div>
  );
}

export default RiderAction;
