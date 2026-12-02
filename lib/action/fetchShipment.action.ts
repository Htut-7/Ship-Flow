"use server";

import { auth } from "@/auth";
import dbConnect from "../dbConnect";
import Shipment, { IShipement } from "@/database/shipment.model";
import validateBody from "../validateBody";
import fetchShipmentSchema from "../schema/fetchShipmentSchema";
import { QueryFilter } from "mongoose";

export async function fetchShipment(params: {
    page: number;
    pageSize: number;
    status: string;
}) : Promise<{
    success: boolean;
    data?: {
        shipment: IShipement[],
        isNext?: boolean;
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

    const customerId=session.user.id;

    try{
        const validatedData=validateBody(params,fetchShipmentSchema);
        const {page=1, pageSize=10, status}=validatedData;

        const skip=(Number(page)-1) * Number(pageSize);
        const limit=Number(pageSize);

        const query: QueryFilter<IShipement>={customerId: customerId};

        if(status !== "all"){
            query.status=status;
        }

        const totalShipments=await Shipment.countDocuments(query);
        const shipment=await Shipment.find(query)
                        .sort({createdAt: -1})
                        .skip(skip)
                        .limit(limit)

        const isNext=totalShipments > skip +shipment.length;

        return{
            success: true,
            data: {
                shipment: JSON.parse(JSON.stringify(shipment)),
                isNext,
            }
        }
        

    }catch(e){
        return{
            success: false,
            message: e instanceof Error ? e.message : "something went wrong while fetching shipments",
        }
    }
}