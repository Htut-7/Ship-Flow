"use server";

import { auth } from "@/auth";
import dbConnect from "../dbConnect";
import validateBody from "../validateBody";
import updateApplicationSchema from "../schema/updateApplicationSchema";
import RiderApplication from "@/database/riderApplication.model";

export async function updateApplication(params:{
    applicationId: string;
    status: string;
}) : Promise<{
    success: boolean;
    message?: string;
    details?: object | null;
}>{
    await dbConnect();

    const session=await auth();

    const role=(session?.user as & {role: string}).role;

    if(!session?.user?.email || role !== "Admin"){
        throw new Error("Unauthorized");
    }

    try{
        const validatedData=validateBody(params,updateApplicationSchema);
        const {applicationId, status}=validatedData;

        const application=await RiderApplication.findOne({
            _id: applicationId,
            status: "pending",
        });

        if(!application){
            throw new Error("Application not found.Application is no longer pending.")
        };

        application.status=status;
        await application.save();

        return{
            success: true,
            message: application.status==="approved" ? "Application approved" : "Application rejected",
        }


    }catch(e){
        return{
            success: false,
            message: e instanceof Error ? e.message : "something went wrong while updating the application",
        }
    }
}