"use server";

import { auth } from "@/auth";
import dbConnect from "../dbConnect";
import Shipment, { IShipement } from "@/database/shipment.model";
import validateBody from "../validateBody";
import RiderShipmentDetailsSchema from "../schema/RiderShipmentDetailsSchema";
import Rider from "@/database/rider.model";

export async function RiderShipmentDetails(params: {
    shipmentId: string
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

    if(!session?.user?.email || role !== 'Rider'){
        throw new Error("Unauthorized");
    }

    try{
        const validatedData=validateBody(params, RiderShipmentDetailsSchema);
        const {shipmentId}=validatedData;

        const rider=await Rider.findOne({
            userId: session.user.id,
            isActive: true,
        });

        if(!rider){
            throw new Error("Rider not found");
        }

        const shipment=await Shipment.findOne({
            _id: shipmentId,
            riderId: rider._id,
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
            message: e instanceof Error ? e.message : "Something went wrong while fetching shipment details",
        }
    }
}