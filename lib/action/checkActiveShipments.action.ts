"use server";

import { auth } from "@/auth";
import dbConnect from "../dbConnect";
import Rider from "@/database/rider.model";
import Shipment from "@/database/shipment.model";

export async function checkActiveShipments(): Promise<{
    success: boolean;
    hasActiveShipment?: boolean;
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
        const rider=await Rider.findOne({
            userId: session.user.id,
            isActive: true,
        });

        if(!rider){
            throw new Error("Rider not found");
        }

        const shipment=await Shipment.findOne({
            riderId: rider._id,
            status: "picked_up",
        });

        if(!shipment){
            throw new Error('Shipment not found');
        }

        return{
            success: true,
            hasActiveShipment: Boolean(shipment),
        }

    }catch(e){
        return{
            success: false,
            message: e instanceof Error ? e.message : "Something went wrong while checking active shipments",
        }
    }
}