"use server";

import { auth } from "@/auth";
import dbConnect from "../dbConnect";
import Shipment, { IShipement } from "@/database/shipment.model";
import validateBody from "../validateBody";
import trackShipmentSchema from "../schema/trackShipmentSchema";

export async function trackShipment(params: {
    trackingNumber: string;
}) : Promise<{
    success: boolean;
    data?: {
        shipment: IShipement;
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
        const validatedData=validateBody(params,trackShipmentSchema);
        const { trackingNumber }=validatedData;

        const shipment=await Shipment.findOne({
            trackingNumber,
            customerId: session.user.id
        });

        if(!shipment){
            throw new Error("Shipment not found");
        }

        return{
            success: true,
            data: {
                shipment: JSON.parse(JSON.stringify(shipment)),
            }
        }

    }catch(e){
        return{
            success: false,
            message: e instanceof Error ? e.message : "Something went wrong while tracking the shipment",
        }
    }
}