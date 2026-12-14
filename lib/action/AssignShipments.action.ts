"use server";

import { auth } from "@/auth";
import dbConnect from "../dbConnect";
import Shipment, { IShipement } from "@/database/shipment.model";
import validateBody from "../validateBody";
import AssignShipmentSchema from "../schema/AssignShipmentSchema";
import Rider from "@/database/rider.model";

interface populatedRider{
    _id: string;
    userId: {
        name: string;
    }
}

interface populatedShipment{
    _id: string;
    trackingNumber: string;
    sender: IShipement["sender"];
    receiver: IShipement["receiver"];
    riderId: populatedRider;
    status: IShipement['status'];
}

export async function AssignShipment(params: {
    page?: number;
    pageSize?: number;
}) : Promise<{
    success: boolean;
    data?: {
        shipments: populatedShipment[];
        isNext?: boolean;
    };
    message?: string;
    details?: object | null;
}>{
    await dbConnect();

    const session=await auth();

    const role=(session?.user as & {role: string}).role;

    if(!session?.user?.email || role !== "Rider"){
        throw new Error('Unauthorized');
    }

    try{
        const validatedData=validateBody(params, AssignShipmentSchema);
        const {page=1, pageSize=10}=validatedData;

        const skip=(Number(page)-1)*Number(pageSize);
        const limit=Number(pageSize);

        const rider=await Rider.findOne({
            userId: session.user.id,
        });

        if(!rider){
            throw new Error("Rider profile not found");
        }

        const query={
            riderId: rider._id,
            status: "assigned",
        };

        const totalShipments=await Shipment.countDocuments(query);
        const shipment=await Shipment.find(query)
                        .populate({
                            path: "riderId",
                            select: "userId ",
                            populate: {
                                path: "userId",
                                select: "name",
                            }
                        })
                        .skip(skip)
                        .limit(limit);

        const isNext=totalShipments > skip + shipment.length;

        return{
            success: true,
            data: {
                shipments: JSON.parse(JSON.stringify(shipment)),
                isNext,
            }
        }



    }catch(e){
        return{
            success: false,
            message: e instanceof Error ? e.message : "something went wrong while fetching assign shipments",
        }
    }

}