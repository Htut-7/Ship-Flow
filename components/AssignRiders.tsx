import { getAvailableRiders } from "@/lib/action/getAvailableRiders.action";
import { getShipmentById } from "@/lib/action/getShipmentById.action";
import React from "react";
import AssignRiderForm from "./AssignRiderForm";

async function AssignRiders({
  params,
}: {
  params: Promise<{ shipmentId: string }>;
}) {
  const { shipmentId } = await params;

  const result = await getShipmentById({ shipmentId });

  if (!result.success) {
    throw new Error(result.message || "Failed to fetch the shipment");
  }

  const shipment = result.data?.shipment;

  if (!shipment) {
    throw new Error("Shipment not found");
  }

  const riderResult = await getAvailableRiders();

  if (!riderResult.success) {
    throw new Error(riderResult.message || "Failed to fetch available riders");
  }

  const riders = riderResult.data?.riders || [];

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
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

        <div className="grid items-start gap-6 lg:grid-cols-2">
          {/* Receiver Information */}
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
                  {shipment.receiver.name}
                </h3>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Phone Number
                </p>
                <p className="mt-1 text-sm font-medium text-slate-700">
                  {shipment.receiver.phone}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Delivery Address
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-700">
                  {shipment.receiver.address.addressLine1}
                </p>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Delivery Fee
                </p>
                <p className="mt-1 text-xl font-bold text-blue-600">
                  {shipment.deliveryFee} MMK
                </p>
              </div>
            </div>
          </div>

          <AssignRiderForm
            riders={riders}
            shipmentId={shipment._id.toString()}
          />
        </div>
      </div>
    </div>
  );
}

export default AssignRiders;
