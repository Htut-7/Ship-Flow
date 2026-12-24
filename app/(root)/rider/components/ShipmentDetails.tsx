import { RiderShipmentDetails } from "@/lib/action/RiderShipmentDetails.action";
import React from "react";
import DeliverAction from "./DeliverAction";

async function ShipmentDetails({ shipmentId }: { shipmentId: string }) {
  const result = await RiderShipmentDetails({
    shipmentId,
  });

  if (!result.success) {
    throw new Error(result.message || "Failed to fetch shipment details");
  }

  const shipment = result.data?.shipment;

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-blue-600">
            Rider Dashboard / Active Delivery
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Shipment Details
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Review the shipment information before completing the delivery.
          </p>
        </div>
        <p className="text-xs text-slate-400">Shipment ID: {shipmentId}</p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Tracking Number
            </p>
            <p className="mt-1 text-xl font-bold tracking-wide text-slate-900">
              {shipment?.trackingNumber}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-full bg-blue-50 px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            <span className="text-sm font-semibold capitalize text-blue-700">
              {shipment?.status.replaceAll("_", " ")}
            </span>
          </div>
        </div>

        <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-200 text-slate-700">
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
                    d="M12 11.5a3 3 0 100-6 3 3 0 000 6z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 10.5c0 5-7 11-7 11s-7-6-7-11a7 7 0 1114 0z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Pickup Details</h3>
                <p className="text-xs text-slate-500">Sender information</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-xs font-medium text-slate-400">
                  Sender Name
                </p>
                <p className="mt-1 font-semibold text-slate-800">
                  {shipment?.sender.name}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-slate-400">
                  Phone Number
                </p>
                <p className="mt-1 font-medium text-slate-700">
                  {shipment?.sender.phone}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-slate-400">
                  Pickup Address
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">
                  {shipment?.sender.address.addressLine1}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-blue-100 bg-blue-50/40 p-5">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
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
                    d="M12 11.5a3 3 0 100-6 3 3 0 000 6z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 10.5c0 5-7 11-7 11s-7-6-7-11a7 7 0 1114 0z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Delivery Details</h3>
                <p className="text-xs text-slate-500">Receiver information</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-xs font-medium text-slate-400">
                  Receiver Name
                </p>
                <p className="mt-1 font-semibold text-slate-800">
                  {shipment?.receiver.name}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-slate-400">
                  Phone Number
                </p>
                <p className="mt-1 font-medium text-slate-700">
                  {shipment?.receiver.phone}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-slate-400">
                  Delivery Address
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">
                  {shipment?.receiver.address.addressLine1}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 p-5 sm:p-6">
          <h3 className="mb-4 font-bold text-slate-900">Parcel Information</h3>

          <div className="border-t border-slate-100 p-5 sm:p-6">
            <h3 className="mb-5 font-bold text-slate-900">
              Parcel Information
            </h3>

            <div className="space-y-4">
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-medium text-slate-400">
                  Parcel Description
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {shipment?.parcelDescription || "Not provided"}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-xs font-medium text-slate-400">Weight</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {shipment?.weight} kg
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-xs font-medium text-slate-400">
                    Delivery Fee
                  </p>
                  <p className="mt-1 text-xl font-bold text-slate-900">
                    {shipment?.deliveryFee.toLocaleString()} MMK
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="mb-4 flex items-center justify-between">
                  <h4 className="text-sm font-bold text-slate-900">
                    Payment Information
                  </h4>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      shipment?.paymentStatus === "Paid"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {shipment?.paymentStatus}
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-medium text-slate-400">
                      Payment Method
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      {shipment?.paymentMethod}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-slate-400">
                      Paid By
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      {shipment?.paymentPayer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5">
          <h3 className="text-lg font-bold text-slate-900">
            Complete Delivery
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Once the parcel has been handed over, submit the delivery proof to
            complete this shipment.
          </p>
        </div>

        <DeliverAction />
      </div>
    </div>
  );
}

export default ShipmentDetails;
