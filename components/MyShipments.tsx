import { fetchShipment } from "@/lib/action/fetchShipment.action";
import ROUTES from "@/ROUTES";
import Link from "next/link";
import React from "react";

async function MyShipments() {
  const result = await fetchShipment({
    page: 1,
    pageSize: 10,
    status: "all",
  });

  if (!result.success) {
    throw new Error(result.message || "Failed to fetch your shipments");
  }

  const shipments = result.data?.shipment || [];

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-600">
              Shipment Management
            </p>
            <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
              My Shipments
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              View and manage all your delivery requests in one place.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-blue-500"></span>
            <span className="text-sm font-medium text-slate-600">
              {shipments.length} Shipments
            </span>
          </div>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Total Shipments
              </p>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M20 7.5 12 12m0 0L4 7.5M12 12v9m8-13.5v9L12 21l-8-4.5v-9L12 3l8 4.5Z"
                  />
                </svg>
              </div>
            </div>
            <p className="mt-3 text-3xl font-bold text-slate-900">
              {shipments.length}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Latest Shipment
              </p>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M12 6v6l4 2m5-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
              </div>
            </div>
            <p className="mt-3 text-lg font-bold text-slate-900">
              {shipments[0]?.trackingNumber || "No shipments"}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Showing Results
              </p>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M4 6h16M4 12h16M4 18h10"
                  />
                </svg>
              </div>
            </div>
            <p className="mt-3 text-3xl font-bold text-slate-900">
              {shipments.length}
            </p>
            <p className="mt-1 text-xs text-slate-400">Latest 10 shipments</p>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-2 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Shipment History
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Your recent shipment requests and delivery information.
              </p>
            </div>
            <span className="w-fit rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
              All Shipments
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {shipments.length === 0 ? (
              <div className="flex flex-col items-center px-6 py-20 text-center">
                <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-50 text-blue-500">
                  <svg
                    className="h-10 w-10"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M20 7.5 12 12m0 0L4 7.5M12 12v9m8-13.5v9L12 21l-8-4.5v-9L12 3l8 4.5Z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  No shipments found
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                  You haven&apos;t created any shipments yet. Once you create a
                  shipment, it will appear here.
                </p>
              </div>
            ) : (
              shipments.map((item) => (
                <div
                  key={item._id.toString()}
                  className="p-6 transition-colors hover:bg-slate-50/70"
                >
                  <div className="flex flex-col gap-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                          Tracking Number
                        </p>
                        <h3 className="mt-1 text-lg font-bold text-slate-900">
                          {item.trackingNumber}
                        </h3>
                      </div>

                      <span
                        className={`w-fit rounded-full px-3 py-1.5 text-xs font-bold capitalize ${
                          item.status === "delivered"
                            ? "bg-emerald-50 text-emerald-700"
                            : item.status === "cancelled" ||
                                item.status === "failed"
                              ? "bg-rose-50 text-rose-700"
                              : item.status === "picked_up"
                                ? "bg-blue-50 text-blue-700"
                                : item.status === "confirmed" ||
                                    item.status === "assigned"
                                  ? "bg-indigo-50 text-indigo-700"
                                  : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {item.status.replace("_", " ")}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-4 rounded-xl bg-slate-50 p-4 md:grid-cols-2">
                      <div>
                        <div className="mb-3 flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-blue-500"></span>
                          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                            Sender
                          </p>
                        </div>
                        <p className="font-semibold text-slate-900">
                          {item.sender.name}
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                          {item.sender.phone}
                        </p>
                      </div>

                      <div className="border-t border-slate-200 pt-4 md:border-l md:border-t-0 md:pl-5 md:pt-0">
                        <div className="mb-3 flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                            Receiver
                          </p>
                        </div>
                        <p className="font-semibold text-slate-900">
                          {item.receiver.name}
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                          {item.receiver.phone}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-slate-400">
                          Delivery Fee
                        </p>
                        <p className="mt-1 text-lg font-bold text-slate-900">
                          {item.deliveryFee.toLocaleString()}{" "}
                          <span className="text-sm font-semibold text-slate-500">
                            MMK
                          </span>
                        </p>
                      </div>

                      <div className="flex items-center gap-2 text-sm font-medium text-blue-600">
                        <Link href={ROUTES.MYSHIPMENT(item._id.toString())}>Shipment Information</Link>
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MyShipments;
