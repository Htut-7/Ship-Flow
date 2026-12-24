import PickUpActionButton from "@/components/PickUpActionButton";
import { getPendingPickUp } from "@/lib/action/getPendingPickUp.action";
import React from "react";

async function PendingPickup() {
  const result = await getPendingPickUp({
    page: 1,
    pageSize: 10,
  });

  if (!result.success) {
    throw new Error(
      result.message || "Failed to fetch pending pickup shipments",
    );
  }

  const pending = result.data?.shipment || [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Pending Pickup
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          View shipments you have accepted and are waiting to pick up.
        </p>
      </div>

      {pending.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <h3 className="text-lg font-semibold text-slate-800">
            No pending pickup shipments
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            Your accepted shipments will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {pending.map((item) => (
            <div
              key={item._id.toString()}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="flex flex-col gap-3 border-b border-slate-100 bg-slate-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Tracking Number
                  </p>
                  <h3 className="mt-1 font-semibold text-slate-900">
                    {item.trackingNumber}
                  </h3>
                </div>

                <span className="w-fit rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                  Pending Pickup
                </span>
              </div>

              <div className="grid gap-6 p-5 md:grid-cols-2">
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-slate-900">
                    Sender Information
                  </h4>

                  <div className="space-y-2 text-sm">
                    <p className="text-slate-600">
                      <span className="font-medium text-slate-800">Name:</span>{" "}
                      {item.sender.name}
                    </p>
                    <p className="text-slate-600">
                      <span className="font-medium text-slate-800">Phone:</span>{" "}
                      {item.sender.phone}
                    </p>
                    <p className="text-slate-600">
                      <span className="font-medium text-slate-800">
                        Address:
                      </span>{" "}
                      {[
                        item.sender.address.addressLine1,
                        item.sender.address.addressLine2,
                        item.sender.address.township,
                        item.sender.address.district,
                        item.sender.address.region,
                      ]
                        .filter(Boolean)
                        .join(", ")}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-slate-900">
                    Receiver Information
                  </h4>

                  <div className="space-y-2 text-sm">
                    <p className="text-slate-600">
                      <span className="font-medium text-slate-800">Name:</span>{" "}
                      {item.receiver.name}
                    </p>
                    <p className="text-slate-600">
                      <span className="font-medium text-slate-800">Phone:</span>{" "}
                      {item.receiver.phone}
                    </p>
                    <p className="text-slate-600">
                      <span className="font-medium text-slate-800">
                        Address:
                      </span>{" "}
                      {[
                        item.receiver.address.addressLine1,
                        item.receiver.address.addressLine2,
                        item.receiver.address.township,
                        item.receiver.address.district,
                        item.receiver.address.region,
                      ]
                        .filter(Boolean)
                        .join(", ")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-slate-100 bg-slate-50/60 px-5 py-4 sm:grid-cols-3">
                <div>
                  <p className="text-xs text-slate-500">Parcel Description</p>
                  <p className="mt-1 text-sm font-medium text-slate-800">
                    {item.parcelDescription || "Not provided"}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Weight</p>
                  <p className="mt-1 text-sm font-medium text-slate-800">
                    {item.weight} kg
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Delivery Fee</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {item.deliveryFee.toLocaleString()} MMK
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Payment Method</p>
                  <p className="mt-1 text-sm font-medium text-slate-800">
                    {item.paymentMethod}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Paid By</p>
                  <p className="mt-1 text-sm font-medium text-slate-800">
                    {item.paymentPayer}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Payment Status</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {item.paymentStatus}
                  </p>
                </div>

                <div className="sm:col-span-3 sm:flex sm:justify-end">
                  <PickUpActionButton shipmentId={item._id.toString()} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PendingPickup;
