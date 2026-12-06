import { getRiderApplication } from "@/lib/action/getRiderApplication.action";
import React from "react";
import Image from "next/image";
import { GoChecklist } from "react-icons/go";
import { PiMailbox } from "react-icons/pi";
import RiderAction from "./RiderAction";

async function RiderApplication() {
  const result = await getRiderApplication({
    page: 1,
    pageSize: 10,
  });

  if (!result.success) {
    throw new Error(result.message || "Failed to fetch rider application");
  }

  const application = result.data?.application || [];

  return (
    <div className="min-h-screen bg-slate-50 p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-800">
            Rider Applications
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Review and manage customer applications to become delivery riders.
          </p>
        </div>

        <div className="mb-6 flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <p className="text-sm font-medium text-slate-500">
              Pending Applications
            </p>
            <h3 className="mt-1 text-2xl font-bold text-slate-800">
              {application.length}
            </h3>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <span className="text-xl">
              <GoChecklist className="h-5 w-5 shrink-0" />
            </span>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-6 py-5">
            <h3 className="font-semibold text-slate-800">Application List</h3>
            <p className="mt-1 text-sm text-slate-500">
              Applicant details and vehicle information
            </p>
          </div>

          {application.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-2xl">
                <PiMailbox className="h-5 w-5 shrink-0" />
              </div>
              <h3 className="font-semibold text-slate-700">
                No pending applications
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                New rider applications will appear here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {application.map((item) => (
                <div
                  key={item._id.toString()}
                  className="p-6 transition-colors hover:bg-slate-50/70"
                >
                  <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-slate-100">
                        <Image
                          src={item.userId.image || "/default-avatar.png"}
                          fill
                          sizes="48px"
                          className="object-cover"
                          alt="profile"
                        />
                      </div>
                      <div className="min-w-0">
                        <h2 className="truncate font-semibold text-slate-800">
                          {item.userId.name}
                        </h2>
                        <p className="truncate text-sm text-slate-500">
                          {item.userId.email}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:min-w-[430px]">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                          Vehicle Number
                        </p>
                        <p className="mt-1 font-semibold text-slate-700">
                          {item.vehicleNumber}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                          Vehicle Type
                        </p>
                        <p className="mt-1 capitalize font-semibold text-slate-700">
                          {item.vehicleType}
                        </p>
                      </div>
                      <div className="col-span-2 sm:col-span-1">
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                          Status
                        </p>
                        <span className="mt-1 inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold capitalize text-amber-700">
                          {item.status}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div>
                        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-400">
                          Vehicle Image
                        </p>
                        <div className="relative h-16 w-24 overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                          <Image
                            src={item.vehicleImage}
                            fill
                            sizes="96px"
                            className="object-cover"
                            alt="vehicle"
                          />
                        </div>
                      </div>
                    </div>
                    <RiderAction applicationId={item._id.toString()} />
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

export default RiderApplication;
