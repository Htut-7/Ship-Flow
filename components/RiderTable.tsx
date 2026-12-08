
import { getRiders } from '@/lib/action/getRiders.action'
import React from 'react'
import Image from 'next/image';

async function RiderTable() {

  const result=await getRiders({
    page: 1,
    pageSize: 10,
    search: "",
  });

  if(!result.success){
    throw new Error(result.message || "Failed to fetch riders data");
  }

  const rider=result.data?.rider || [];

  return (
    <div className="w-full space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Rider Management</h2>
            <p className="mt-1 text-sm text-slate-500">Manage your delivery riders and their vehicle information.</p>
          </div>
          <span className="w-fit rounded-full bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-700">
            {rider.length} Riders
          </span>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="relative max-w-md">
            <svg className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <circle cx="11" cy="11" r="7" />
              <path strokeLinecap="round" d="m16 16 4 4" />
            </svg>
            <input
              type="text"
              placeholder="Search rider by name or email..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead className="border-b border-slate-200 bg-slate-50">
                <tr className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-6 py-4">Rider</th>
                  <th className="px-6 py-4">Vehicle</th>
                  <th className="px-6 py-4">Vehicle Number</th>
                  <th className="px-6 py-4">Availability</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rider.map((item)=>(
                  <tr key={item._id.toString()} className="transition hover:bg-slate-50/80">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Image
                          src={item.userId.image || "/default-avatar.png"}
                          width={42}
                          height={42}
                          alt="profile"
                          className="h-11 w-11 rounded-full border border-slate-200 object-cover"
                        />
                        <div className="min-w-0">
                          <h2 className="truncate text-sm font-semibold text-slate-800">{item.userId.name}</h2>
                          <p className="mt-1 truncate text-xs text-slate-500">{item.userId.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex rounded-md bg-slate-100 px-3 py-1.5 text-xs font-semibold capitalize text-slate-700">
                        {item.vehicleType}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-mono text-sm font-medium text-slate-700">{item.vehicleNumber}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                        item.availability === "available"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-600"
                      }`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${
                          item.availability === "available" ? "bg-emerald-500" : "bg-slate-400"
                        }`}></span>
                        {item.availability}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {rider.length === 0 && (
            <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
                <svg className="h-7 w-7 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m12-13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm3 4a4 4 0 0 1 0 7m1 2v-2a4 4 0 0 0-3-3.87" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-slate-800">No riders found</h3>
              <p className="mt-1 text-sm text-slate-500">There are currently no registered riders to display.</p>
            </div>
          )}
        </div>
    </div>
  )
}

export default RiderTable
