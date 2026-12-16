
"use client";

import { updateAssign } from '@/lib/action/updateAssign.action';
import React from 'react'
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';

function AssignActionButton({shipmentId} : {shipmentId: string}) {

  const router=useRouter();
  const handleAccept=async(shipmentId: string)=>{
    const result=await updateAssign({
      shipmentId,
      response: "accept",
    });

    if(!result.success){
      toast.error(result.message || "Failed to accept the shipment");
      return;
    }
    
    toast.success(result.message);
    router.refresh();
  };

  const handleReject=async(shipmentId: string)=>{
    const result=await updateAssign({
      shipmentId,
      response: "reject",
    });

    if(!result.success){
      toast.error(result.message || "Failed to reject the shipment");
      return;
    }
    toast.error(result.message);
    router.refresh();
  }

  return (
    <div className="flex flex-col gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
      <button
        type="button"
        onClick={()=>handleReject(shipmentId)}
        className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-100 px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:border-slate-300 hover:bg-slate-200 hover:shadow-md active:scale-[0.98]"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
        Reject Shipment
      </button>

      <button
        type="button"
        onClick={()=>handleAccept(shipmentId)}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-slate-800 hover:shadow-md active:scale-[0.98]"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m5 12 4 4L19 6" />
        </svg>
        Accept Shipment
      </button>
    </div>
  )
}

export default AssignActionButton
