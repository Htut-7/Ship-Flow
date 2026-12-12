"use server";

import { auth } from "@/auth";
import dbConnect from "../dbConnect";
import validateBody from "../validateBody";
import assignRidersSchema from "../schema/assignRiderSchema";
import Shipment from "@/database/shipment.model";
import Rider from "@/database/rider.model";

export async function assignRider(params: {
    shipmentId: string;
    riderId: string;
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
        const validatedData=validateBody(params,assignRidersSchema);
        const {shipmentId,riderId}=validatedData;

        const shipment=await Shipment.findById(shipmentId);

        if(!shipment){
            throw new Error("Shipment data not found");
        }

        if(shipment.status !=="confirmed"){
            throw new Error("Only confirmed shipments can assign riders");
        }

        const rider=await Rider.findById(riderId);

        if(!rider){
            throw new Error("Rider data not found");
        }

        if(!rider.isActive || rider.availability !=="available"){
            throw new Error("Rider is not available right now");
        }

        shipment.riderId=rider._id;
        shipment.status="assigned";

        await shipment.save();

        rider.availability="unavailable";
        await rider.save();

        return{
            success: true,
            message: "Assign Rider complete",
        }        

    }catch(e){
        return{
            success: false,
            message: e instanceof Error ? e.message : "Something went assigning the rider",
        }
    }
}