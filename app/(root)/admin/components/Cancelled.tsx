import { getShipments } from "@/lib/action/getShipments.action";
import React from "react";

async function Cancelled() {
  const result = await getShipments({
    page: 1,
    pageSize: 10,
    status: "cancelled",
  });

  if (!result.success) {
    throw new Error(result.message || "Failed to fetch cancelled shipments");
  }

  const shipments = result.data?.shipment || [];

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-rose-600">
              Shipment Management
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Cancelled Shipments
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Review and manage shipment requests that have been cancelled.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-rose-100 text-rose-600">
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
            <div>
              <p className="text-xs font-medium text-rose-600">
                Total Cancelled Shipments
              </p>
              <p className="text-2xl font-bold text-slate-900">
                {shipments.length}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Cancelled Shipment Records
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Details of cancelled delivery requests
              </p>
            </div>
            <span className="w-fit rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700">
              Cancelled
            </span>
          </div>

          {shipments.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <svg
                  className="h-8 w-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.6"
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                  />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-slate-900">
                No cancelled shipments
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Cancelled shipments will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {shipments.map((item) => (
                <div
                  key={item._id.toString()}
                  className="rounded-xl border border-slate-200 p-4 transition hover:border-rose-200 hover:shadow-md sm:p-5"
                >
                  <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                        Tracking Number
                      </p>
                      <h2 className="mt-1 text-base font-bold text-slate-900">
                        {item.trackingNumber}
                      </h2>
                    </div>
                    <span className="flex w-fit items-center gap-2 rounded-full bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700">
                      <span className="h-2 w-2 rounded-full bg-rose-500" />
                      {item.status.replace("_", " ").toUpperCase()}
                    </span>
                  </div>

                  <div className="grid gap-5 py-5 md:grid-cols-2">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                        <h4 className="text-sm font-bold text-slate-900">
                          Sender Information
                        </h4>
                      </div>
                      <div className="rounded-xl bg-slate-50 p-4">
                        <p className="font-semibold text-slate-800">
                          {item.sender.name}
                        </p>
                        <p className="mt-2 text-sm text-slate-500">
                          {item.sender.phone}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {item.sender.address.addressLine1}
                          {item.sender.address.addressLine2 &&
                            `, ${item.sender.address.addressLine2}`}
                          , {item.sender.address.township},{" "}
                          {item.sender.address.district},{" "}
                          {item.sender.address.region}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                        <h4 className="text-sm font-bold text-slate-900">
                          Receiver Information
                        </h4>
                      </div>
                      <div className="rounded-xl bg-slate-50 p-4">
                        <p className="font-semibold text-slate-800">
                          {item.receiver.name}
                        </p>
                        <p className="mt-2 text-sm text-slate-500">
                          {item.receiver.phone}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {item.receiver.address.addressLine1}
                          {item.receiver.address.addressLine2 &&
                            `, ${item.receiver.address.addressLine2}`}
                          , {item.receiver.address.township},{" "}
                          {item.receiver.address.district},{" "}
                          {item.receiver.address.region}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <div className="flex flex-wrap gap-5">
                      <div>
                        <p className="text-xs text-slate-400">Weight</p>
                        <p className="mt-1 text-sm font-semibold text-slate-700">
                          {item.weight} kg
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-400">Delivery Fee</p>
                        <p className="mt-1 text-sm font-semibold text-slate-700">
                          {item.deliveryFee.toLocaleString()} MMK
                        </p>
                      </div>
                    </div>

                    <span className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-700">
                      Shipment Cancelled
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Cancelled;
