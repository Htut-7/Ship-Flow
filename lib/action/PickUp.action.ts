"use server";

import { auth } from "@/auth";
import dbConnect from "../dbConnect";
import validateBody from "../validateBody";
import pickUpSchema from "../schema/pickUpSchema";
import Shipment from "@/database/shipment.model";
import Rider from "@/database/rider.model";

export async function pickUp(params: {
    shipmentId: string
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
        const validatedData=validateBody(params,pickUpSchema);
        const {shipmentId}=validatedData;

        const rider=await Rider.findOne({
            userId: session.user.id,
        });

        if(!rider){
            throw new Error("Rider profile not found");
        }

        const shipment=await Shipment.findById(shipmentId);

        if(!shipment){
            throw new Error("Shipment is already picked Up");
        }

        if(shipment.status !== "pending_pickedup"){
            throw new Error("Shipment not found");
        }

        if(!shipment.riderId || shipment.riderId.toString() !== rider._id.toString()){
            throw new Error("Shipment is not belongs to this rider");
        }

        shipment.status="picked_up";
        await shipment.save();

        return{
            success: true,
            message: "Your parcel is out for delivery",
        }


    }catch(e){
        return {
            success: false,
            message: e instanceof Error ? e.message : "Something went wrong while picking up the parcel",
        }
    }
}