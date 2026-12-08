import { getAvailableRiders } from "@/lib/action/getAvailableRiders.action";
import { getShipmentById } from "@/lib/action/getShipmentById.action";
import React from "react";

async function AssignRiders({
  params,
}: {
  params: Promise<{ shipmentId: string }>;
}) {
  const { shipmentId } = await params;

  const result = await getShipmentById({
    shipmentId: shipmentId,
  });

  if (!result.success) {
    throw new Error(result.message || "Failed to fetch the shipment by its id");
  }

  const shipment = result.data?.shipment;

  const riderResult = await getAvailableRiders();

  if (!riderResult.success) {
    throw new Error(result.message || "Failed to fetch available riders");
  }

  const riders = riderResult.data?.riders || [];

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Shipment Management
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Assign Rider
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Review shipment information and select an available rider for
            delivery.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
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
                    d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2m12-14a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Receiver Information
                </h2>
                <p className="text-sm text-slate-500">
                  Delivery destination details
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Receiver Name
                </p>
                <h3 className="mt-1 text-base font-semibold text-slate-800">
                  {shipment?.receiver.name}
                </h3>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Phone Number
                </p>
                <p className="mt-1 text-sm font-medium text-slate-700">
                  {shipment?.receiver.phone}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Delivery Address
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-700">
                  {shipment?.receiver.address.addressLine1}
                </p>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Delivery Fee
                </p>
                <p className="mt-1 text-xl font-bold text-blue-600">
                  {shipment?.deliveryFee} MMK
                </p>
              </div>
            </div>
          </div>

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
                defaultValue=""
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
              >
                <option value="" disabled>
                  Choose a rider
                </option>

                {riders.map((item) => (
                  <option key={item._id.toString()}>{item.userId.name}</option>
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
                className="w-full rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-[0.98]"
              >
                Assign Rider
              </button>
              <p className="mt-3 text-center text-xs text-slate-400">
                Review the rider selection before assigning this shipment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AssignRiders;
