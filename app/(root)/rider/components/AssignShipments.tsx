import AssignActionButton from "@/components/AssignActionButton";
import { AssignShipment } from "@/lib/action/AssignShipments.action";
import React from "react";

async function AssignShipments() {
  const result = await AssignShipment({
    page: 1,
    pageSize: 10,
  });

  if (!result.success) {
    throw new Error(result.message || "Failed to fetch assign shipments data");
  }

  const assign = result.data?.shipments || [];

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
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
                  d="M20 7h-9m9 0-3-3m3 3-3 3M4 17h9m-9 0 3-3m-3 3 3 3"
                />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                Assigned Shipments
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Review your assigned deliveries and shipment details.
              </p>
            </div>
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
          <div>
            <p className="text-sm font-medium text-slate-500">
              Total Assigned Shipments
            </p>
            <p className="mt-1 text-2xl font-bold text-slate-900">
              {assign.length}
            </p>
          </div>
          <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
            Awaiting Response
          </span>
        </div>

        <div className="space-y-6">
          {assign.length > 0 ? (
            assign.map((item) => (
              <div
                key={item._id.toString()}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex flex-col gap-3 border-b border-slate-100 bg-slate-50/80 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Tracking Number
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-slate-900">
                      {item.trackingNumber}
                    </h3>
                  </div>
                  <span className="w-fit rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold capitalize text-amber-700 ring-1 ring-amber-200">
                    {item.status.replace("_", " ")}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-[0.8fr_1fr_1fr]">
                  <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-5">
                    <div className="mb-4 flex items-center gap-2">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={1.8}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM4 21a8 8 0 0116 0"
                          />
                        </svg>
                      </div>
                      <h4 className="text-sm font-bold text-slate-800">
                        Rider Information
                      </h4>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <p className="text-xs font-medium text-slate-500">
                          Rider ID
                        </p>
                        <p className="mt-1 break-all text-sm font-semibold text-slate-800">
                          {item.riderId?._id.toString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-slate-500">
                          Rider Name
                        </p>
                        <p className="mt-1 text-sm font-semibold text-slate-800">
                          {item.riderId?.userId.name}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 p-5">
                    <div className="mb-5 flex items-center gap-2">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={1.8}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                      </div>
                      <h4 className="text-sm font-bold text-slate-800">
                        Sender Information
                      </h4>
                    </div>

                    <h3 className="text-base font-bold text-slate-900">
                      {item.sender.name}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {item.sender.phone}
                    </p>

                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Pickup Address
                      </p>
                      <p className="text-sm font-medium leading-relaxed text-slate-700">
                        {item.sender.address.addressLine1}
                      </p>
                      <p className="mt-1 text-sm text-slate-500">
                        {item.sender.address.township},{" "}
                        {item.sender.address.district}
                      </p>
                      <p className="text-sm text-slate-500">
                        {item.sender.address.region}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 p-5">
                    <div className="mb-5 flex items-center gap-2">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={1.8}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                      </div>
                      <h4 className="text-sm font-bold text-slate-800">
                        Receiver Information
                      </h4>
                    </div>

                    <h3 className="text-base font-bold text-slate-900">
                      {item.receiver.name}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {item.receiver.phone}
                    </p>

                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Delivery Address
                      </p>
                      <p className="text-sm font-medium leading-relaxed text-slate-700">
                        {item.receiver.address.addressLine1}
                      </p>
                      <p className="mt-1 text-sm text-slate-500">
                        {item.receiver.address.township},{" "}
                        {item.receiver.address.district}
                      </p>
                      <p className="text-sm text-slate-500">
                        {item.receiver.address.region}
                      </p>
                    </div>
                  </div>
                  <div>
                    <AssignActionButton shipmentId={item._id.toString()}/>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-7 w-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20 7h-9m9 0-3-3m3 3-3 3M4 17h9m-9 0 3-3m-3 3 3 3"
                  />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-800">
                No assigned shipments
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                You don&apos;t have any shipments assigned to you right now.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AssignShipments;
