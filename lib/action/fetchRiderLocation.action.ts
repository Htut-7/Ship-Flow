"use server";

import { auth } from "@/auth";
import dbConnect from "../dbConnect";
import validateBody from "../validateBody";
import fetchRiderLocationSchema from "../schema/fetchRiderLocationSchema";
import Shipment from "@/database/shipment.model";
import Rider from "@/database/rider.model";


export async function fetchRiderLocation(params: {
    shipmentId: string;
}) : Promise<{
    success: boolean;
    data?:{
        latitude: number | null;
        longitude: number | null;
        updatedAt: string | null;
    };
    message?: string;
    details?: object | null;
}>{
    await dbConnect();

    const session=await auth();

    const role=(session?.user as & {role: string}).role;

    if(!session?.user?.email || role !== "Customer"){
        throw new Error("Unauthorized");
    }

    try{
        const validatedData=validateBody(params, fetchRiderLocationSchema);
        const {shipmentId}=validatedData;

        const shipment=await Shipment.findOne({
            _id: shipmentId,
            customerId: session.user.id, 
        });

        if(!shipment){
            throw new Error("Shipment not found");
        }

        if(shipment.status !== "picked_up"){
            throw new Error("Rider location is not available yet.");
        }

        if(!shipment.riderId){
            throw new Error("No rider assigned for this shipment.");
        }

        const rider=await Rider.findById(shipment.riderId);

        if(!rider || !rider.isActive){
            throw new Error("Rider not found or inactive");
        }

        if(!rider){
            throw new Error("Rider not found");
        }

        return{
            success: true,
            data:{
                latitude: rider.currentLocation.latitude,
                longitude: rider.currentLocation.longitude,
                updatedAt: rider.currentLocation.updatedAt ? rider.currentLocation.updatedAt.toISOString() : null,
            }
        }

    }catch(e){
        return{
            success: false,
            message: e instanceof Error ? e.message : "Something went wrong while fetching rider's location"
        }
    }
}