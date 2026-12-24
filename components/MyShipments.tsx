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
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                Customer Portal
              </p>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              My Shipments
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Manage and track all your delivery requests in one place.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <svg
              className="h-5 w-5 text-blue-600"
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
            <span className="text-sm font-semibold text-slate-700">
              {shipments.length} Shipments
            </span>
          </div>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Total Shipments
              </p>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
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
            <p className="mt-3 text-2xl font-bold text-slate-900">
              {shipments.length}
            </p>
            <p className="mt-1 text-xs text-slate-400">Your recent shipments</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Latest Shipment
              </p>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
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
            <p className="mt-3 truncate text-lg font-bold text-slate-900">
              {shipments[0]?.trackingNumber || "No shipments"}
            </p>
            <p className="mt-1 text-xs text-slate-400">Most recently listed</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Showing Results
              </p>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-50 text-cyan-600">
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
            <p className="mt-3 text-2xl font-bold text-slate-900">
              {shipments.length}
            </p>
            <p className="mt-1 text-xs text-slate-400">Latest 10 shipments</p>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-2 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Recent Shipments
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Your recent delivery requests and their details.
              </p>
            </div>

            <span className="w-fit rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">
              All Shipments
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {shipments.length === 0 ? (
              <div className="flex flex-col items-center px-6 py-20 text-center">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <svg
                    className="h-8 w-8"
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
                  No shipments yet
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                  You haven&apos;t created any shipments yet. Your delivery
                  requests will appear here once you create one.
                </p>
              </div>
            ) : (
              shipments.map((item) => (
                <div
                  key={item._id.toString()}
                  className="p-5 transition-colors hover:bg-slate-50/60 sm:p-6"
                >
                  <div className="space-y-5">
                    {/* Tracking Header */}
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          Tracking Number
                        </p>
                        <h3 className="mt-1 break-all text-lg font-bold text-slate-900">
                          {item.trackingNumber}
                        </h3>
                      </div>

                      <span
                        className={`w-fit shrink-0 rounded-full px-3 py-1.5 text-xs font-bold capitalize ${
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

                    <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-4 sm:p-5">
                      <div className="flex gap-4">
                        <div className="flex flex-col items-center pt-1">
                          <span className="h-3 w-3 rounded-full border-[3px] border-blue-600 bg-white" />
                          <span className="my-1 min-h-10 w-px flex-1 border-l border-dashed border-slate-300" />
                          <span className="h-3 w-3 rounded-full bg-emerald-500 ring-4 ring-emerald-50" />
                        </div>

                        <div className="min-w-0 flex-1 space-y-5">
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                              Sender
                            </p>
                            <p className="mt-1 font-semibold text-slate-900">
                              {item.sender.name}
                            </p>
                            <p className="mt-1 text-sm text-slate-500">
                              {item.sender.phone}
                            </p>
                          </div>

                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                              Receiver
                            </p>
                            <p className="mt-1 font-semibold text-slate-900">
                              {item.receiver.name}
                            </p>
                            <p className="mt-1 text-sm text-slate-500">
                              {item.receiver.phone}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 lg:grid-cols-[0.8fr_1.5fr]">
                      <div className="flex flex-col justify-center rounded-xl border border-slate-100 bg-white p-4">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          Delivery Fee
                        </p>
                        <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
                          {item.deliveryFee.toLocaleString()}
                          <span className="ml-1.5 text-sm font-semibold text-slate-500">
                            MMK
                          </span>
                        </p>
                      </div>

                      <div className="rounded-xl border border-slate-200 bg-white p-4">
                        <div className="mb-3 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                              <svg
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={1.8}
                              >
                                <rect
                                  x="2.5"
                                  y="5"
                                  width="19"
                                  height="14"
                                  rx="2"
                                />
                                <path d="M2.5 10h19M6 15h3" />
                              </svg>
                            </div>
                            <div>
                              <p className="text-sm font-bold text-slate-900">
                                Payment Details
                              </p>
                              <p className="text-xs text-slate-400">
                                Delivery fee payment
                              </p>
                            </div>
                          </div>

                          <span
                            className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                              item.paymentStatus === "Paid"
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-amber-50 text-amber-700"
                            }`}
                          >
                            {item.paymentStatus}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-3">
                          <div>
                            <p className="text-xs text-slate-400">
                              Payment Method
                            </p>
                            <p className="mt-1 break-words text-sm font-semibold text-slate-800">
                              {item.paymentMethod}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs text-slate-400">Paid By</p>
                            <p className="mt-1 text-sm font-semibold text-slate-800">
                              {item.paymentPayer}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end border-t border-slate-100 pt-4">
                      <Link
                        href={ROUTES.MYSHIPMENT(item._id.toString())}
                        className="group inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                      >
                        View Shipment Details
                        <svg
                          className="h-4 w-4 transition-transform group-hover:translate-x-1"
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
                      </Link>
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
