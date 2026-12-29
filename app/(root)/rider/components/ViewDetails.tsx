"use client";

import { useRouter } from 'next/navigation';
import React from 'react'
import ROUTES from '@/ROUTES';

function ViewDetails({shipmentId}: {shipmentId: string}) {

  const router=useRouter();

  const handleDetails=()=>{
    router.push(ROUTES.SHIPMENTDETAILS(shipmentId))
  }

  return (
    <div className="flex justify-end">
      <button
        type='button'
        onClick={handleDetails}
        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:border-slate-400 hover:bg-slate-50 hover:text-slate-900 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-slate-300 focus:ring-offset-2"
      >
        View Details
        <span aria-hidden="true">→</span>
      </button>
    </div>
  )
}

export default ViewDetails