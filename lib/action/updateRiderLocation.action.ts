"use server";

import { auth } from "@/auth";
import dbConnect from "../dbConnect";
import validateBody from "../validateBody";
import updateRiderLocationSchema from "../schema/updateRiderLocationSchema";
import Rider from "@/database/rider.model";

export async function updateRiderLocation(params: {
    latitude: number;
    longitude: number
}) : Promise<{
    success: boolean;
    message?: string;
    details?: object | null;
}>{
    await dbConnect();

    const session=await auth();

    const role=(session?.user as & {role: string}).role;

    if(!session?.user?.email || role !== "Rider"){
        throw new Error("Unauthorized");
    }
    
    try{
        const validatedData=validateBody(params,updateRiderLocationSchema);
        const {latitude, longitude}=validatedData;

        const rider=await Rider.findOne({
            userId: session.user.id,
            isActive: true,
        });

        if(!rider){
            throw new Error("Rider not found");
        }

        rider.currentLocation.latitude=latitude;
        rider.currentLocation.longitude=longitude;
        rider.currentLocation.updatedAt=new Date();

        await rider.save();

        return{
            success: true,
            message: "Rider location updated successfully",
        }

    }catch(e){
        return{
            success: false,
            message: e instanceof Error ? e.message : "Something went wrong while updating rider's location",
        }
    }
}