import React from "react";
import { RiderShipmentHistory } from "@/lib/action/fetchRiderShipmentHistory.action";
import ViewDetails from "./ViewDetails";
import CategoryBtn from "./CategoryBtn";

async function History() {
  const result = await RiderShipmentHistory();

  if (!result.success) {
    throw new Error(result.message || "Failed to fetch shipment history");
  }

  const shipment = result.data?.shipment || [];

  const allCount = shipment.length;

  const activeShipments = shipment.filter((item) =>
    ["assigned", "pending_pickedup", "picked_up"].includes(item.status),
  );

  const delivered = shipment.filter((item) => item.status === "delivered");

  return (
    <div className="w-full min-w-0 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-7">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            My Shipments
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage your assigned deliveries and shipment history.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  All Shipments
                </p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {allCount}
                </h2>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20 7.5 12 12m0 0L4 7.5M12 12v9m8-13.5v9L12 21l-8-4.5v-9L12 3l8 4.5Z"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Active Shipments
                </p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {activeShipments.length}
                </h2>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 8v4l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Delivered Shipments
                </p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {delivered.length}
                </h2>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m5 12 4 4L19 6"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-5">
            <h3 className="text-base font-bold text-slate-900">
              Shipment History
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              View and manage your delivery records.
            </p>
          </div>

          <div>
            <CategoryBtn />
          </div>

          <div className="mt-5">
            {shipment.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-16 text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                  <svg
                    className="h-7 w-7"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M20 7.5 12 12m0 0L4 7.5M12 12v9m8-13.5v9L12 21l-8-4.5v-9L12 3l8 4.5Z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  No Shipments Yet
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                  You haven&apos;t handled any shipments yet. Your assigned
                  deliveries will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {shipment.map((item) => (
                  <div
                    key={item._id.toString()}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-md"
                  >
                    <div className="flex flex-col gap-3 border-b border-slate-100 bg-slate-50/70 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                          Tracking Number
                        </p>
                        <p className="mt-1 break-all text-sm font-bold text-slate-900">
                          {item.trackingNumber}
                        </p>
                      </div>
                      <p className="w-fit rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold capitalize text-slate-700">
                        {item.status.replaceAll("_", " ")}
                      </p>
                    </div>

                    <div className="grid gap-6 p-4 sm:grid-cols-2 sm:p-5">
                      <div>
                        <div className="mb-3 flex items-center gap-2">
                          <div className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                          <h2 className="text-sm font-bold text-slate-900">
                            Sender Information
                          </h2>
                        </div>
                        <div className="space-y-1.5 pl-5 text-sm text-slate-600">
                          <p className="font-semibold text-slate-800">
                            {item.sender.name}
                          </p>
                          <p>{item.sender.address.addressLine1}</p>
                          <p>{item.sender.address.district}</p>
                          <p>{item.sender.address.township}</p>
                          <p>{item.sender.address.region}</p>
                        </div>
                      </div>

                      <div>
                        <div className="mb-3 flex items-center gap-2">
                          <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                          <h2 className="text-sm font-bold text-slate-900">
                            Receiver Information
                          </h2>
                        </div>
                        <div className="space-y-1.5 pl-5 text-sm text-slate-600">
                          <p className="font-semibold text-slate-800">
                            {item.receiver.name}
                          </p>
                          <p>{item.receiver.address.addressLine1}</p>
                          <p>{item.receiver.address.district}</p>
                          <p>{item.receiver.address.township}</p>
                          <p>{item.receiver.address.region}</p>
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-5 border-t border-slate-100 bg-white p-4 sm:grid-cols-2 sm:p-5">
                      <div>
                        <h2 className="mb-3 text-sm font-bold text-slate-900">
                          Parcel Information
                        </h2>
                        <div className="space-y-3">
                          <div>
                            <p className="text-xs text-slate-400">Weight</p>
                            <p className="mt-1 text-sm font-semibold text-slate-800">
                              {item.weight} kg
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-400">
                              Description
                            </p>
                            <p className="mt-1 text-sm font-semibold text-slate-800">
                              {item.parcelDescription}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h2 className="mb-3 text-sm font-bold text-slate-900">
                          Payment Information
                        </h2>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs text-slate-400">
                              Delivery Fee
                            </p>
                            <p className="mt-1 text-sm font-bold text-slate-900">
                              {item.deliveryFee.toLocaleString()} MMK
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-400">
                              Payment Method
                            </p>
                            <p className="mt-1 text-sm font-semibold text-slate-800">
                              {item.paymentMethod}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-400">Paid By</p>
                            <p className="mt-1 text-sm font-semibold text-slate-800">
                              {item.paymentPayer}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-400">
                              Payment Status
                            </p>
                            <p className="mt-1 text-sm font-semibold text-slate-800">
                              {item.paymentStatus}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end border-t border-slate-100 bg-slate-50/60 px-4 py-3 sm:px-5">
                      <ViewDetails shipmentId={item._id.toString()}/>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default History;
