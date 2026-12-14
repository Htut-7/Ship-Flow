"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { assignRider } from "@/lib/action/assignRider.action";

interface Rider  {
  _id: string;
  userId: {
    name: string;
  };
};

function AssignRiderForm({
  riders,
  shipmentId,
}: {
  riders: Rider[];
  shipmentId: string;
}) {
  const router = useRouter();

  const [selectedRiderId, setSelectedRiderId] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleAssignRider = async () => {
    if (!selectedRiderId) {
      toast.error("Please select a rider first");
      return;
    }

    try {
      setIsLoading(true);

      const result = await assignRider({
        shipmentId,
        riderId: selectedRiderId,
      });

      if (!result.success) {
        toast.error(result.message || "Failed to assign rider");
        return;
      }

      toast.success(result.message || "Rider assigned successfully");

      setSelectedRiderId("");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M5 17h2m10 0h2M5 17a2 2 0 104 0m-4 0H3V6a1 1 0 011-1h11v12m-6 0h6m0 0a2 2 0 104 0m-4 0h4m0-6h3l2 3v3h-1m-4-6V5H4"
              />
            </svg>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Available Riders
            </h2>
            <p className="text-sm text-slate-500">
              Select a rider for this shipment
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <label
            htmlFor="rider"
            className="block text-sm font-semibold text-slate-700"
          >
            Choose a rider
          </label>

          <select
            id="rider"
            value={selectedRiderId}
            onChange={(e) => setSelectedRiderId(e.target.value)}
            disabled={isLoading || riders.length === 0}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <option value="" disabled>
              Choose a rider
            </option>

            {riders.map((item) => (
              <option key={item._id} value={item._id}>
                {item.userId.name}
              </option>
            ))}
          </select>

          <p className="text-xs text-slate-400">
            Only active and available riders are displayed.
          </p>
        </div>

        {riders.length === 0 && (
          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p className="text-sm font-semibold text-amber-800">
              No available riders
            </p>
            <p className="mt-1 text-xs leading-5 text-amber-700">
              There are currently no riders available for assignment.
            </p>
          </div>
        )}

        <div className="mt-8 border-t border-slate-100 pt-6">
          <button
            type="button"
            onClick={handleAssignRider}
            disabled={!selectedRiderId || isLoading || riders.length === 0}
            className="w-full rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading ? "Assigning..." : "Assign Rider"}
          </button>

          <p className="mt-3 text-center text-xs text-slate-400">
            Review the rider selection before assigning this shipment.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AssignRiderForm;