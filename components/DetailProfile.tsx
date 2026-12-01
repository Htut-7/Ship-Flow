import { getCustomerDetails } from "@/lib/action/getCustomerDetails.action";
import React from "react";
import Image from "next/image";

async function DetailProfile({
  params,
}: {
  params: Promise<{ customerId: string }>;
}) {
  const { customerId } = await params;

  const result = await getCustomerDetails({
    page: 1,
    pageSize: 10,
    customerId,
  });

  if (!result.success) {
    throw new Error(result.message || "Failed to fetch customer details");
  }

  const customer = result.data?.customer;
  const shipment = result.data?.shipment || [];
  const statistics= result.data?.statistics;

  if (!customer) {
    throw new Error("Customer not found");
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            Customer Management
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            Customer Details
          </h2>
          <p className="text-sm text-slate-500">
            View customer profile information and shipment activity.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50">
          <div className="h-32 bg-gradient-to-r from-slate-900 via-blue-900 to-blue-600" />

          <div className="px-6 pb-8 sm:px-8">
            <div className="-mt-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-blue-100 text-3xl font-bold text-blue-700 shadow-lg">
                  {customer.image ? (
                    <Image
                      width={96}
                      height={96}
                      alt={`${customer.name} profile`}
                      src={customer.image}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    customer.name?.charAt(0).toUpperCase()
                  )}
                </div>

                <div className="pb-1">
                  <h3 className="text-2xl font-bold text-slate-900">
                    {customer.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">{customer.role}</p>
                </div>
              </div>

              <span
                className={`inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
                  customer.isActive
                    ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                    : "bg-red-50 text-red-700 ring-1 ring-red-200"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    customer.isActive ? "bg-emerald-500" : "bg-red-500"
                  }`}
                />
                {customer.isActive ? "Active Account" : "Inactive Account"}
              </span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 border-t border-slate-100 pt-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Full Name
                </p>
                <p className="mt-2 break-words text-base font-semibold text-slate-800">
                  {customer.name}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Email Address
                </p>
                <p className="mt-2 break-all text-base font-semibold text-slate-800">
                  {customer.email}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Phone Number
                </p>
                <p className="mt-2 text-base font-semibold text-slate-800">
                  {customer.phone || "Not provided"}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50">
          <div className="flex flex-col gap-2 border-b border-slate-100 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Created Shipments
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Shipment records created by this customer.
              </p>
            </div>

            <span className="w-fit rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700">
              {shipment.length} Records
            </span>
          </div>

          {shipment.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left">
                <thead>
                  <tr className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500">
                    <th className="px-6 py-4">Tracking Number</th>
                    <th className="px-6 py-4">Receiver</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Delivery Fee</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {shipment.map((item) => (
                    <tr
                      key={item._id.toString()}
                      className="transition-colors hover:bg-blue-50/40"
                    >
                      <td className="whitespace-nowrap px-6 py-5">
                        <p className="text-sm font-bold text-blue-700">
                          {item.trackingNumber}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-6 py-5">
                        <p className="text-sm font-semibold text-slate-800">
                          {item.receiver.name}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-6 py-5">
                        <span
                          className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                            item.status === "delivered"
                              ? "bg-emerald-50 text-emerald-700"
                              : item.status === "cancelled" ||
                                  item.status === "failed"
                                ? "bg-red-50 text-red-700"
                                : item.status === "pending"
                                  ? "bg-amber-50 text-amber-700"
                                  : "bg-blue-50 text-blue-700"
                          }`}
                        >
                          {item.status.replace("_", " ")}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-6 py-5">
                        <p className="text-sm font-bold text-slate-800">
                          {item.deliveryFee} MMK
                        </p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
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
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                  />
                </svg>
              </div>
              <h4 className="mt-4 text-base font-bold text-slate-800">
                No shipments found
              </h4>
              <p className="mt-1 text-sm text-slate-500">
                This customer hasn&apos;t created any shipments yet.
              </p>
            </div>
          )}
        </div>

       
<div className="space-y-5">
  <div>
    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
      Shipment Overview
    </p>
    <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
      Shipment Statistics
    </h2>
    <p className="mt-1 text-sm text-slate-500">
      Overview of this customer&apos;s shipment activity and delivery progress.
    </p>
  </div>

  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
        </div>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          All time
        </span>
      </div>
      <p className="mt-6 text-sm font-medium text-slate-500">
        Total Shipments
      </p>
      <h3 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
        {statistics?.total ?? 0}
      </h3>
      <p className="mt-2 text-xs text-slate-400">
        Total shipments created
      </p>
    </div>

    <div className="group rounded-2xl border border-amber-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <circle cx="12" cy="12" r="9" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
          </svg>
        </div>
        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
          Awaiting
        </span>
      </div>
      <p className="mt-6 text-sm font-medium text-slate-500">
        Pending Shipments
      </p>
      <h3 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
        {statistics?.pending ?? 0}
      </h3>
      <p className="mt-2 text-xs text-slate-400">
        Waiting for admin approval
      </p>
    </div>

    <div className="group rounded-2xl border border-sky-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h13m0 0l-4-4m4 4l-4 4m4-9h3a2 2 0 012 2v5a2 2 0 01-2 2h-3" />
          </svg>
        </div>
        <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
          Active
        </span>
      </div>
      <p className="mt-6 text-sm font-medium text-slate-500">
        In Transit
      </p>
      <h3 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
        {statistics?.in_transit ?? 0}
      </h3>
      <p className="mt-2 text-xs text-slate-400">
        Currently on the way
      </p>
    </div>

    <div className="group rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12l4 4L19 6" />
            <circle cx="12" cy="12" r="9" />
          </svg>
        </div>
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          Completed
        </span>
      </div>
      <p className="mt-6 text-sm font-medium text-slate-500">
        Delivered Shipments
      </p>
      <h3 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
        {statistics?.delivered ?? 0}
      </h3>
      <p className="mt-2 text-xs text-slate-400">
        Successfully delivered
      </p>
    </div>
  </div>

  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h3 className="text-lg font-bold text-slate-900">
          Other Shipment Statuses
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Additional shipment activity breakdown.
        </p>
      </div>
      <span className="text-xs font-medium text-slate-400">
        Customer overview
      </span>
    </div>

    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div className="rounded-xl bg-slate-50 p-4">
        <p className="text-sm font-medium text-slate-500">Confirmed</p>
        <p className="mt-2 text-2xl font-bold text-slate-900">
          {statistics?.confirmed ?? 0}
        </p>
      </div>

      <div className="rounded-xl bg-slate-50 p-4">
        <p className="text-sm font-medium text-slate-500">Assigned</p>
        <p className="mt-2 text-2xl font-bold text-slate-900">
          {statistics?.assigned ?? 0}
        </p>
      </div>

      <div className="rounded-xl bg-slate-50 p-4">
        <p className="text-sm font-medium text-slate-500">Picked Up</p>
        <p className="mt-2 text-2xl font-bold text-slate-900">
          {statistics?.picked_up ?? 0}
        </p>
      </div>

      <div className="rounded-xl bg-slate-50 p-4">
        <p className="text-sm font-medium text-slate-500">Cancelled</p>
        <p className="mt-2 text-2xl font-bold text-red-600">
          {statistics?.cancelled ?? 0}
        </p>
      </div>
    </div>
  </div>
</div>

      </div>
    </div>
  );
}

export default DetailProfile;
