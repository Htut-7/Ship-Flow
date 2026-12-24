import { getShipmentDetails } from "@/lib/action/getShipmentDetails.action";
import React from "react";
import Image from "next/image";

async function ShipmentDetails({
  params,
}: {
  params: Promise<{ shipmentId: string }>;
}) {
  const { shipmentId } = await params;

  const result = await getShipmentDetails({
    shipmentId,
  });

  if (!result.success) {
    throw new Error(result.message || "Failed to fetch shipment details");
  }

  const shipment = result.data?.shipment;
  const rider = result.data?.rider;

  const statusSteps = [
    {
      status: "pending",
      label: "Order Placed",
      description: "Your shipment request has been created.",
    },
    {
      status: "confirmed",
      label: "Shipment Confirmed",
      description: "Your shipment has been approved.",
    },
    {
      status: "assigned",
      label: "Rider Assigned",
      description: "A rider has been assigned to your shipment.",
    },
    {
      status: "pending_pickedup",
      label: "Rider Accepted",
      description: "Your rider has accepted the shipment.",
    },
    {
      status: "picked_up",
      label: "Picked Up",
      description: "Your parcel has been picked up.",
    },
    {
      status: "delivered",
      label: "Delivered",
      description: "Your parcel has been successfully delivered.",
    },
  ];

  const statusIndex = statusSteps.findIndex(
    (step) => step.status === shipment?.status,
  );

  const isCancelled = shipment?.status === "cancelled";
  const isFailed = shipment?.status === "failed";

  const formatDate = (date?: Date | string) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const formatAddress = (address: any) => {
    if (!address) return "Address not available";

    return [
      address.addressLine1,
      address.addressLine2,
      address.township,
      address.district,
      address.region,
    ]
      .filter(Boolean)
      .join(", ");
  };

  const formatStatus = (status?: string) => {
    if (!status) return "Unknown";

    return status
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">
              My Shipments / Shipment Details
            </p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              Shipment Details
            </h1>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3">
            <span className="text-sm text-slate-500">Tracking Number</span>
            <span className="text-sm font-bold text-slate-900">
              {shipment?.trackingNumber}
            </span>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <p className="text-sm text-slate-500">Current shipment status</p>
              <div className="mt-2 flex items-center gap-3">
                <span
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${
                    shipment?.status === "delivered"
                      ? "bg-emerald-50 text-emerald-700"
                      : isCancelled
                        ? "bg-red-50 text-red-700"
                        : isFailed
                          ? "bg-orange-50 text-orange-700"
                          : "bg-blue-50 text-blue-700"
                  }`}
                >
                  {formatStatus(shipment?.status)}
                </span>
              </div>
            </div>

            <div className="text-sm text-slate-500">
              Created on{" "}
              <span className="font-medium text-slate-800">
                {formatDate(shipment?.createdAt)}
              </span>
            </div>
          </div>

          <div className="p-5 sm:p-7">
            <h2 className="text-lg font-bold text-slate-900">
              Shipment Progress
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Follow the progress of your parcel.
            </p>

            {isCancelled || isFailed ? (
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
                  <span className="text-xl">!</span>
                </div>
                <div>
                  <p className="font-semibold text-red-800">
                    Shipment {isCancelled ? "Cancelled" : "Failed"}
                  </p>
                  <p className="mt-1 text-sm text-red-700">
                    {isCancelled
                      ? "This shipment has been cancelled and will not proceed through the delivery process."
                      : "This shipment could not be completed."}
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-8">
                {statusSteps.map((step, index) => {
                  const completed = index <= statusIndex;
                  const current = index === statusIndex;

                  return (
                    <div
                      key={step.status}
                      className="relative flex gap-4 pb-8 last:pb-0"
                    >
                      {index !== statusSteps.length - 1 && (
                        <div
                          className={`absolute left-[15px] top-8 h-full w-0.5 ${
                            index < statusIndex ? "bg-blue-600" : "bg-slate-200"
                          }`}
                        />
                      )}

                      <div
                        className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                          completed
                            ? "bg-blue-600 text-white"
                            : "border-2 border-slate-200 bg-white text-slate-400"
                        }`}
                      >
                        {completed ? (
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            className="h-4 w-4"
                            stroke="currentColor"
                            strokeWidth="3"
                          >
                            <path
                              d="m5 12 4 4L19 6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        ) : (
                          <span className="h-2 w-2 rounded-full bg-current" />
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3
                            className={`text-sm font-semibold ${
                              current
                                ? "text-blue-700"
                                : completed
                                  ? "text-slate-900"
                                  : "text-slate-400"
                            }`}
                          >
                            {step.label}
                          </h3>
                          {current && (
                            <span className="rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700">
                              Current Status
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm text-slate-500">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-lg font-bold text-slate-900">
                Delivery Information
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Sender and receiver details for this shipment.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                    <h3 className="text-sm font-semibold text-slate-900">
                      Sender Details
                    </h3>
                  </div>

                  <p className="mt-4 font-semibold text-slate-900">
                    {shipment?.sender.name}
                  </p>
                  <p className="mt-2 text-sm text-slate-600">
                    {shipment?.sender.phone}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {formatAddress(shipment?.sender.address)}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    <h3 className="text-sm font-semibold text-slate-900">
                      Receiver Details
                    </h3>
                  </div>

                  <p className="mt-4 font-semibold text-slate-900">
                    {shipment?.receiver.name}
                  </p>
                  <p className="mt-2 text-sm text-slate-600">
                    {shipment?.receiver.phone}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {formatAddress(shipment?.receiver.address)}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-lg font-bold text-slate-900">
                Parcel Information
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Details about the package you are sending.
              </p>

              <div className="mt-5 divide-y divide-slate-100">
                <div className="flex justify-between gap-4 py-4">
                  <span className="text-sm text-slate-500">
                    Parcel Description
                  </span>
                  <span className="text-right text-sm font-medium text-slate-900">
                    {shipment?.parcelDescription || "No description provided"}
                  </span>
                </div>

                <div className="flex justify-between gap-4 py-4">
                  <span className="text-sm text-slate-500">Parcel Weight</span>
                  <span className="text-sm font-medium text-slate-900">
                    {shipment?.weight} kg
                  </span>
                </div>

                <div className="flex justify-between gap-4 py-4">
                  <span className="text-sm text-slate-500">
                    Shipment Created
                  </span>
                  <span className="text-right text-sm font-medium text-slate-900">
                    {formatDate(shipment?.createdAt)}
                  </span>
                </div>

                <div className="flex justify-between gap-4 py-4">
                  <span className="text-sm text-slate-500">Last Updated</span>
                  <span className="text-right text-sm font-medium text-slate-900">
                    {formatDate(shipment?.updatedAt)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900">
                Rider Information
              </h2>

              {rider ? (
                <>
                  <div className="mt-5 flex items-center gap-3">
                    <Image
                      src={rider.userId.image || "/default-avatar.png"}
                      alt="Rider profile"
                      width={56}
                      height={56}
                      className="h-14 w-14 rounded-full border border-slate-200 object-cover"
                    />
                    <div>
                      <h3 className="font-semibold text-slate-900">
                        {rider.userId.name}
                      </h3>
                      <p className="text-sm text-slate-500">Delivery Rider</p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-4 border-t border-slate-100 pt-5">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                        Vehicle Type
                      </p>
                      <p className="mt-1 text-sm font-semibold capitalize text-slate-900">
                        {rider.vehicleType}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                        Vehicle Number
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-900">
                        {rider.vehicleNumber}
                      </p>
                    </div>

                    {rider.userId.phone && (
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                          Contact Number
                        </p>
                        <p className="mt-1 text-sm font-semibold text-slate-900">
                          {rider.userId.phone}
                        </p>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="mt-5 rounded-xl bg-slate-50 px-4 py-8 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-200">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-6 w-6 text-slate-500"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    >
                      <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
                      <path d="M4 21a8 8 0 0 1 16 0" strokeLinecap="round" />
                    </svg>
                  </div>
                  <p className="mt-3 font-semibold text-slate-800">
                    No Rider Assigned
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Rider information will appear here once a rider has been
                    assigned.
                  </p>
                </div>
              )}
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      Payment Summary
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Delivery charges and payment details.
                    </p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-5 w-5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="M3 10h18M7 15h3" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>

                <div className="mt-5 rounded-xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">Total Delivery Fee</p>
                  <p className="mt-1 text-2xl font-bold text-slate-900">
                    {shipment?.deliveryFee?.toLocaleString()}{" "}
                    <span className="text-sm font-semibold text-slate-500">
                      MMK
                    </span>
                  </p>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-slate-500">
                      Payment Method
                    </span>
                    <span className="text-sm font-semibold text-slate-900">
                      {shipment?.paymentMethod}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-slate-500">Paid By</span>
                    <span className="text-sm font-semibold text-slate-900">
                      {shipment?.paymentPayer}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-slate-500">
                      Payment Status
                    </span>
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
                </div>
              </div>

              <div className="flex items-center justify-between bg-slate-50 px-5 py-4">
                <span className="text-sm font-semibold text-slate-700">
                  Amount to Pay
                </span>
                <span className="text-lg font-bold text-blue-700">
                  {shipment?.deliveryFee?.toLocaleString()} MMK
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-sm font-semibold text-slate-900">
                Tracking Number
              </h2>
              <p className="mt-2 break-all text-sm font-bold tracking-wide text-blue-700">
                {shipment?.trackingNumber}
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Use this number to identify your shipment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShipmentDetails;
