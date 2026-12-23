
"use client";

import { pickUp } from '@/lib/action/PickUp.action';
import ROUTES from '@/ROUTES';
import { useRouter } from 'next/navigation';
import React from 'react'
import { LuPackageCheck } from 'react-icons/lu';
import { toast } from 'react-toastify';

function PickUpActionButton({shipmentId} : {shipmentId: string}) {

    const router=useRouter();
    const pickHandler=async(shipmentId: string)=>{
        const result=await pickUp({
            shipmentId,
        });

        if(!result.success){
            throw new Error(result.message || "Failed to mark as pick up");
        }

        toast.success(result.message);
        router.push(ROUTES.SHIPMENTDETAILS(shipmentId.toString()))
        router.refresh();
    }

  return (
    <div className="flex justify-start sm:justify-end">
        <button
          type="button"
          onClick={()=>pickHandler(shipmentId)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-slate-800 hover:shadow-md active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
        >
          <LuPackageCheck size={17} />
          Mark as Picked Up
        </button>
    </div>
  )
}

export default PickUpActionButton
