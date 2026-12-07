"use client";

import { updateApplication } from "@/lib/action/updateApplicatiion.action";
import { useRouter } from "next/navigation";
import React from "react";
import { CiCircleCheck } from "react-icons/ci";
import { RxCrossCircled } from "react-icons/rx";
import { toast } from "react-toastify";

interface applicationProps {
  applicationId: string;
}

function RiderAction({ applicationId }: applicationProps) {
  const router = useRouter();

  const approveHandler = async () => {
    const result = await updateApplication({
      applicationId,
      status: "approved",
    });

    if (!result.success) {
      throw new Error(result.message || "Failed to update application status");
    }

    toast.success(result.message);
    router.refresh();
  };

  const rejectHandler = async () => {
    const result = await updateApplication({
      applicationId,
      status: "rejected",
    });

    if (!result.success) {
      throw new Error(result.message || "Failed to update application status");
    }

    toast.success(result.message);
    router.refresh();
  };

  return (
    <div className="flex items-center gap-2">
      <button
        className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 transition-all duration-200 hover:border-emerald-300 hover:bg-emerald-100 active:scale-95"
        onClick={approveHandler}
      >
        <CiCircleCheck size={18} />
        Approve
      </button>
  
      <button
        className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700 transition-all duration-200 hover:border-rose-300 hover:bg-rose-100 active:scale-95"
        onClick={rejectHandler}
      >
        <RxCrossCircled size={17} />
        Reject
      </button>
    </div>
  );
}

export default RiderAction;
