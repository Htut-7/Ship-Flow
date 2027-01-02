import { getDeliveredShipments } from "@/lib/action/getDeliveredShipments.action";
import React from "react";

async function Delivered() {
  const result = await getDeliveredShipments();

  if (!result.success) {
    throw new Error(result.message || "Failed to fetch delivered Shipments");
  }

  const shipments = result.data?.shipment || [];

  const totalDelivered = shipments.length;

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-blue-600">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              Rider Dashboard
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Delivered Shipments
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              View and manage your successfully completed deliveries.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75 11.25 15 15 9.75M12 3l8.25 4.5v6c0 4.5-3.25 7-8.25 8.5-5-1.5-8.25-4-8.25-8.5v-6L12 3Z"
                />
              </svg>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">
                Total Delivered
              </p>
              <p className="text-2xl font-bold tabular-nums text-slate-900">
                {totalDelivered}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          {shipments.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M12 3l8.25 4.5v6c0 4.5-3.25 7-8.25 8.5-5-1.5-8.25-4-8.25-8.5v-6L12 3Z"
                  />
                </svg>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">
                No delivered shipments yet
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                Your completed deliveries will appear here once you successfully
                deliver a shipment.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
              {shipments.map((item) => (
                <div
                  key={item._id.toString()}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md"
                >
                  <div className="flex flex-col gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs font-medium text-slate-400">
                        TRACKING NUMBER
                      </p>
                      <p className="mt-1 text-sm font-bold tracking-wide text-slate-900">
                        {item.trackingNumber}
                      </p>
                    </div>

                    <span className="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {item.status}
                    </span>
                  </div>

                  <div className="grid gap-5 p-5 sm:grid-cols-2">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={1.8}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M12 21s8-4.5 8-11a8 8 0 1 0-16 0c0 6.5 8 11 8 11Z"
                            />
                            <circle cx="12" cy="10" r="2.5" />
                          </svg>
                        </div>
                        <h2 className="text-sm font-bold text-slate-900">
                          Sender Information
                        </h2>
                      </div>

                      <div className="space-y-2 rounded-xl bg-slate-50 p-3.5">
                        <p className="text-sm font-semibold text-slate-800">
                          {item.sender.name}
                        </p>
                        <p className="text-xs leading-5 text-slate-500">
                          {item.sender.address.addressLine1}
                        </p>
                        <p className="text-xs leading-5 text-slate-500">
                          {item.sender.address.district},{" "}
                          {item.sender.address.township}
                        </p>
                        <p className="text-xs leading-5 text-slate-500">
                          {item.sender.address.region}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={1.8}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M12 21s8-4.5 8-11a8 8 0 1 0-16 0c0 6.5 8 11 8 11Z"
                            />
                            <circle cx="12" cy="10" r="2.5" />
                          </svg>
                        </div>
                        <h2 className="text-sm font-bold text-slate-900">
                          Receiver Information
                        </h2>
                      </div>

                      <div className="space-y-2 rounded-xl bg-slate-50 p-3.5">
                        <p className="text-sm font-semibold text-slate-800">
                          {item.receiver.name}
                        </p>
                        <p className="text-xs leading-5 text-slate-500">
                          {item.receiver.address.addressLine1}
                        </p>
                        <p className="text-xs leading-5 text-slate-500">
                          {item.receiver.address.district},{" "}
                          {item.receiver.address.township}
                        </p>
                        <p className="text-xs leading-5 text-slate-500">
                          {item.receiver.address.region}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 px-5 py-5">
                    <h2 className="mb-4 text-sm font-bold text-slate-900">
                      Parcel and Payment Information
                    </h2>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-xl bg-slate-50 p-3">
                        <p className="text-xs text-slate-400">
                          Parcel Description
                        </p>
                        <p className="mt-1 break-words text-sm font-semibold text-slate-800">
                          {item.parcelDescription}
                        </p>
                      </div>

                      <div className="rounded-xl bg-slate-50 p-3">
                        <p className="text-xs text-slate-400">Weight</p>
                        <p className="mt-1 text-sm font-semibold text-slate-800">
                          {item.weight}
                        </p>
                      </div>

                      <div className="rounded-xl bg-slate-50 p-3">
                        <p className="text-xs text-slate-400">Payment Method</p>
                        <p className="mt-1 text-sm font-semibold text-slate-800">
                          {item.paymentMethod}
                        </p>
                      </div>

                      <div className="rounded-xl bg-slate-50 p-3">
                        <p className="text-xs text-slate-400">Payment Payer</p>
                        <p className="mt-1 text-sm font-semibold text-slate-800">
                          {item.paymentPayer}
                        </p>
                      </div>

                      <div className="col-span-2 flex items-center justify-between rounded-xl border border-slate-100 bg-white p-3">
                        <p className="text-xs font-medium text-slate-500">
                          Payment Status
                        </p>
                        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                          {item.paymentStatus}
                        </span>
                      </div>
                    </div>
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

export default Delivered;