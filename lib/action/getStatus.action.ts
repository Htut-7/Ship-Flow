"use server";

import { auth } from "@/auth";
import dbConnect from "../dbConnect";
import Shipment from "@/database/shipment.model";
import { Types } from "mongoose";

export async function getStatus() : Promise<{
    success: boolean;
    data?: {
        statistics:{
            total: number;
            pending: number;
            confirmed: number;
            assigned: number;
            picked_up: number;
            in_transit: number;
            delivered: number;
            cancelled: number;
            failed: number;
        }
    };
    message?: string;
    details?: object | null;
}>{
    await dbConnect();

    const session=await auth();

    if(!session?.user?.email){
        throw new Error("Unauthorized");
    }
    const customerId=session.user.id;

    try{
       const totalShipments=await Shipment.countDocuments({customerId});

        const shipmentStats=await Shipment.aggregate([
            {
                $match: {
                    customerId: new Types.ObjectId(customerId),
                }
            },
            {
                $group: {
                    _id: "$status",
                    count: {$sum: 1},
                }
            }
        ]);

        const statistics={
            total: totalShipments,
            pending: 0,
            confirmed: 0,
            assigned: 0,
            picked_up:0,
            in_transit:0,
            delivered: 0,
            cancelled: 0,
            failed: 0,
        };

        shipmentStats.forEach((item)=>{
            switch(item._id){
                case "pending":
                    statistics.pending=item.status;
                    break;

                case "confirmed":
                    statistics.confirmed=item.status;
                    break;

                case "assigned":
                    statistics.assigned=item.status;
                    break;

                case "picked_up":
                    statistics.picked_up=item.status;
                    break;
                
                case "in_transit":
                    statistics.in_transit=item.status;
                    break;
                
                case "delivered":
                    statistics.delivered=item.status;
                    break;

                case "cancelled":
                    statistics.cancelled=item.status;
                    break;

                case "failed":
                    statistics.failed=item.status;
                    break;
            }
        })

        return{
            success: true,
            data:{
                statistics,
            }
        }

    }catch(e){
        return{
            success: false,
            message: e instanceof Error ? e.message : "something went wrong while fetching customer shipment data",
        }
    }
}