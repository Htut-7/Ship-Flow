"use server";

import { auth } from "@/auth";
import dbConnect from "../dbConnect";
import validateBody from "../validateBody";
import getShipmentsSchema from "../schema/getShipmentsSchema";
import Shipment, { IShipement } from "@/database/shipment.model";

export interface GetShipmentsProps{
    page: number;
    pageSize: number;
    status: "confirmed" | "cancelled";
}

export async function getShipments(params: GetShipmentsProps) : Promise<{
    success: boolean;
    data?: {
        shipment: IShipement[];
        isNext?: boolean;
    };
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
        const validatedData=validateBody(params,getShipmentsSchema);
        const {page=1, pageSize=10, status}=validatedData;

        const skip=(Number(page)-1) * Number(pageSize);
        const limit=Number(pageSize);

        const totalShipments=await Shipment.countDocuments({status});
        const shipment=await Shipment.find({status})
                        .sort({createdAt: -1})
                        .skip(skip)
                        .limit(limit);

        const isNext=totalShipments > skip + shipment.length;

        return{
            success: true,
            data: {
                shipment: JSON.parse(JSON.stringify(shipment)),
                isNext,
            }
        }

    }catch(e){
        return {
            success: false,
            message: e instanceof Error ? e.message : "Something went wrong while fetching shipments data",
        }
    }
}