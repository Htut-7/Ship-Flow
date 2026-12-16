"use server";

import { auth } from "@/auth";
import dbConnect from "../dbConnect";
import validateBody from "../validateBody";
import updateAssignSchema from "../schema/updateAssignSchema";
import Shipment from "@/database/shipment.model";
import Rider from "@/database/rider.model";
import { ZodError } from "zod";

export async function updateAssign(params: {
    shipmentId: string;
    response: "accept" | "reject"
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
        const validatedData=validateBody(params,updateAssignSchema);
        const {shipmentId, response}=validatedData;

        const shipment=await Shipment.findById(shipmentId);

        if(!shipment){
            throw new Error("Shipment not found");
        }

        const rider=await Rider.findOne({
            userId: session.user.id
        });

        if(!rider){
            throw new Error("Rider profile not found");
        }

        if(shipment.riderId.toString() !== rider._id.toString()){
            throw new Error("Shipement is not belongs to this rider");
        }

        if(shipment.status !== "assigned"){
            throw new Error("Shipment is no longer exists");
        }

        if(response==="accept"){
            shipment.status="pending_pickedup";
        }else{
            shipment.status="confirmed";
            shipment.riderId=null;
            rider.availability="available";
            await rider.save();
        }

        await shipment.save();

        return{
            success: true,
            message: response==="accept" ? "Parcel is ready to pick up" : "Searching for rider",
        }

    }catch(e){
        if(e instanceof ZodError){
            console.log(e.issues);
        }
        console.log(e);
        return{
            success: false,
            message: e instanceof Error ? e.message : "Something went wrong while updating assign shipments",
        } 
    }
}